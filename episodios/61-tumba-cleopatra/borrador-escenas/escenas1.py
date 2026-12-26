E = {}

# ayudas que comparten las dos escenas (van dentro de cada cuerpo)
AYUDAS = r'''
const K = hex('#1a1424'), BL = hex('#ffffff'), ORO = hex('#ffd76a'), OROS = hex('#f0a838'), bi = Math.round;
const lim = (v, i = 0, s = 1) => Math.max(i, Math.min(s, v));
const ease = (u) => u * u * (3 - 2 * u);
const su = (t, i, f) => ease(tramo(t, i, f));
const mez = (a, b, f) => { let r = 0; for (const s of [0, 8, 16]) r |= (Math.round(((a >>> s) & 255) * (1 - f) + ((b >>> s) & 255) * f) & 255) << s; return (0xff000000 | r) >>> 0; };
const azar = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], tr4 = (x, y) => (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const pon = (x, y, c, u = 1) => { x = bi(x); y = bi(y); if (x >= 0 && x < 320 && y >= 0 && y < 180) R.pset(x, y, u >= 1 ? c : mez(R.pget(x, y), c, u)); };
// un camino [[t, x, y], …]: dónde está, si anda y hacia dónde mira
const ruta = (cam, t, dir = 1) => { let [, x, y] = cam[0], anda = false; for (let k = 1; k < cam.length; k++) { const [t0, x0, y0] = cam[k - 1], [t1, x1, y1] = cam[k]; if (t >= t1) { x = x1; y = y1; if (x1 !== x0) dir = Math.sign(x1 - x0); continue; } if (t > t0) { const u = (t - t0) / (t1 - t0); x = lerp(x0, x1, u); y = lerp(y0, y1, u); if (x1 !== x0 || y1 !== y0) anda = true; if (x1 !== x0) dir = Math.sign(x1 - x0); } break; } return { x: bi(x), y: bi(y), anda, dir }; };
// la sombra de contacto: una elipse tramada pegada a los pies
const sombra = (cx, y, rx = 8, f = 0.42) => { for (let j = -1; j <= 2; j++) for (let i = -rx; i <= rx; i++) { const d = (i / rx) ** 2 + ((j - 0.4) / 2) ** 2; if (d < 1) pon(cx + i, y + j, hex('#0c0e1e'), f * (d > 0.6 ? 0.6 : 1)); } };
const pie = (d, x, y, t, o = {}) => { x = bi(x); y = bi(y); if (o.sombra !== false) sombra(x + 7, y, o.rx ?? 8, o.fs); return R.actor(d, x, y, t, o); };
const atom = (x, y, t, o = {}) => { const s = o.s ?? 1.5; if (o.sombra !== false) sombra(x, y, bi(7 * s), o.fs); return T.AT.atom(R, bi(x), bi(y), t, { ...o, s }); };
// un resplandor tramado que se suma
const brilla = (cx, cy, rx, ry, c, f) => { if (f <= 0) return; for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(179, cy + ry); y++) for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(319, cx + rx); x++) { const g = 1 - Math.hypot((x - cx) / rx, (y - cy) / ry); if (g > 0 && g * f * 1.5 > tr4(x, y) * 0.9) R.pset(x, y, mez(R.pget(x, y), c, Math.min(0.62, g * f))); } };
// un destello de cuatro puntas
const destello = (x, y, r, c = BL) => { x = bi(x); y = bi(y); r = bi(r); if (r < 0) return; R.linea(x - r, y, x + r, y, c); R.linea(x, y - r, x, y + r, c); R.pset(x, y, BL); };
// pinta lo de f() y le multiplica el color [r, g, b] (la noche, la cueva): el contorno negro sigue negro
const conLuz = ([mr, mg, mb], f) => { const A = R.buf.slice(); const r = f(), B = R.buf; for (let i = 0; i < 57600; i++) { const c = B[i]; if (c === A[i]) continue; B[i] = (0xff000000 | (bi(((c >>> 16) & 255) * mb) << 16) | (bi(((c >>> 8) & 255) * mg) << 8) | bi((c & 255) * mr)) >>> 0; } return r; };
// un personaje de espaldas: el pelo cubre la cara; con capa, la tela le tapa la espalda
const espaldas = (d, capa, o = {}) => ({ ...d, cab: d.cab.map((f) => f.replace(/[Ss]/g, 'H')), sinCara: true, tocado: null, cuerpo: capa ? d.cuerpo.map((f, j) => (j < 10 ? [...f].map((c, i) => (c === '.' || c === 'k' ? c : i % 4 === 1 ? 'm' : 'M')).join('') : f)) : d.cuerpo, ...o });
'''

E['cl-gancho'] = ('La tumba perdida', r'''// CL-GANCHO (frases 1–3), sin cartela. Ocho planos (la barra: null, −30, −30, −30, 2026, 2026, 2005, 2022 → 2026):
// 1. LA MINIATURA, viva: Cleopatra enorme mira la puerta sellada; en «tomb» la rendija se enciende y ella se sorprende; en «worst
//    enemy» vuelve la cara, enfadada, y se deshace en burbujas; un pez se asoma a la rendija, la luz le da y recula: queda la puerta;
// 2. la terraza vista desde el mar: la reina sale entre las cortinas, sus sirvientas tiran pétalos y ella saluda al puerto; Atom
//    asoma por detrás de la balaustrada, copia el saludo, Carmión lo regaña y él se agacha; abajo pasa una barca que la aclama;
// 3. el balcón de la bahía: Cleopatra señala el mausoleo, que se enciende en «buried»; Antonio se quita la capa, se la pone a ella y
//    se dan la mano en «Mark Antony»;
// 4. el cortejo de noche: la sacerdotisa y las andas con las dos coronas, que se encienden en «the love of her life»; las antorchas
//    prenden y la puerta se llena de luz en «a burial fit for a queen»; Octavio, al lado, baja la cabeza;
// 5. la playa de hoy: Atom va de hoyo en hoyo y en cada uno levanta los brazos («lost track»); en «hasn't turned up» levanta una
//    caracola: debajo solo hay un cangrejo, y la gaviota también mira; al fondo, un hombre con su detector de metales;
// 6. entre las columnas hundidas: tres buzos con sus linternas; el haz del primero recorre las piedras y en «under the sea» descubre
//    un capitel; se acerca, lo toca: solo es eso, un capitel;
// 7. la loma del templo, 2005: Kathleen llega con su maleta y sus planos; en «Egypt» el viento le quita el sombrero y ella lo caza al
//    vuelo; dos hombres miran el mar con un catalejo; en «the wrong place» ella señala el suelo y los dos se vuelven;
// 8. el túnel (une el 8 y el 9 del reparto: la voz no daba 3,5 s a ninguno): la linterna de Kathleen entra en la oscuridad; en «still has
//    the experts arguing» llegan tres expertos con casco, con los brazos en alto; uno le quita la lupa a otro y Atom, en medio, mira a un
//    lado y a otro como en un partido de tenis.''', r'''
import { fondoZoom, grande, conCanto, tinta, hx } from '/atomo/plato/escenas/mini-grande.js';
import { grado, halo } from '/atomo/plato/escenas/mini-chibi.js';
''' + AYUDAS + r'''
// instantes por palabra: el segundo de la escena, puesto como fracción de su frase
const a = (s) => en('promesa', (s - 0.2) / 4.804), b = (s) => en('reina', (s - 5.404) / 18.488), c = (s) => en('abogada', (s - 24.292) / 15.303);
const P2 = b(5.22), P3 = b(9.8), P4 = b(13.33), P5 = b(18.36), P6 = c(24.06), P7 = c(28.13), P8 = c(34.2);

// ── 1 · la miniatura, viva ──
const tumba = a(1.78), enemiga = a(3.36), entierra = a(4.48);
const burbujota = (cx, cy, r) => { cx = bi(cx); cy = bi(cy); for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) { const d = Math.hypot(x, y); if (d > r + 0.4) continue; const L = x < -r * 0.2 && y < -r * 0.2 && d < r * 0.75 && d > r * 0.35; pon(cx + x, cy + y, d > r - 1.1 ? hx('#dff8ff') : L ? BL : hx('#6ad0f4'), d > r - 1.1 || L ? 1 : 0.35); } };
const pez = (cx, cy, L, d, t) => { cx = bi(cx); cy = bi(cy); const col = Math.sin(t * 9 + L) * 1.6; conCanto(R, () => { for (let x = -L; x <= L; x++) { const h = x > L * 0.55 ? (x - L * 0.45) * 0.95 : Math.sqrt(Math.max(0, 1 - ((x + L * 0.2) / (L * 0.8)) ** 2)) * L * 0.5, dy = x > L * 0.4 ? bi(col * (x - L * 0.4) / L) : 0; for (let y = Math.round(-h); y <= h; y++) R.pset(bi(cx + x * d), cy + y + dy, hx(Math.abs(x + L * 0.1) < 2 || Math.abs(x + L * 0.5) < 1.5 ? '#ffffff' : y > h * 0.3 ? '#e06018' : '#ff9030')); } R.rect(bi(cx - L * 0.68 * d), cy - 3, bi(cx - L * 0.68 * d) + 1, cy - 2, hx('#140c10')); }, { canto: '#0a2038', grosor: 1 }); };
const BUR = [[132, 34, 9], [124, 12, 6], [143, 14, 4], [128, 58, 5], [272, 28, 8], [286, 12, 5], [262, 10, 4], [276, 140, 7], [288, 124, 4], [13, 12, 6], [28, 5, 3]];
const p1 = (t) => {
  // la rendija: encendida como en la miniatura, baja, y se enciende de golpe en «tomb» y en «buried»
  const luz = t < tumba ? lerp(1, 0.4, su(t, a(0.35), a(1.3))) + 0.6 * su(t, tumba - 0.25, tumba) : t < entierra ? lerp(1, 0.6, su(t, tumba + 0.5, enemiga)) : lerp(1, 0.75, su(t, entierra + 0.35, P2)) + 0.05 * Math.sin(t * 5), fl = Math.max(0, 1 - Math.abs(t - tumba) / 0.5) + Math.max(0, 1 - Math.abs(t - entierra) / 0.5);
  R.recorte(null);
  fondoZoom(R, () => T.puerta(R, t, { encuadre: 'mar', rendija: lim(luz), burbujas: 0, peces: false }), { cx: 192, cy: 86, s: 1.3, tinte: '#0a4a78', f: 0.12, oscuro: 0 });
  tinta(R, (x, y) => { const d = Math.min(1, Math.hypot((x - 200) / 150, (y - 100) / 105)), r = Math.max(0, Math.sin((x + y * 0.55) * 0.052 + 0.6 + t * 0.22)) ** 6 * (1 - y / 170); return r > 0.12 && (x * 7 + y * 5) % 3 ? ['#a8ecff', r * 0.42] : d > 0.55 ? ['#0a5a9c', (d - 0.55) * 1.15] : null; });
  halo(R, 177, 100, 60 + 16 * fl, 92, '#ffd070', 0.42 * lim(luz) + 0.22 * fl);
  // un banco pequeño cruza por donde estaba ella
  const v = tramo(t, enemiga + 0.5, P2 + 0.9); if (v > 0) for (let k = 0; k < 9; k++) { const x = bi(-26 + v * 190 - (k % 3) * 11 - (k > 5 ? 8 : 0)), y = bi(74 + (k * 13) % 40 + Math.sin(t * 5 + k) * 2); R.rect(x - 3, y - 1, x + 3, y + 1, hx('#9adcec')); R.rect(x - 2, y - 1, x + 2, y - 1, BL); R.rect(x - 6, y - 2, x - 5, y + 2, hx('#4a9ecc')); R.pset(x + 2, y, K); }
  // los peces payaso: uno se acerca a la rendija, la luz le da y recula
  const va = su(t, a(2.2), a(4.3)), re = su(t, entierra, entierra + 0.35), px = lerp(291, 206, va) + re * 16, py = lerp(62, 96, va) + Math.sin(t * 2) * 2 * tramo(t, 0, 0.6); pez(px, py, 17, 1, t);
  pez(300 - su(t, a(2.8), P2) * 34, 104 + Math.sin(t * 2.3) * 2 * tramo(t, 0, 0.6), 11, 1, t);
  // ella: flota, se sorprende con la luz, vuelve la cara y se deshace
  const U = tramo(t, enemiga + 0.32, enemiga + 1.85), gira = t > enemiga;
  const ella = (r) => grande(r, EL.cleopatraCL, 2, 214 + bi(Math.sin(t * 1.3) * 1.6), t, { dir: gira ? -1 : 1, sorpresa: t > tumba - 0.15 && t < tumba + 0.75, enfado: gira, triste: gira, parpadea: (t > 0.75 && t < 0.86) || (t > 2.72 && t < 2.83) || (t > enemiga - 0.06 && t < enemiga + 0.05) }, 8, { canto: '#e0fbff', luz: '#ffd890', dirLuz: 1, f: 0.3 + 0.12 * lim(luz) });
  if (U < 1) T.deshacer(R, ella, t, U);
  // las burbujas de la miniatura, que suben; y las que suelta al volver la cara
  for (const [x, y, r] of BUR) { const v2 = 7 + r * 1.6, Y = ((y - t * v2 + 200) % 200) - 10; burbujota(x + (t > 0.05 ? Math.sin(t * 1.7 + x) * 2 * Math.min(1, t) : 0), Y, r); }
  if (t > tumba) for (let k = 0; k < 4; k++) { const u = (t - tumba - k * 0.12) / 1.3; if (u > 0 && u < 1) burbujota(108 + k * 4 + Math.sin(t * 6 + k) * 3, 88 - u * 90, 2 + (k % 3)); }
  grado(R, { cx: 175, cy: 88, rx: 215, ry: 130, desde: 0.66, max: 0.5 });
};

// ── 2 · la reina, desde el mar ──
const reina = b(6.66), egipto = b(7.14);
const barcaP2 = (x, t) => { const y = 166 + bi(Math.sin(t * 2.1) * 1.2); // la gente de la barca, y el casco delante, cortado por el borde
  R.actor(EL.vecino3CL, x - 34, y + 10, t, { dir: 1, brazos: Math.sin(t * 8) > -0.2 && t > reina, sonrisa: true });
  R.actor(EL.vecina2CL, x - 12, y + 10, t, { dir: 1, dedo: Math.sin(t * 7 + 1) > -0.3 && t > reina, sonrisa: true });
  R.actor(EL.ninoCL, x + 9, y + 10, t, { dir: 1, brazos: t > reina, sonrisa: true, salto: t > reina ? bi(Math.abs(Math.sin(t * 8)) * 3) : 0 });
  R.poligono([[x - 52, y - 3], [x - 46, y + 3], [x + 34, y + 3], [x + 47, y - 7], [x + 50, y - 5], [x + 38, y + 20], [x - 42, y + 20]], K);
  R.poligono([[x - 50, y - 1], [x - 45, y + 5], [x + 35, y + 5], [x + 47, y - 5], [x + 37, y + 20], [x - 41, y + 20]], (X, Y) => { const j = Y - y; return j < 6 ? hex('#e8b850') : j < 9 ? hex('#c8483a') : (j - 9) % 5 === 4 ? hex('#4a2c1a') : (X * 3 + j * 7) % 23 === 0 ? hex('#6a4024') : hex('#9a6238'); });
  R.disco(x + 36, y + 3, 2.6, BL); R.disco(x + 36.5, y + 3, 1.2, K);
  for (let k = 0; k < 14; k++) pon(x + 40 + k * 2 + Math.sin(t * 6 + k), 176 + (k % 3), hex('#f2fbfa'), 0.8); };
const petalos = (t, t0, x0, dir, n = 16) => { for (let k = 0; k < n; k++) { const u = t - t0 - azar(k, 3) * 0.9; if (u < 0) continue; const x = x0 + dir * (8 + azar(k, 1) * 34) * Math.min(1, u * 1.3) + Math.sin(t * 3 + k) * 3, y = 122 - Math.sin(Math.min(1, u * 1.6) * Math.PI) * (10 + azar(k, 2) * 12) + u * u * 9 + u * 6; if (y > 178) continue; R.rect(bi(x), bi(y), bi(x) + 1, bi(y) + (k % 2), hex(['#ff8ab0', '#ffd0dc', '#e84a78', '#fff0f4'][k % 4])); } };
const p2 = (t) => {
  const o = { encuadre: 'terraza', camara: 'cerca', hora: 'dia' }; T.puerto(R, t, o);
  // las sirvientas, a los lados, con sus pétalos; la reina sale entre las cortinas
  const rina = t > b(8.35) && t < b(9.3), C = ruta([[P2 - 0.2, 152, 140], [b(6.25), 152, 150]], t), sal = t > reina - 0.1;
  R.actor(EL.irasCL, 106, 150, t, { dir: 1, brazos: t > reina - 0.1 && t < b(7.5), sonrisa: true });
  R.actor(EL.carmionCL, 198, 150, t, { dir: rina ? 1 : -1, brazos: t > reina + 0.1 && t < b(7.7), dedo: rina && Math.sin(t * 13) > -0.4, enfado: rina, habla: rina && Math.sin(t * 9) > 0 });
  const mira = t > b(7.9) ? -1 : 1;
  R.actor(EL.cleopatraCL, C.x, C.y, t, { dir: mira, anda: C.anda, dedo: sal && Math.sin(t * 6.2) > -0.45, sonrisa: true });
  if (t > reina && t < reina + 0.7) destello(C.x + (mira > 0 ? 13 : 1), C.y - 25, 5 * Math.sin((t - reina) / 0.7 * Math.PI), ORO);
  // Atom asoma detrás de la balaustrada, copia el saludo y lo pillan
  const sube = su(t, b(6.9), b(7.3)) - su(t, b(9.0), b(9.25)), pillado = t > b(8.45);
  if (sube > 0) T.AT.atom(R, 232, bi(lerp(182, 153, sube)), t, { s: 1.5, dir: -1, pose: pillado ? 'quieto' : t > b(7.4) ? 'saluda' : 'quieto', cara: pillado ? 'sorpresa' : 'sonrisa' });
  T.puertoDelante(R, t, o);
  petalos(t, reina, 116, 1); petalos(t, reina + 0.2, 204, -1); petalos(t, b(7.9), 112, -1, 9);
  barcaP2(bi(lerp(-14, 62, tramo(t, P2 - 0.4, P3 + 0.4))), t);
};

// ── 3 · el balcón de la bahía ──
const buried = b(11.18), junto = b(11.7), antony = b(12.36);
const reinaCapa = { ...EL.cleopatraVelaCL, tocado: 'diademaCL', pal: { ...EL.cleopatraVelaCL.pal, T: hex('#f8f2e4'), t: hex('#cfc4ac'), M: hex('#c8303a'), m: hex('#8e1e2a') } };
const antonioSin = { ...EL.antonioCL, detras: undefined };
const capaVuela = (x0, y0, x1, y1, u, t) => { // la capa roja pasa por el aire de sus hombros a los de ella
  const cx = lerp(x0, x1, u), cy = lerp(y0, y1, u) - Math.sin(u * Math.PI) * 13; for (let j = 0; j < 17; j++) { const w = 6 + j * 0.42, d = Math.sin(t * 13 + j * 0.45) * (1 + j * 0.17); for (let i = -Math.round(w); i <= w; i++) { const X = bi(cx + i + d + (1 - u) * j * 0.35), Y = bi(cy + j - Math.abs(i) * 0.12); pon(X, Y, Math.abs(i) > w - 1 || j === 0 || j === 16 ? K : (i + 40 + bi(d)) % 4 === 0 ? hex('#8e1e2a') : i < -1 ? hex('#e04a50') : hex('#c8303a')); } } };
const p3 = (t) => {
  const o = { encuadre: 'bahia', hora: 'dia' }; T.puerto(R, t, o);
  // el mausoleo, su tumba, se enciende cuando ella lo señala
  const en1 = su(t, buried - 0.45, buried) * (1 - 0.45 * su(t, b(12.4), P4)); brilla(246, 116, 44, 40, hex('#ffd060'), 0.75 * en1 * (0.9 + 0.1 * Math.sin(t * 6)));
  if (en1 > 0.1) for (const [x, y, k] of [[226, 98, 0], [266, 102, 2], [246, 88, 4], [230, 128, 5]]) destello(x, y, 1 + 3 * en1 * Math.abs(Math.sin(t * 3.4 + k)), hex('#fff0b0'));
  // los dos en la roca
  const quita = b(11.35), pone = b(12.0), cerca = ruta([[quita - 0.5, 150, 171], [quita, 141, 171]], t, -1), con = t > pone, manos = t > antony - 0.1, xC = 126, sen = t < buried + 0.1 && t > P3 + 0.15;
  const medio = [xC + 15, 162 - (manos ? bi(Math.abs(Math.sin(t * 2.4))) : 0)];
  pie(con ? reinaCapa : EL.cleopatraCL, xC, 171, t, { dir: 1, sostiene: sen ? [xC + 26, 154] : manos ? medio : false, sonrisa: t > quita, sorpresa: !con && t > quita + 0.2, habla: sen && Math.sin(t * 8) > 0 });
  pie(t > quita ? antonioSin : EL.antonioCL, manos ? cerca.x + 2 : cerca.x + 6, 171, t, { dir: t < b(10.95) ? 1 : -1, anda: cerca.anda, brazos: t > quita && t < pone - 0.05, sostiene: manos ? medio : false, sonrisa: true });
  if (t > quita && t < pone) capaVuela(154, 140, xC + 7, 153, ease((t - quita) / (pone - quita)), t);
  // unos pétalos que trae el viento, y dos gaviotas de cerca
  for (let k = 0; k < 10; k++) { const u = (t * 0.16 + azar(k, 7)) % 1, x = u * 340 - 10, y = 120 + azar(k, 8) * 50 + Math.sin(t * 2 + k) * 6; R.rect(bi(x), bi(y), bi(x) + 1, bi(y), hex(k % 2 ? '#ff9ab8' : '#fff0f4')); }
  T.puertoDelante(R, t, o);
};

// ── 4 · el cortejo ──
const amor = b(14.98), digno = b(16.8);
const p4 = (t) => {
  const o = { encuadre: 'noche', antorchas: lerp(0.25, 1, su(t, P4, b(16.4))) }; T.mausoleo(R, t, o);
  const abre = su(t, b(16.4), digno + 0.3); brilla(179, 128, 40 + 10 * abre, 44, hex('#ffc860'), 0.22 + 0.45 * abre);
  const M = [0.86, 0.78, 0.96], x = lerp(48, 128, tramo(t, P4 - 0.4, b(18.6))), y = 163 - 3 * tramo(t, P4, b(18.6)), an = true;
  conLuz(M, () => {
    pie(EL.octavioCL, 214, 160, t, { dir: -1, triste: true, ojosY: t > digno ? 6 : undefined }); pie(EL.centurionCL, 236, 162, t, { dir: -1 });
    // los de detrás de las andas
    pie(EL.criado1CL, x + 26, y - 5, t, { dir: 1, anda: an }); pie(EL.criado2CL, x - 40, y - 5, t, { dir: 1, anda: an });
    T.c_andas(R, bi(x), bi(y) + 1, t, { sinSombra: false });
    pie(EL.sacerdote1CL, x + 30, y + 3, t, { dir: 1, anda: an }); pie(EL.sacerdote2CL, x - 46, y + 3, t, { dir: 1, anda: an });
    // delante, la sacerdotisa con el incienso; detrás, las dos sirvientas
    const s = pie(EL.sacerdotisaCL, x + 52, y + 1, t, { dir: 1, anda: an, sostiene: true });
    R.linea(s.mano[0], s.mano[1], s.mano[0] + 1, s.mano[1] + 6, hex('#a8741e')); R.disco(s.mano[0] + 1, s.mano[1] + 8, 2.4, K); R.disco(s.mano[0] + 1, s.mano[1] + 8, 1.5, hex('#f0b838'));
    pie(EL.irasCL, x - 66, y + 2, t, { dir: 1, anda: an, triste: true }); pie(EL.carmionCL, x - 82, y + 5, t, { dir: 1, anda: an, triste: true });
  });
  // el humo del incienso
  for (let k = 0; k < 14; k++) { const u = (t * 0.5 + k / 14) % 1; pon(x + 66 - u * 16 + Math.sin(t * 2 + k) * (1 + u * 4), y - 6 - u * 34, hex('#c8c0e0'), 0.5 * (1 - u)); }
  // las dos coronas, que se encienden juntas en «the love of her life»
  const am = su(t, amor - 0.2, amor + 0.15) * (1 - 0.6 * su(t, b(16.0), b(16.6))); brilla(x, y - 32, 34, 24, hex('#ffd878'), 0.6 * am);
  if (am > 0.05) { destello(x - 9, y - 37, 1 + 4 * am * Math.abs(Math.sin(t * 4)), hex('#fff6d0')); destello(x + 10, y - 37, 1 + 4 * am * Math.abs(Math.sin(t * 4 + 1.3)), hex('#fff6d0')); }
  // los pétalos que caen sobre todos
  for (let k = 0; k < 34; k++) { const v = 13 + azar(k, 4) * 12, yy = (azar(k, 5) * 190 + t * v) % 190 - 8, xx = azar(k, 6) * 250 + Math.sin(t * 1.4 + k) * 8; if (yy > 172 || t < b(14.2) + azar(k, 9)) continue; R.rect(bi(xx), bi(yy), bi(xx) + 1, bi(yy) + (k % 2), hex(['#d87aa0', '#f0c0d0', '#b84a78'][k % 3])); }
  T.mausoleoDelante(R, t, o);
};

// ── 5 · la playa, hoy ──
const HOYOS = [[84, 160], [112, 170], [140, 159]], hoyo = (x, y) => { for (let j = -3; j <= 3; j++) for (let i = -9; i <= 9; i++) { const d = (i / 9) ** 2 + (j / 3) ** 2; if (d < 1) pon(x + i, y + j, hex(d > 0.62 ? '#a87c4c' : j < 0 ? '#5a3c28' : '#7a5636')); } for (let j = 0; j < 8; j++) for (let i = -8 + j; i <= 8 - j; i++) pon(x + 15 + i, y + 2 - j, hex(i + j > 3 ? '#b88c54' : i < -3 + j ? '#f8e4b0' : '#e4c482')); };
const CARACOLA = ['......kkkk......', '....kkPPPPkk....', '...kPPpPPpPPk...', '..kLPPpPPpPPpk..', '.kLLPpPPpPPpPPk.', 'kLLPPpPPpPPpPPpk', 'kLPPpPPpPPpPPppk', 'kpPPpPPpPPpPPpk.', '.kkkkkkkkkkkkk..'];
const caracola = (x, y, s = 1, ang = 0) => { const D = { k: K, P: hex('#f4a888'), p: hex('#c8684e'), L: hex('#ffe4d0') }; for (let j = 0; j < 9 * s; j++) for (let i = 0; i < 16 * s; i++) { const q = D[CARACOLA[Math.floor(j / s)][Math.floor(i / s)]]; if (q) { const u = i - 8 * s, v = j - 9 * s; pon(x + u * Math.cos(ang) - v * Math.sin(ang), y + u * Math.sin(ang) + v * Math.cos(ang), q); } } };
const GAV = ['...kkkk.........', '..kWWWWk........', '..kWkWWk........', 'kkOWWWWk........', '.kkkWWWWkkkkk...', '...kWWWGGGGGGkk.', '...kWWWWGGGGGGNk', '....kWWWWWWWkkk.', '.....kkWWkk.....', '......O.O.......', '......O.O.......', '.....OO.OO......'];
const gavia = (x, y, dir, baja, s = 1.5) => { const D = { k: K, W: BL, G: hex('#a8b4c4'), N: hex('#3a4458'), O: hex('#f0a030') }; const q = (f, i0, j0) => { for (let j = 0; j < f.length * s; j++) for (let i = 0; i < 16 * s; i++) { const cc = D[f[Math.floor(j / s)][Math.floor(i / s)]]; if (cc) pon(dir < 0 ? x + i + i0 : x + 16 * s - 1 - i - i0, y + j + j0, cc); } }; q(GAV.slice(4), 0, 4 * s - 12 * s); q(GAV.slice(0, 4), baja ? -2 : 0, (baja ? 3 * s : 0) - 12 * s); };
const cangrejo = (x, y, t) => { const cc = hex('#e0503a'), o = Math.sin(t * 18) > 0 ? 1 : 0; x = bi(x); R.rect(x - 5, y - 5, x + 5, y - 1, K); R.rect(x - 4, y - 5, x + 4, y - 2, cc); R.rect(x - 3, y - 4, x, y - 4, hex('#ff9a78')); for (const s of [-1, 1]) { R.rect(x + s * 7 - 1, y - 8 - o, x + s * 7 + 1, y - 6 - o, cc); R.linea(x + s * 4, y - 4, x + s * 6, y - 6, cc); R.linea(x + s * 4, y - 2, x + s * 7, y + (o ? 0 : -1), cc); R.linea(x + s * 2, y - 2, x + s * 4, y, cc); R.rect(x + s * 2, y - 8, x + s * 2, y - 6, K); } };
const levanta = b(22.56), arriba = b(23.0), nada = b(23.42);
const p5 = (t) => {
  const o = { encuadre: 'playa', hora: 'dia' }; T.puerto(R, t, o);
  for (const [x, y] of HOYOS) hoyo(x, y);
  // el hombre del detector, al fondo
  const D = ruta([[P5 - 0.3, 176, 146], [b(20.9), 240, 146]], t), dm = pie(EL.vecinoHoy2CL, D.x, 146, t, { dir: 1, anda: D.anda, sostiene: true, rx: 7, sorpresa: t > nada }), bx = D.x + 27 + Math.sin(t * 3) * 5; R.linea(dm.mano[0], dm.mano[1], bi(bx), 145, hex('#3a3e4a')); R.rect(bi(bx) - 4, 145, bi(bx) + 4, 147, K); R.rect(bi(bx) - 3, 145, bi(bx) + 3, 146, hex('#4a8ac8')); if (Math.sin(t * 7) > 0.5) R.pset(dm.mano[0], dm.mano[1] - 3, hex('#ff5040'));
  // Atom, de hoyo en hoyo, y la caracola
  const A = ruta([[P5 - 0.3, 66, 165], [b(19.2), 98, 168], [b(19.75), 98, 168], [b(20.5), 128, 166], [b(21.25), 128, 166], [b(22.0), 172, 166]], t), coge = su(t, levanta, levanta + 0.2), alza = su(t, levanta + 0.2, arriba), xc = 194;
  const mira = t > b(22.0), busca = !A.anda && !mira, loco = t < b(22.0);
  if (coge > 0.5) cangrejo(xc + 2 + su(t, arriba, b(24.2)) * 26, 167, t);
  if (t < levanta) { sombra(xc, 167, 14); caracola(xc, 168, 1.75); }
  gavia(224, 170, -1, t > arriba - 0.1 && t < nada + 0.4);
  const r = atom(A.x, A.y, t, { s: 1.75, dir: busca ? (Math.sin(t * 7) > 0 ? 1 : -1) : 1, pose: loco ? (A.anda ? 'camina' : 'brazos') : alza > 0 ? 'brazos' : 'sostiene', cara: loco ? 'sorpresa' : t > nada ? 'triste' : alza > 0.5 ? 'sorpresa' : 'normal' });
  if (loco && A.anda) { for (let k = 0; k < 4; k++) pon(A.x - 14 - k * 3, 166 - ((t * 22 + k * 5) % 9), hex('#f0d8a0'), 0.9); }
  // la caracola: la coge por el borde y se la sube a la cabeza, apoyada en los dos guantes
  if (coge > 0) { const m0 = r.mano, m1 = r.mano1, arr = alza > 0, tx = (m0[0] + m1[0]) / 2, ty = Math.min(m0[1], m1[1]) + 1, cx = arr ? lerp(xc - 3, tx, alza) : lerp(xc, xc - 3, coge), cy = arr ? lerp(158, ty, alza) - Math.sin(alza * Math.PI) * 6 : lerp(168, 158, coge); caracola(cx, cy, 1.75, arr ? Math.sin(alza * Math.PI) * -0.3 + (alza >= 1 ? Math.sin(t * 5) * 0.03 : 0) : -0.12 * coge);
    if (alza > 0.85) for (const [mx, my] of [m0, m1]) { R.disco(bi(mx), bi(my), 3, K); R.disco(bi(mx), bi(my), 2, BL); } }
  if (t > nada - 0.1) { const u = su(t, nada - 0.1, nada + 0.12); R.bocadillo(229, bi(152 - u * 3), { icono: '?' }); }
  T.puertoDelante(R, t, o);
};

// ── 6 · entre las columnas hundidas ──
const mar = c(25.91), toca = c(27.0);
const p6 = (t) => {
  const va = su(t, P6 - 0.3, c(25.7)), ac = su(t, c(26.3), toca), bx = lerp(lerp(58, 100, va), 122, ac), by = lerp(lerp(84, 98, va), 112, ac), my = Math.round(by + Math.sin(t * 1.6 + bx * 0.01) * 1.5) + 5;
  // el haz: columna, fuste caído y, en «the sea», el capitel
  const w1 = su(t, P6 + 0.1, c(25.1)), w2 = su(t, c(25.2), mar), fx = lerp(lerp(84, 128, w1), 172, w2), fy = lerp(lerp(52, 150, w1), 130, w2) + Math.sin(t * 2) * 1.5;
  const o = { encuadre: 'columnas', foco: [fx, fy], desde: [bi(bx) + 13, my], luz: 1, radio: lerp(26, 34, su(t, mar - 0.1, mar + 0.3)) }; T.fondo(R, t, o);
  // los otros dos buzos, cada uno con lo suyo («many people»)
  const g = T.a_buzoNada(R, EL.goddioCL, 262 - su(t, P6, P7) * 16, 82, t + 3, { dir: -1, cae: 0.15 }); T.a_linterna(R, g.mano[0], g.mano[1], 2.2 + Math.sin(t * 1.4) * 0.3, 74, 0.24, 0.55, t);
  const g2 = T.a_buzoNada(R, EL.buzoCL, 172 + su(t, P6, P7) * 18, 46, t + 1.4, { dir: 1, cae: 0.35, aleta: '#e0503a' }); T.a_linterna(R, g2.mano[0], g2.mano[1], 0.9 + Math.sin(t * 1.1 + 1) * 0.35, 58, 0.22, 0.45, t);
  // el brillo del capitel al descubrirlo
  const br = su(t, mar - 0.1, mar + 0.2) * (1 - su(t, mar + 0.9, mar + 1.5)); if (br > 0) { destello(160, 124, 1 + 5 * br, hex('#fff6d0')); destello(181, 136, 1 + 3 * br * Math.abs(Math.sin(t * 6)), hex('#fff6d0')); }
  T.a_buzoNada(R, EL.buzoCL, bx, by, t, { dir: 1, cae: 0.2, sorpresa: t > mar && t < mar + 0.8, triste: t > toca + 0.4 });
  // al tocarlo, una nube de arena
  const pz = tramo(t, toca, toca + 1.1); if (pz > 0 && pz < 1) for (let k = 0; k < 26; k++) pon(150 + (azar(k, 1) - 0.5) * 44 * pz, 138 - azar(k, 2) * 26 * pz, hex(k % 2 ? '#c8d8b8' : '#8ab0a0'), 0.8 * (1 - pz));
  T.fondoDelante(R, t, o);
};

// ── 7 · llega Kathleen, 2005 ──
const SOMB = ['....kkkkkk.....', '...kJJJJJJk....', '...kJjJJJJk....', '...kDDDDDDk....', '.kkkkkkkkkkkk..', 'kJJJJJJJJJJJJJk', '.kkkkkkkkkkkkk.'], SP = { k: K, J: hex('#e8cc94'), j: hex('#c0a064'), D: hex('#2a8a94') };
const egi = c(31.33), malo = c(33.27);
const p7 = (t) => {
  const o = { encuadre: 'ruinas', hora: 'dia' }; T.templo(R, t, o);
  // los dos que miran el mar: el buzo con su catalejo y el otro, que apunta
  const vu = t > c(33.55), X1 = 222, X2 = 250;
  const h2 = pie(EL.experto3CL, X2, 160, t, { dir: vu ? -1 : 1, dedo: !vu && Math.sin(t * 2.4) > -0.2, sorpresa: vu, habla: !vu && Math.sin(t * 8) > 0.2 });
  const h1 = pie(EL.buzoCL, X1, 164, t, { dir: vu ? -1 : 1, sostiene: vu ? [X1 - 6, 156] : [X1 + 21, 146], sorpresa: vu });
  if (!vu) { const [mx, my] = h1.mano, v = bi(Math.sin(t * 1.7)); R.linea(mx - 4, my - 4, mx + 12, my - 6 + v, K); R.linea(mx - 4, my - 3, mx + 12, my - 5 + v, hex('#f0b838')); R.linea(mx - 4, my - 2, mx + 12, my - 4 + v, hex('#a8741e')); R.linea(mx - 4, my - 1, mx + 12, my - 3 + v, K); R.rect(mx + 12, my - 7 + v, mx + 14, my - 2 + v, K); R.rect(mx + 13, my - 6 + v, mx + 13, my - 3 + v, hex('#a8e0f0')); }
  if (vu) for (const x of [X1 + 7, X2 + 7]) R.bocadillo(x, bi(132 - 3 * su(t, c(33.55), c(33.75))), {});
  // Kathleen sube por el camino; la ráfaga, el sombrero y la maleta
  const llega = c(30.6), A = ruta([[P7 - 0.35, 52, 176], [llega, 134, 162]], t), vuela = llega + 0.12, caza = egi + 0.1, pone = caza + 0.35, fuera = t > vuela && t < pone, sue = t > vuela + 0.05;
  const def = fuera ? { ...EL.kathleenCL, tocado: null } : EL.kathleenCL, sen = t > malo - 0.1, alto = t > vuela + 0.2 && t < caza + 0.1 ? bi(Math.sin(tramo(t, vuela + 0.2, caza + 0.1) * Math.PI) * 8) : 0;
  if (sen) { const u = su(t, malo, malo + 0.4); brilla(161, 164, 30, 9, hex('#ffd860'), 0.8 * u); }
  // el rollo de planos asoma por detrás de ella, bajo el brazo
  T.c_gagCL(R, A.x + 1, A.y - 9 - alto, t, { pieza: 'rollo', largo: 24, ang: -0.6, sinSombra: true });
  const xm = sue ? 115 : A.x - 8; T.c_gagCL(R, xm, sue ? 164 : A.y - 1 - (Math.floor(t * 5) % 2), t, { pieza: 'maleta', sinSombra: !sue });
  const r = pie(def, A.x, A.y - 0, t, { dir: 1, anda: A.anda, salto: alto, brazos: t > vuela + 0.1 && t < caza + 0.05, dedo: t >= caza + 0.05 && t < pone + 0.2, sostiene: sen ? [A.x + 22, 166] : false, sorpresa: t > vuela && t < caza, sonrisa: t > pone && t < c(32.1), enfado: sen, habla: t > c(32.1) && Math.sin(t * 9) > -0.1 });
  if (fuera) { const u = tramo(t, vuela, caza), v = tramo(t, caza, pone), sx = A.x + (u < 1 ? Math.sin(u * Math.PI) * 17 : 0) + (1 - v) * 3, sy = r.cabeza[1] - 4 + (u < 1 ? alto : 0) - (u < 1 ? Math.sin(u * Math.PI) * 24 + u * 5 : 5 * (1 - v)); R.dibujo(SOMB, bi(sx), bi(sy), Math.sin(u * 9) > -0.4 ? 1 : -1, SP); }
  // la ráfaga: rayas de polvo que cruzan
  const ra = su(t, vuela - 0.35, vuela) * (1 - su(t, caza, caza + 0.5)); if (ra > 0) for (let k = 0; k < 20; k++) { const x = ((azar(k, 1) * 340 + t * (190 + azar(k, 2) * 120)) % 380) - 30, y = 96 + azar(k, 3) * 78, l = 8 + azar(k, 4) * 14; for (let i = 0; i < l; i++) pon(x + i, y + Math.sin((x + i) * 0.05) * 2, hex(k % 3 ? '#fff0c8' : '#e0c088'), 0.75 * ra * (i / l)); }
  // donde señala: la arena se enciende y salen motas
  if (sen) for (let k = 0; k < 9; k++) { const u = (t * 1.1 + k / 9) % 1; pon(161 + (azar(k, 5) - 0.5) * 34, 164 - u * 16, hex(k % 2 ? '#fff0b0' : '#ffc840'), 1 - u); }
  T.temploDelante(R, t, o);
};

// ── 8 · el túnel, y los que discuten ──
const temp = c(36.41), sigue = c(37.01), exps = c(38.23);
const casco = (d) => ({ ...d, tocado: 'cascoFrontalGZ', pal: { ...d.pal, z: hex('#4a4e5a'), E: hex('#fff6c8') } });
const X1C = casco({ ...EL.experto1CL, pal: { ...EL.experto1CL.pal, J: hex('#f4c030'), j: hex('#c8921a') } }), X3C = casco({ ...EL.experto3CL, pal: { ...EL.experto3CL.pal, J: hex('#e8e8ee'), j: hex('#a8a8b8') } });
const X2C = casco({ ...EL.experta2CL, cuerpo: EL.experta2CL.cuerpo.map((f) => f.replace(/J/g, 'V').replace(/j/g, 'v')), pal: { ...EL.experta2CL.pal, V: EL.experta2CL.pal.J, v: EL.experta2CL.pal.j, J: hex('#e8703a'), j: hex('#b04a20') } });
const p8 = (t) => {
  const K1 = ruta([[P8 - 0.35, 108, 170], [c(36.3), 131, 154]], t), quieta = t > temp;
  // la luz: el techo, las paredes y, al fondo, nada
  const w = su(t, P8 + 0.2, c(35.2)), w2 = su(t, c(35.3), c(36.2)), w3 = su(t, sigue - 0.4, sigue + 0.3), lx = lerp(lerp(lerp(70, 226, w), 160, w2), 160 + Math.sin(t * 2.2) * 26, w3), ly = lerp(lerp(lerp(84, 70, w), 100, w2), 66, w3);
  const x1 = ruta([[c(35.9), -20, 166], [sigue, 82, 166]], t), x2 = ruta([[c(36.0), 330, 166], [sigue + 0.05, 206, 166]], t, -1), x3 = ruta([[c(36.1), 352, 168], [sigue + 0.2, 236, 168]], t, -1), ya = t > sigue;
  const pies = [[K1.x + 7, K1.y]]; if (t > c(36.1)) pies.push([170, 176]); if (x2.x < 236) pies.push([x2.x + 7, 166]);
  const o = { encuadre: 'dentro', luz: [lx, ly], desde: [K1.x + 14, K1.y - 24], pies }; T.tunel(R, t, o);
  const L = [0.95, 0.88, 0.78];
  conLuz(L, () => {
    pie(EL.kathleenCascoCL, K1.x, K1.y, t, { dir: quieta && ya ? (Math.sin(t * 1.9) > 0 ? 1 : -1) : 1, anda: K1.anda, sostiene: !ya ? [K1.x + 22, K1.y - 14] : false, sonrisa: ya, sombra: false });
    // discuten con los brazos en alto, por turnos
    const q = Math.floor((t - sigue) / 0.42) % 3, qui = t > exps - 0.2 && t < exps + 0.12;
    pie(X1C, x1.x, 166, t, { dir: 1, anda: x1.anda, brazos: ya && q === 0, dedo: ya && q === 2, enfado: ya, habla: ya && q === 0 });
    const r3 = pie(X3C, x3.x - (qui ? 6 : 0), 168, t, { dir: -1, anda: x3.anda, brazos: ya && t > exps + 0.12, sostiene: qui ? [x3.x - 18, 150] : false, enfado: ya, habla: ya && q === 1 });
    const r2 = pie(X2C, x2.x, 166, t, { dir: qui ? 1 : -1, anda: x2.anda, sostiene: t < exps ? [x2.x - 8, 150] : false, brazos: t > exps + 0.3 && Math.sin(t * 11) > -0.4, sorpresa: t > exps && t < exps + 0.5, enfado: ya, habla: ya && q === 2 });
    // la lupa: de ella a él
    const m = t < exps ? r2.mano : t < exps + 0.12 ? r3.mano : [x3.x + 15, 144 + Math.sin(t * 11)]; if (t > c(36.0)) T.AT.lupa(R, bi(m[0]), bi(m[1]), 1, t < exps + 0.12 ? -1 : 1);
  });
  // Atom, en medio, como en un partido de tenis
  const at = ruta([[c(36.05), 170, 206], [sigue - 0.15, 170, 176]], t); if (t > c(36.05)) atom(170, at.y, t, { s: 1.5, dir: Math.floor((t - sigue) / 0.42) % 2 ? -1 : 1, pose: at.anda ? 'camina' : t > c(39.0) ? 'brazos' : 'quieto', cara: t > exps ? 'sorpresa' : 'normal', sombra: false });
  if (ya) { const g = Math.floor((t - sigue) / 0.42) % 3; if (g === 0) R.bocadillo(x1.x + 8, 134, {}); else if (g === 1) R.bocadillo(x3.x + 9, 136, { icono: '?' }); else R.bocadillo(x2.x + 6, 134, {}); }
  T.tunelDelante(R, t, o);
};

const año = (t) => t < P2 ? null : t < P5 ? -30 : t < P7 ? 2026 : t < P8 ? 2005 : t < sigue ? 2022 : 2026;
const efectos = [[tumba, 'brillo'], [enemiga + 0.4, 'burbujas'], [entierra, 'boom'], [reina, 'aldea'], [b(11.4), 'whoosh'], [amor, 'campana'], [b(18.6), 'ola'], [levanta, 'pop'], [b(23.5), 'oca'], [mar, 'golpecito'],
  [c(28.5), 'pasos'], [c(30.5), 'rafaga'], [c(33.4), 'toc'], [c(34.5), 'chof'], [exps, 'whoosh']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8]], { efectos, año });
''')

E['cl-cierre'] = ('La carta', r'''// CL-CIERRE (frase 25), sin cartela. Calma y casi en silencio. Cinco planos (la barra: −30 y luego null):
// 1. (−30) la mesa de la reina: Cleopatra empuja despacio la carta sellada hacia nosotros, la suelta y baja la cabeza; en «lost
//    everything» la lámpara casi se apaga y vuelve;
// 2. (sueño) la terraza de noche: Cleopatra, de espaldas, sola ante el faro; llega Antonio y, en «left with Antony», se dan la mano y ella
//    apoya la cabeza en su hombro mientras pasa el haz;
// 3. (sueño) el camino de estrellas: los guardianes abren sus varas para que pasen, los dos entran en la luz de la mano y, en «two
//    thousand years», las hojas de la puerta se cierran hasta dejar un hilo de luz;
// 4. (sueño) las dos puertas selladas, nadie las ha tocado; Atom llega de puntillas con la carta, mira una, mira la otra y se rasca la cabeza;
// 5. (sueño) los dos umbrales: Atom deja la carta en medio, la endereza y se sienta a su lado; en «the sea» late la rendija de la izquierda, en
//    «the temple» la de la derecha, y al final las dos a la vez, en silencio (aguanta la cola).''', AYUDAS + r'''
// instantes por palabra: el segundo de la escena, puesto como fracción de su frase
const a = (s) => en('carta2', (s - 0.2) / 18.99);
const P2 = a(4.12), P3 = a(7.84), P4 = a(12.38), P5 = a(15.9);

// ── 1 · la carta sellada ──
let AUX = null;
const todo = a(3.66), suelta = a(1.76);
const p1 = (t) => {
  const te = su(t, a(3.0), todo) * (1 - su(t, todo + 0.25, P2 + 0.1)), lam = 1 - te * 0.55 + (te > 0.05 ? Math.sin(t * 23) * 0.06 : 0), o = { encuadre: 'cuarto', camara: 'cerca', lampara: lam, carta: 1, mano: false };
  T.camara(R, t, o); T.camaraDelante(R, t, o);
  // la carta del decorado no está: la mesa sigue, tabla a tabla
  const S = R.buf.slice(); for (let y = 119; y < 166; y++) { const q = 34 * (y - 40) / 140, m = (y - 121) * 0.1; for (let x = Math.floor(142 - m); x <= 181; x++) { const X = bi(x < 161 ? x - q : x + q); R.pset(x, y, S[y * 320 + X]); } }
  // ella la empuja, la suelta y la carta resbala sola hacia nosotros
  const em = su(t, a(0.6), suelta), des = 1 - (1 - tramo(t, suelta, suelta + 1.15)) ** 3, y = bi(150 + 5 * em + 10 * des); T.c_carta(R, 160, y, t, { escala: 2, brilla: 0.35 * su(t, a(1.4), a(2.2)) });
  // Cleopatra, detrás de la mesa: el tablero le tapa el cuerpo y solo el brazo pasa por encima
  const xC = 149, u = su(t, suelta + 0.1, suelta + 0.8), op = { dir: 1, triste: t > suelta + 0.4, ojosY: t > todo ? 6 : undefined, parpadea: (t > 0.9 && t < 1.02) || (t > suelta + 0.75 && t < suelta + 0.95) }, F = R.buf.slice(), Q = (AUX ??= R.nuevo()); Q.set(F); const prev = R.usar(Q); R.actor(EL.cleopatraCL, xC, 118, t, op); R.usar(prev);
  // (se pinta aparte sin el brazo, para saber qué píxeles son del brazo)
  R.actor(EL.cleopatraCL, xC, 118, t, { ...op, sostiene: [xC + 13, bi(lerp(y - 35, 106, u))] });
  for (let Y = 111; Y < 135; Y++) for (let X = xC - 8; X < xC + 26; X++) if (R.buf[Y * 320 + X] === Q[Y * 320 + X]) R.pset(X, Y, F[Y * 320 + X]);
};

// ── 2 · la terraza de noche, de espaldas ──
const cobra = (cx) => { for (let i = 1; i <= 12; i++) cx.cab.px(i, 3, hex(i % 3 === 0 ? '#2aa8a0' : i % 2 ? '#f0b838' : '#ffe890')); cx.cab.px(6, 11, hex('#1c1626')); };
const cleoE = espaldas(EL.cleopatraCL, false, { delante: cobra }), antoE = espaldas(EL.antonioCL, true, { detras: undefined });
const anto = a(6.88);
const p2 = (t) => {
  const o = { encuadre: 'terraza', hora: 'noche' }; T.puerto(R, t, o);
  const A = ruta([[P2 - 0.35, 214, 168], [a(6.2), 163, 158]], t, -1), junta = t > anto - 0.1, ap = su(t, anto + 0.2, anto + 0.7), xC = 148;
  conLuz([0.78, 0.82, 1], () => {
    const m = [xC + 15, 150];
    pie(A.anda ? EL.antonioCL : antoE, A.x, A.y, t, { dir: -1, anda: A.anda, sostiene: junta ? m : false, sonrisa: true });
    pie(cleoE, xC + bi(ap), 158, t, { dir: 1, sostiene: junta ? m : false });
  });
  T.puertoDelante(R, t, o);
  // el haz del faro les pasa por encima
  T.sueno_(R, t, 0.85);
};

// ── 3 · el camino de estrellas ──
const mil = a(11.52);
const p3 = (t) => {
  const o = { encuadre: 'otroMundo', camara: 'cerca' }; T.tunel(R, t, o);
  const llega = a(10.5), u = tramo(t, P3 - 0.35, llega), y = lerp(177, 143, u), en1 = su(t, a(10.35), a(11.3)), cierra = su(t, a(11.1), a(12.15));
  // las varas de los guardianes, cruzadas ante la puerta, se abren
  const ab = su(t, a(8.7), a(9.4)), ang = lerp(0.88, -0.05, ab); for (const s of [-1, 1]) { const bx = s < 0 ? 128 : 192, by = 137, ex = bx - s * Math.sin(ang) * 44, ey = by - Math.cos(ang) * 44; for (const [d, cc] of [[-1, K], [2, K], [0, ORO], [1, OROS]]) R.linea(bx + d, by, bi(ex) + d, bi(ey), cc); R.disco(bi(ex), bi(ey), 2.6, K); R.disco(bi(ex), bi(ey), 1.6, hex('#ffe890')); }
  if (en1 < 1) { const AA = R.buf.slice(), m = [160, bi(y) - 8];
    pie(antoE, 161, y, t + 0.2, { dir: -1, anda: u < 1, sostiene: m }); pie(cleoE, 144, y, t, { dir: 1, anda: u < 1, sostiene: m });
    // al entrar, la luz los va dorando y se los lleva
    if (en1 > 0) for (let Y = 100; Y < 160; Y++) for (let X = 130; X < 192; X++) { const i = Y * 320 + X, cc = R.buf[i]; if (cc === AA[i]) continue; R.buf[i] = tr4(X, Y) < en1 * 1.15 - 0.12 ? AA[i] : mez(cc, hex('#ffe89a'), en1 * 0.8); } }
  if (en1 > 0) for (let k = 0; k < 22; k++) { const v = tramo(t, a(10.5) + azar(k, 1) * 0.6, a(11.4) + azar(k, 1) * 0.8); if (v > 0 && v < 1) { const X = 160 + (azar(k, 2) - 0.5) * 34, Y = 140 - azar(k, 3) * 24 - v * 34; k % 3 ? pon(X, Y, hex('#fff6d0')) : destello(X, Y, 1 + (k % 2), ORO); } }
  // las hojas se cierran hasta dejar el hilo de luz
  if (cierra > 0) { const g = bi(lerp(22, 1, cierra)); for (let Y = 72; Y < 141; Y++) for (let X = 138; X <= 182; X++) { const d = X < 160 ? 160 - X : X - 160; if (d < g || (X === 160)) continue; const j = Y - 72, q = X < 160 ? X - 138 : 182 - X, f = Math.floor(j / 12), l = ((X * 5 + Y * 3) % 7) / 7, bo = d === g || j === 0; const rd = Math.hypot(X < 160 ? X - (160 - g) : X - (160 + g), Y - 100);
      R.pset(X, Y, bo ? hex('#fff0b0') : rd < 13 ? (rd > 11.6 ? hex('#8a5a18') : rd > 7 ? hex('#f0b838') : rd > 5.6 ? hex('#b87a20') : hex('#ffd860')) : j % 12 === 0 || q === 2 ? hex('#5a4a78') : l > 0.7 ? hex('#b0a4cc') : (f + (q >> 3)) % 2 ? hex('#8a7eae') : hex('#9c90be')); }
    brilla(160, 112, 8 + 16 * (1 - cierra), 44, hex('#ffe08a'), 0.75); }
  T.tunelDelante(R, t, o); T.sueno_(R, t, 0.85);
};

// ── 4 · las dos puertas ──
const donde = a(15.3);
const p4 = (t) => {
  const o = { encuadre: 'dos', rendija: 0.62 + 0.22 * Math.sin(t * 2.2), sueno: false }; T.puerta(R, t, o);
  const A = ruta([[P4 - 0.05, 334, 173], [a(14.6), 166, 172]], t, -1), q = t > a(14.6), der = t >= donde;
  const pi_ = der, dir = der ? 1 : -1, r = atom(A.x, A.y, t, { s: 2, dir, pose: A.anda ? 'camina' : pi_ ? 'piensa' : 'sostiene', cara: 'normal' });
  // la carta, siempre en la mano izquierda (cuando se vuelve, queda bajo el brazo)
  const [mx, my] = [A.x - 19, r.centro[1] + 9];
  T.c_carta(R, bi(mx), bi(my + 7), t, { escala: 0.75, sinSombra: true, brilla: 0.35 });
  T.puertaDelante(R, t, o); T.sueno_(R, t, 0.8);
};

// ── 5 · los dos umbrales: la carta, y a esperar ──
const mar = a(17.38), templo = a(18.74);
// Atom sentado de frente: el cuerpo baja hasta el suelo y las botas quedan delante, con las suelas hacia nosotros
const BOTA = ['.kkk.', 'kpRRk', 'kRRRk', 'krrrk', '.kkk.'];
const sentado = (x, y, t, o) => { const s = o.s, G = R.buf.slice(); const r = T.AT.atom(R, x, bi(y + 3 * s * o.baja), t, o); for (let Y = y; Y < 180; Y++) for (let X = Math.max(0, x - 12 * s); X < Math.min(320, x + 12 * s); X++) R.pset(X, Y, G[Y * 320 + X]);
  sombra(x, y + 2, 8 * s, 0.5); if (o.baja > 0.35) for (const d of [-1, 1]) BOTA.forEach((f, k) => { for (let q = 0; q < 5; q++) { const cc = { k: K, R: hex('#d8405a'), p: hex('#f08090'), r: hex('#a02a44') }[f[q]]; if (cc) R.rect(x + (d * 3 + q - 2.5) * s, y + (k - 3) * s, x + (d * 3 + q - 1.5) * s - 1, y + (k - 2) * s - 1, cc); } }); return r; };
const p5 = (t) => {
  const L = su(t, a(16.95), mar) * (1 - su(t, a(18.0), a(18.35))), D = su(t, a(18.35), templo), F = su(t, a(19.0), a(19.3)), o = { encuadre: 'dos', camara: 'cerca', rendija: 0.5 + 0.12 * Math.sin(t * 2.2) + 0.35 * F, sueno: false }; T.puerta(R, t, o);
  // cada puerta late cuando la voz la nombra; al final, las dos a la vez
  const la = Math.max(L, F * 0.85), lb = Math.max(D * (1 - F * 0.15), F * 0.85); brilla(50, 96, 40, 90, hex('#ffd060'), 0.85 * la); brilla(270, 96, 40, 90, hex('#ffd060'), 0.85 * lb);
  const baja = su(t, a(16.0), a(16.45)), recto = su(t, a(16.55), a(16.8)), ba = su(t, a(16.95), a(17.2)), xL = 134, yS = 171;
  if (ba <= 0) atom(187, yS, t, { s: 3, dir: -1, pose: recto > 0.9 ? 'quieto' : 'sostiene', cara: 'sonrisa' });
  T.c_carta(R, bi(xL + 4 - 4 * recto + (recto > 0 && recto < 1 ? Math.sin(t * 40) : 0)), bi(yS - 16 * (1 - baja)), t, { escala: 2, sinSombra: baja < 0.95, brilla: 0.4 + 0.45 * F });
  if (ba > 0) sentado(187, yS, t, { s: 3, baja: ba, dir: t < a(18.2) ? -1 : 1, pose: 'quieto', cara: F > 0.5 ? 'sonrisa' : 'normal' });
  T.puertaDelante(R, t, o); T.sueno_(R, t, 0.8);
};

const año = (t) => t < P2 ? -30 : null;
const efectos = [[a(0.9), 'papel'], [a(4.6), 'ola'], [a(12.05), 'puerta'], [a(16.35), 'papel']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5]], { efectos, año });
''')
