E = {}
E['af-cayce'] = ('El profeta dormido', '''// AF-CAYCE (frases 15–18), cartela «1968». Quince planos (la voz inglesa manda; cada corte, en su palabra):
// 1. INSERTO: el mapa de papel de EE. UU. sobre la mesa; una mano clava la chincheta en Kentucky («Kentucky»);
// 2. el cuarto de Cayce al atardecer (F5): Cayce entra, llega al diván y se tumba en «sleeping prophet»; la taquígrafa
//    espera junto a la mesita («never studied…»);  3. el diván de cerca (F6): Cayce con los ojos cerrados, la taquígrafa
//    apunta; en «eyes closed» crece la nube de sueño con el Caribe («gave readings…»);  4. INSERTO del sueño: el mar
//    entre Florida y el Atlántico; aparece la isla de la leyenda («Atlantis»), se enciende un trozo («Poseidia») y se va
//    hacia las Bahamas hasta Bimini, que se enciende («Bimini»);  5. INSERTO de la profecía: un mar de atardecer con borde
//    de sueño; una isla con su templo sale del agua («rise»); en «expected» pasan volando hojas de calendario de colores
//    y la barra corre de 1940 a 1968;  6. a bordo, 1968 (F2): un buzo se sienta en la borda y se deja caer de espaldas
//    («September 1968»);  7. bajo el agua (F3): los dos buzos nadan sobre la hilera de bloques y la señalan («blocks»);
//    8. la barca (F1): un buzo sale del agua junto a la barca y señala abajo; los de la barca saltan con los brazos
//    arriba en «come true» (golpe);  9. INSERTO mitad fuera, mitad dentro del agua: Atom nada en la superficie con su
//    tubo y la hilera se pierde a lo lejos («Imagine…»);  10. la ciudad de la leyenda (A2, con su borde dorado): Atom en
//    la cubierta mira el templo («right on top of Atlantis») y el sueño se deshace en burbujas;
//    11. PAUSA en la mesa del estudio (J2, pecera 0,55): GAG 5: Atom dormido; suena el despertador, salta y se le pega un
//    papel a la cara; se lo quita («notice…»);  12. la losa de cerca (F4): la arena brilla y se cementa en una losa y en
//    «cracks» se parte en bloques; Atom la señala;  13. INSERTO de una playa de hoy: la roca de playa partida en la
//    orilla, una niña salta de bloque en bloque y la ola los lava («beaches today»);  14. el estudio (J1): en la pizarra,
//    el corte de la playa: el mar se lleva la arena de debajo y los bloques bajan y se asientan en hilera
//    («settled»);  15. INSERTO a vista de pájaro: la «carretera» bajo el agua turquesa; en «ancient beach» el mar se
//    retira y queda la playa antigua partida como un suelo de baldosas («tiled floor»).''', r'''
import { albersEEUU, equirect, mapaPapel, chincheta, pintar } from '/atomo/plato/escenas/ov-mapas.js';
import { TIERRA } from '/atomo/plato/escenas/geo-ov.js';
const AT = T.AT, K = hex, TAU = Math.PI * 2;
const a = (f) => en('cayce', f), b = (f) => en('bimini', f), c = (f) => en('imagina', f), d = (f) => en('fijate', f);
const P2 = a(0.1636), P3 = a(0.3605), P4 = a(0.5435), P5 = a(0.7751), P6 = b(0), P7 = b(0.2975), P8 = b(0.6686), P9 = c(0), P10 = c(0.633);
const Q1 = c(1), Q2 = d(0.1759), Q3 = d(0.3937), Q4 = d(0.5418), Q5 = d(0.7528);
const kentucky = a(0.131), edgar = a(0.2558), profeta = a(0.3314), cierra = a(0.4687), atl = a(0.5851), posei = a(0.6205), bimi = a(0.7197), rise = a(0.7931), expect = a(0.8916);
const sept = b(0.16), cae = b(0.1834), spotted = b(0.3846), linea = b(0.4841), blocks = b(0.6406), road = b(0.7277), word = b(0.815), come = b(0.9569);
const turq = c(0.1787), blq = c(0.335), right = c(0.8142), atl2 = c(0.9253);
const notice = d(0.0046), studied = d(0.0921), slab = d(0.247), cracks = d(0.3398), beaches = d(0.4947), washed = d(0.571), settled = d(0.6705), date = d(0.7775), ancient = d(0.8995), tiled = d(0.9684);

// ── piezas de la escena ──
const hh = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], bay = (x, y) => (BAY[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
const ease = (u) => u * u * (3 - 2 * u);
const mez = (A, B, u) => { const r = (A & 255) + ((B & 255) - (A & 255)) * u, g = ((A >> 8) & 255) + (((B >> 8) & 255) - ((A >> 8) & 255)) * u, bl = ((A >> 16) & 255) + (((B >> 16) & 255) - ((A >> 16) & 255)) * u; return (0xff000000 | (Math.round(bl) << 16) | (Math.round(g) << 8) | Math.round(r)) >>> 0; };
const pal = (...cs) => cs.map((x) => K(x));
const ps = (x, y, col) => R.pset(Math.round(x), Math.round(y), col);
// degradado tramado (ordenado 4×4) en una caja, con un poco de ruido para que no se lean franjas
const grad = (x0, y0, x1, y1, cols, ruido = 0.5, k = 0) => { const n = cols.length - 1; for (let y = y0; y <= y1; y++) { const u = (y - y0) / Math.max(1, y1 - y0) * n; for (let x = x0; x <= x1; x++) { const v = Math.max(0, Math.min(n, u + (hh(x >> 2, y >> 1, k) - 0.5) * ruido)); R.pset(x, y, cols[Math.min(n, Math.floor(v) + ((v % 1) > bay(x, y) ? 1 : 0))]); } } };
// lo fijo de cada inserto, en su búfer (se pinta una vez)
const cache = new Map();
const fijo = (k, f) => { let bf = cache.get(k); if (!bf) { bf = R.nuevo(); const pr = R.usar(bf); f(); R.usar(pr); cache.set(k, bf); } R.copiar(bf); };
// nube de tres tonos (sombra, cuerpo, luz)
const nube = (x, y, w, cols) => { x = Math.round(x); y = Math.round(y); const n = Math.max(3, Math.round(w / 8));
  for (let p = 0; p < 3; p++) for (let k = 0; k < n; k++) { const u = k / (n - 1), r = Math.round((w / n) * (0.7 + Math.sin(u * Math.PI) * 0.55)) - p; if (r > 0) R.disco(x + Math.round((u - 0.5) * w * 0.8) - p, y - Math.round(Math.sin(u * Math.PI) * w * 0.1) - p, r, cols[p]); } };
const gaviota = (x, y, t, k = 0) => { x = Math.round(x); y = Math.round(y); const up = Math.sin(t * 8 + k * 1.7) > 0, B = K('#f6f6f2'), S = K('#4a5260');
  ps(x, y, B); ps(x + 1, y, B); ps(x - 1, y + (up ? -1 : 0), S); ps(x - 2, y + (up ? -2 : 1), S); ps(x + 2, y + (up ? -1 : 0), S); ps(x + 3, y + (up ? -2 : 1), S); ps(x + 2, y + 1, K('#e8a030')); };
// burbuja de aire con su brillo
const burbuja = (x, y, r = 1) => { x = Math.round(x); y = Math.round(y); if (r <= 1) { ps(x, y, K('#e8fbff')); ps(x + 1, y, K('#9ad8e8')); ps(x, y + 1, K('#9ad8e8')); return; } R.disco(x, y, r, K('#a8e4f0')); R.disco(x, y, r - 1, K('#5ab8cc')); ps(x - 1, y - 1, K('#ffffff')); };
// EL BORDE DE SUEÑO (lo que es leyenda o profecía): las esquinas se doran en una trama fina, con motas de oro que flotan
// por el borde; la zona de Atom y la barra del año quedan en el oro oscuro y tranquilo
let SM = null;
const sueno = (t, oro = K('#c89838')) => {
  if (!SM) { SM = []; for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const ex = Math.min(x, 319 - x), ey = Math.min(y, 179 - y), dd = Math.min(ex / 44, ey / 28, Math.hypot(ex / 70, ey / 44)); const w = 1 - Math.min(1, dd); if (w > 0.03) SM.push(y * 320 + x, w); } }
  const B = R.buf; for (let i = 0; i < SM.length; i += 2) { const p = SM[i], w = SM[i + 1], x = p % 320, y = (p / 320) | 0;
    const calma = (x >= 272 && y <= 48) || (x >= 14 && x <= 176 && y <= 22);
    B[p] = mez(B[p], calma ? K('#b08838') : w > 0.6 && bay(x, y) < 0.5 ? K('#a87a30') : w > 0.3 && bay(x, y) < 0.25 ? K('#e8c060') : oro, Math.min(0.85, w * w * 1.35)); }
  for (let k = 0; k < 30; k++) { const ang = hh(k, 1, 7) * TAU + t * 0.12 * (k % 2 ? 1 : -1), rr = 0.93 + hh(k, 2, 7) * 0.08, x = 160 + Math.cos(ang) * 158 * rr, y = 90 + Math.sin(ang) * 88 * rr;
    if ((x > 270 && y < 48) || (x < 176 && y < 22)) continue; const on = Math.sin(t * 3 + k * 1.3) > 0.2; ps(x, y, on ? K('#fff4b0') : K('#e8c060')); if (on && k % 3 === 0) { ps(x - 1, y, K('#f0d070')); ps(x + 1, y, K('#f0d070')); ps(x, y - 1, K('#f0d070')); ps(x, y + 1, K('#f0d070')); } } };
// un actor girado: el reparto se pinta de pie en un búfer aparte y se copia girado. modo 'boca' (tumbado boca arriba,
// la cabeza a la izquierda: la coronilla en xc y la espalda en yb) o 'nada' (nadando boca abajo, la cabeza a la derecha:
// la coronilla en xc, el pecho hacia abajo, la espalda en yb)
const TB = R.nuevo(), MARCA = 0xff00ff01 >>> 0;
const girado = (def, xc, yb, t, o = {}, modo = 'boca') => {
  const pr = R.usar(TB); TB.fill(MARCA, 0, 320 * 40); R.actor(def, 4, 36, t, { quieto: true, ...o }); R.usar(pr);
  for (let y = 0; y < 40; y++) for (let x = 0; x < 22; x++) { const col = TB[y * 320 + x]; if (col === MARCA) continue;
    if (modo === 'boca') ps(xc + y - 10, yb - (x - 4), col); else ps(xc - (y - 10), yb + (x - 4) - 15, col); } };
// la manta de cuadros sobre las piernas de Cayce (la del decorado es para un cuerpo más largo): x0 su borde de la
// cabeza, y0 su borde de arriba; respira con él
const manta = (x0, y0, t) => { const up = Math.sin(t * 1.6) > 0.3 ? 1 : 0, y = y0 + 1 - up;
  R.rect(x0, y, x0 + 15, y0 + 14, K('#2a1a1a'));
  for (let yy = y + 1; yy < y0 + 14; yy++) for (let xx = x0 + 1; xx < x0 + 15; xx++) R.pset(xx, yy, ((xx - x0) % 6 < 2) !== ((yy - y) % 6 < 2) ? K('#a83a32') : ((xx - x0) % 6 < 2) ? K('#3a5a3a') : K('#c85a4a'));
  R.linea(x0 + 1, y + 1, x0 + 14, y + 1, K('#e88a7a')); for (let xx = x0 + 1; xx < x0 + 15; xx += 2) ps(xx, y0 + 15, K('#e8c060')); };
// Atom con los ojos cerrados (dormido): la fase de su parpadeo, fija en el párpado bajado
const dormido = (t) => 0.01 - t * 0.37;

// ── 1 · INSERTO: el mapa de EE. UU. y la chincheta en Kentucky ──
const PUS = albersEEUU([26, 24, 298, 166]), KY = PUS([-87.5, 36.87]).map(Math.round), VB = PUS([-75.98, 36.85]).map(Math.round);
const p1 = (t) => {
  fijo('mapa', () => mapaPapel(R, 0, PUS, { eeuu: true, rosa: [272, 148], mesa: 7 }));
  // sombras de nubes que pasan por el papel
  for (let k = 0; k < 2; k++) { const cx = ((k * 190 + t * 7) % 420) - 50, cy = 70 + k * 46; for (let y = cy - 9; y <= cy + 9; y++) for (let x = Math.round(cx - 34); x <= cx + 34; x++) if (x > 7 && x < 312 && y > 7 && y < 172 && (x - cx) ** 2 / 1156 + (y - cy) ** 2 / 81 < 1 && bay(x, y) < 0.5) R.pset(x, y, mez(R.pget(x, y), K('#3a4a5a'), 0.22)); }
  // un barquito de vapor que sube por la costa del Atlántico, con su estela
  const bu = (t * 0.06) % 1, bx = Math.round(lerp(236, 268, bu)), by = Math.round(lerp(140, 90, bu));
  for (let i = 1; i < 7; i++) if ((i + Math.floor(t * 4)) % 2) ps(bx - i * 0.6, by + i, K('#e8f0f4'));
  R.rect(bx - 3, by, bx + 2, by + 1, K('#2a2a32')); R.rect(bx - 1, by - 2, bx + 1, by - 1, K('#f2eee2')); ps(bx, by - 3, K('#c83a2a')); ps(bx + 1, by - 5 - (Math.floor(t * 3) % 2), K('#c8c8c8'));
  // la casa de la granja y el río Ohio, dibujados a mano junto a Kentucky
  const u = tramo(t, kentucky - 1.6, kentucky), baja = ease(u), sal = ease(tramo(t, kentucky + 0.35, P2 - 0.05));
  chincheta(R, KY[0], KY[1], t, K('#c83a2a'), { baja, pulso: u >= 1 });
  if (u >= 1) { const r = Math.round(tramo(t, kentucky, kentucky + 0.6) * 10); for (let a2 = 0; a2 < TAU; a2 += 0.25) if (r > 1 && r < 10) ps(KY[0] + Math.cos(a2) * r, KY[1] + Math.sin(a2) * r * 0.6, K('#f6e8a0')); }
  // el tren de vapor que llega a Kentucky por su vía punteada (de Kansas a Hopkinsville), con su humo
  const VIA = [[-99.5, 37.6], [-97.3, 37.7], [-94.6, 39.1], [-90.2, 38.6], [-87.5, 36.87]].map((p) => PUS(p));
  const lens = []; for (let i = 1; i < VIA.length; i++) lens.push(Math.hypot(VIA[i][0] - VIA[i - 1][0], VIA[i][1] - VIA[i - 1][1])); const tot = lens.reduce((x, y) => x + y, 0);
  const enVia = (dd) => { for (let i = 0; i < lens.length; i++) { if (dd <= lens[i]) { const f = dd / lens[i]; return [lerp(VIA[i][0], VIA[i + 1][0], f), lerp(VIA[i][1], VIA[i + 1][1], f)]; } dd -= lens[i]; } return VIA[VIA.length - 1]; };
  for (let dd = 0; dd < tot; dd += 3) { const [x, y] = enVia(dd); ps(x, y, K('#5a4a3a')); ps(x, y + 1, K('#a89070')); }
  const tu = ease(tramo(t, 0.4, kentucky - 0.2)), cab = tu * tot;
  for (let w = 2; w >= 0; w--) { const [x, y] = enVia(Math.max(0, cab - w * 7)); const X = Math.round(x), Y = Math.round(y); R.rect(X - 3, Y - 4, X + 3, Y, K('#1a1a22')); R.rect(X - 2, Y - 3, X + 2, Y - 1, w === 0 ? K('#2a2a34') : w === 1 ? K('#8a3a2a') : K('#3a6a4a')); if (w === 0) { R.rect(X + 1, Y - 7, X + 2, Y - 4, K('#1a1a22')); ps(X + 3, Y - 1, K('#f4d040')); } ps(X - 2, Y + 1, K('#3a3a3a')); ps(X + 2, Y + 1, K('#3a3a3a')); }
  if (tu < 1) { const [x, y] = enVia(cab); for (let k = 0; k < 5; k++) { const q = ((t * 1.5 + k * 0.2) % 1); R.disco(Math.round(x + 1 - q * 12 - k), Math.round(y - 9 - q * 8), 1 + Math.round(q * 2), q < 0.5 ? K('#f4f4f0') : K('#c8ccd0')); } }
  // la estación de llegada, con su tejadito
  R.rect(KY[0] + 5, KY[1] - 2, KY[0] + 11, KY[1] + 2, K('#c8a070')); R.poligono([[KY[0] + 4, KY[1] - 2], [KY[0] + 12, KY[1] - 2], [KY[0] + 8, KY[1] - 6]], K('#a83a2a')); ps(KY[0] + 8, KY[1], K('#2a2a32'));
};

// ── 2 · el cuarto de Cayce (F5): entra y se tumba ──
const p2 = (t) => {
  const g = T.bimini(R, t, { encuadre: 'cuarto' });
  const u = tramo(t, P2 + 0.2, edgar + 0.6), echado = t > profeta - 0.5;
  const cx = Math.round(lerp(-16, 112, ease(u)));
  R.actor(EL.taquigrafaAF, 266, 156, t, { dir: -1, sonrisa: t > edgar, habla: t > P2 + 0.4 && t < edgar - 0.4 && Math.sin(t * 7) > 0, dedo: t > edgar + 0.2 && t < profeta - 0.6 });
  if (!echado) R.actor(EL.cayceAF, cx, 156, t, { dir: 1, anda: u > 0 && u < 1, salto: t > profeta - 1 ? Math.round(Math.sin(tramo(t, profeta - 1, profeta - 0.5) * Math.PI) * 4) : 0, sonrisa: u >= 1 });
  else { girado(EL.cayceAF, 128, 127, t, { parpadea: t > profeta + 0.3 }, 'boca'); manta(144, 113, t); }
  T.biminiDelante(R, t, { encuadre: 'cuarto', manta: false });
};

// ── 3 · el diván de cerca (F6): los ojos cerrados, la taquígrafa apunta, crece la nube del sueño ──
const p3 = (t) => {
  const sueno3 = 0.55 * ease(tramo(t, cierra - 0.2, P4 - 0.3));
  T.bimini(R, t, { encuadre: 'cuarto', camara: 'cerca', sueno: sueno3, cabeza: [84, 108] });
  girado(EL.cayceAF, 66, 123, t, { parpadea: true, habla: t > P3 + 0.3 && t < cierra && Math.sin(t * 6) > 0.3 }, 'boca'); manta(82, 109, t);
  const r = R.actor(EL.taquigrafaAF, 282, 166, t, { dir: -1, sostiene: true });
  // el lápiz que corre por la libreta
  const [mx, my] = r.mano, wx = Math.round(Math.sin(t * 9) * 1.5), wy = Math.round(Math.cos(t * 5) * 1);
  R.linea(mx - 3 + wx, my - 4 + wy, mx + wx, my + 1 + wy, K('#e8b830')); ps(mx - 3 + wx, my - 4 + wy, K('#f4a0a0')); ps(mx + wx, my + 1 + wy, K('#2a2430'));
  T.biminiDelante(R, t, { encuadre: 'cuarto', camara: 'cerca', manta: false });
};

// ── 4 · INSERTO del sueño: la isla de la leyenda se hace pequeña y va a Bimini ──
const PS = equirect([0, 0, 320, 180], [-90, -56, 14, 33]);
const BAHAMAS = [
  [[-78.2, 25.2], [-77.7, 25.05], [-77.6, 24.3], [-77.9, 23.9], [-78.4, 24.5]], [[-79.0, 26.75], [-78.0, 26.78], [-77.9, 26.55], [-78.9, 26.5]],
  [[-77.4, 27.0], [-77.0, 26.6], [-77.2, 25.9], [-77.5, 26.3]], [[-77.55, 25.12], [-77.25, 25.12], [-77.3, 24.98], [-77.5, 24.98]],
  [[-76.8, 25.55], [-76.2, 25.3], [-76.1, 24.7], [-76.35, 25.1], [-76.7, 25.35]], [[-75.75, 24.75], [-75.3, 24.2], [-75.45, 24.1], [-75.8, 24.6]],
  [[-75.3, 23.7], [-74.9, 23.1], [-75.05, 23.05], [-75.4, 23.6]], [[-73.7, 21.2], [-73.0, 20.95], [-73.2, 21.4]]];
const BANCO = [[-79.3, 25.9], [-78.0, 26.1], [-77.6, 25.6], [-76.6, 25.5], [-75.8, 24.0], [-75.4, 23.0], [-77.0, 22.4], [-78.6, 22.8], [-79.6, 23.6], [-79.3, 25.0]];
const BIM = PS([-79.27, 25.73]).map(Math.round), ATL = [228, 66];
const p4 = (t) => {
  fijo('sueno', () => {
    grad(0, 0, 319, 179, pal('#1a3a6a', '#1e4a7a', '#24588a', '#2a6898', '#2e74a0'), 0.8, 41);
    for (let y = 4; y < 180; y += 5) for (let x = (y * 7) % 11; x < 320; x += 11) if (hh(x, y, 42) < 0.6) { ps(x, y, K('#3a86b0')); ps(x + 1, y - 1, K('#3a86b0')); ps(x + 2, y, K('#3a86b0')); }
    pintar(R, PS, [BANCO], (x, y) => (bay(x, y) < 0.4 ? K('#5ac8c8') : K('#4ab0bc')), { borde: false });
    pintar(R, PS, TIERRA, (x, y) => (hh(x >> 1, y, 43) < 0.12 ? K('#7a9a4a') : bay(x, y) < 0.3 ? K('#a8b868') : K('#98b058')), { somera: K('#6ab8c0'), borde: K('#3a4a2a') });
    pintar(R, PS, BAHAMAS, K('#e8dca8'), { somera: K('#8ad8d0'), borde: K('#6a6a3a') });
    // las palmas de Florida y de Cuba, en puntitos
    for (let k = 0; k < 40; k++) { const x = Math.round(hh(k, 1, 44) * 320), y = Math.round(hh(k, 2, 44) * 180); if (R.pget(x, y) === K('#98b058')) { ps(x, y, K('#3a6a2a')); ps(x + 1, y - 1, K('#4a7a32')); ps(x - 1, y - 1, K('#4a7a32')); } }
  });
  // olas que corren por el mar del sueño
  for (let k = 0; k < 24; k++) { const x = Math.round((hh(k, 3, 45) * 340 + t * (6 + k % 3 * 3)) % 340) - 10, y = Math.round(hh(k, 4, 45) * 170) + 5; const cc = R.pget(x, y); if (cc === K('#1a3a6a') || cc === K('#1e4a7a') || cc === K('#24588a') || cc === K('#2a6898') || cc === K('#2e74a0')) { ps(x, y, K('#8ad0e8')); ps(x + 1, y - 1, K('#c8eef8')); ps(x + 2, y, K('#8ad0e8')); } }
  // la isla de la leyenda: aparece en «Atlantis» con sus anillos; en «Poseidia» se enciende el trozo de poniente, que
  // se hace pequeño y viaja hasta Bimini
  const ap = ease(tramo(t, atl - 0.5, atl + 0.6)), vu = ease(tramo(t, posei + 0.7, bimi)), ap2 = 1 - tramo(t, posei + 0.4, posei + 1.4);
  if (ap > 0) { const cx = ATL[0], cy = ATL[1], rx = 30, ry = 18;
    for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) { const q = (x / rx) ** 2 + (y / ry) ** 2; if (q > 1) continue; if (x < -rx * 0.35 && vu > 0) continue; const ring = Math.abs(Math.sqrt(q) - 0.55) < 0.07 || Math.abs(Math.sqrt(q) - 0.3) < 0.07;
      const fx = bay(cx + x, cy + y), vis = ap * (0.35 + ap2 * 0.65);
      if ((q > 0.84 || ring) && fx < vis) ps(cx + x, cy + y, ring ? K('#fff0a0') : K('#f0c860')); else if (fx < vis * 0.55) ps(cx + x, cy + y, (x + y) % 5 === 0 ? K('#e8b830') : K('#a87a30')); }
    if (ap2 > 0) { R.disco(cx, cy, 3, K('#fff4c0')); ps(cx, cy - 4, K('#ffffff')); } }
  const lit = tramo(t, posei - 0.2, posei + 0.3);
  if (lit > 0) { const sx = Math.round(lerp(ATL[0] - 22, BIM[0], vu)), sy = Math.round(lerp(ATL[1] + 2, BIM[1], vu)), r = Math.round(lerp(9, 3, vu));
    R.disco(sx, sy, r + 2, K('#b07a20')); R.disco(sx, sy, r + 1, K('#e8b830')); R.disco(sx, sy, r, K('#fff0a0')); if (r > 4) { R.disco(sx, sy, r - 3, K('#e8b830')); R.disco(sx, sy, 1, K('#ffffff')); }
    if (vu > 0 && vu < 1) for (let i = 1; i < 9; i++) if ((i + Math.floor(t * 10)) % 2) ps(sx + i * 3 * (ATL[0] - BIM[0] > 0 ? 1 : -1), sy - i * 0.3, K('#ffe8a0')); }
  if (t > bimi) { const r = 3 + Math.round(((t - bimi) * 1.6 % 1) * 10); for (let a2 = 0; a2 < TAU; a2 += 0.2) ps(BIM[0] + Math.cos(a2) * r, BIM[1] + Math.sin(a2) * r * 0.7, K('#fff4b0')); chincheta(R, BIM[0], BIM[1] + 1, t, K('#e8b830'), { baja: ease(tramo(t, bimi - 0.1, bimi + 0.35)) }); }
  sueno(t);
};

// ── 5 · INSERTO de la profecía: la isla sale del mar; pasan las hojas del calendario ──
const p5 = (t) => {
  fijo('profecia', () => {
    grad(0, 0, 319, 95, pal('#3a2a6a', '#5a3a7a', '#8a4a7a', '#c86a6a', '#e8945a', '#f4c070'), 0.9, 51);
    R.disco(88, 92, 13, K('#f8d890')); R.disco(88, 92, 11, K('#fff0b0'));
    grad(0, 96, 319, 179, pal('#c87a5a', '#7a4a6a', '#3a3a6a', '#2a2a5a', '#1e2048'), 0.7, 52);
    for (let x = 0; x < 320; x++) ps(x, 96, K('#f4c070'));
    // las islas bajas de Bimini en el horizonte, con palmas
    for (const [x0, w] of [[8, 40], [250, 26]]) { for (let x = x0; x < x0 + w; x++) { const hgt = Math.round(2 + Math.sin((x - x0) / w * Math.PI) * 3); R.linea(x, 96 - hgt, x, 96, K('#3a2a4a')); } for (let p = 0; p < 3; p++) { const px = x0 + 6 + p * Math.round(w / 3); R.linea(px, 94, px + 1, 85, K('#2a1e3a')); R.linea(px + 1, 85, px - 3, 87, K('#2a1e3a')); R.linea(px + 1, 85, px + 5, 87, K('#2a1e3a')); R.linea(px + 1, 85, px + 2, 82, K('#2a1e3a')); } }
  });
  // nubes de tres tonos a tres velocidades
  for (const [x0, y, w, v] of [[30, 30, 46, 2.2], [180, 20, 60, 1.2], [120, 54, 30, 3.4], [260, 60, 36, 2.8]]) nube(((x0 + t * v) % 400) - 40, y, w, pal('#7a3a6a', '#c86a7a', '#f8b088'));
  // el camino del sol y las olas que brillan
  for (let y = 98; y < 180; y += 2) { const ww = 3 + (y - 96) * 0.25; for (let k = 0; k < 3; k++) { const x = Math.round(88 + Math.sin(t * 2 + y * 0.7 + k * 2) * ww); if (hh(y, k, Math.floor(t * 3)) < 0.6) { ps(x, y, K('#ffe0a0')); ps(x + 1, y, K('#f4b070')); } } }
  for (let k = 0; k < 110; k++) { const y = 100 + Math.round(hh(k, 1, 53) * 78), x = Math.round((hh(k, 2, 53) * 330 + t * (4 + (y - 96) * 0.12)) % 330) - 5; if (Math.abs(x - 88) > 16) { ps(x, y, K('#5a5a8a')); ps(x + 1, y - 1, K('#8a7aa8')); ps(x + 2, y, K('#5a5a8a')); } }
  // LA ISLA QUE SALE DEL MAR: roca, la escalinata y el templito blanco de tejado dorado; el agua le chorrea
  const su = ease(tramo(t, rise - 0.2, rise + 1.9)), X = 196, base = 104, alto = Math.round(su * 38);
  if (su > 0) { R.recorte([0, 0, 319, base]);
    const top = base - alto;
    R.poligono([[X - 46, base + 2], [X - 34, top + 16], [X - 20, top + 10], [X + 22, top + 10], [X + 36, top + 18], [X + 48, base + 2]], K('#4a3a4a'));
    R.poligono([[X - 40, base + 2], [X - 30, top + 18], [X - 18, top + 12], [X + 20, top + 12], [X + 32, top + 19], [X + 42, base + 2]], K('#6a4a5a'));
    for (let l = 0; l < 4; l++) { const yl = top + 20 + l * 7; R.linea(X - 38 + l * 2, yl, X + 40 - l * 2, yl + (l % 2), K('#5a3e4e')); }
    for (let k = 0; k < 30; k++) { const x = X - 34 + Math.round(hh(k, 1, 54) * 68), y = top + 14 + Math.round(hh(k, 2, 54) * 26); ps(x, y, K('#8a6a6a')); ps(x + 1, y, K('#3a2a3a')); }
    for (let k = 0; k < 9; k++) { const x = X - 30 + k * 7 + (k % 2) * 2, y = top + 11 + (k % 3); ps(x, y, K('#5a8a4a')); ps(x + 1, y - 1, K('#7aaa5a')); ps(x - 1, y - 1, K('#4a7a3a')); }
    for (const sx of [-26, 24]) { R.linea(X + sx, top + 12, X + sx + 1, top + 2, K('#4a3a2a')); for (const [dx, dy] of [[-4, 2], [4, 2], [-3, -1], [3, -1]]) R.linea(X + sx + 1, top + 2, X + sx + 1 + dx, top + 2 + dy, K('#3a6a3a')); }
    R.poligono([[X - 18, top + 11], [X + 18, top + 11], [X + 14, top + 7], [X - 14, top + 7]], K('#d8d0c0'));
    for (let i = 0; i < 5; i++) { const cx = X - 12 + i * 6; R.linea(cx, top - 6, cx, top + 7, K('#f4f0e4')); ps(cx + 1, top - 2, K('#b8ae9a')); ps(cx + 1, top + 3, K('#b8ae9a')); }
    R.poligono([[X - 16, top - 6], [X + 16, top - 6], [X, top - 14]], K('#e8b830')); R.linea(X - 14, top - 7, X, top - 13, K('#fff0a0'));
    for (let k = 0; k < 10; k++) { const x = X - 36 + k * 8, y0 = top + 16 + ((k * 5) % 9), yy = y0 + ((t * 30 + k * 7) % Math.max(4, alto - 10)); if (su < 1 || Math.sin(t * 2 + k) > 0) { ps(x, yy, K('#a8d8f0')); ps(x, yy + 1, K('#e8f8ff')); } }
    R.recorte(null);
    for (let x = X - 52; x <= X + 52; x++) if ((x + Math.floor(t * 8)) % 3) ps(x, base + 1 + Math.round(Math.sin(x * 0.4 + t * 5)), K('#f4f0f0'));
  }
  // las hojas del calendario que pasan volando (de colores, sin números) mientras la barra corre hasta 1968
  const hu = tramo(t, expect - 0.2, P6 - 0.1);
  if (hu > 0 && hu < 1) for (let k = 0; k < 16; k++) { const f = hu * 1.5 - k * 0.04; if (f < 0 || f > 1.15) continue; const x = Math.round(340 - f * 400 + (k % 3) * 11), y = Math.round(50 + (k * 23) % 40 + Math.sin(t * 5 + k) * 6 - f * 14), w = Math.sin(t * 9 + k) > 0;
    const col = [K('#f4f0e4'), K('#f8d8d0'), K('#d8e8f8'), K('#f4ecc0')][k % 4]; R.poligono([[x, y], [x + 11, y + (w ? -3 : 1)], [x + 12, y + 10], [x + 1, y + 11]], K('#3a2a3a')); R.poligono([[x + 1, y + 1], [x + 10, y + (w ? -2 : 2)], [x + 11, y + 9], [x + 2, y + 10]], col);
    R.linea(x + 1, y + 1, x + 10, y + (w ? -2 : 2), K('#c83a2a')); R.linea(x + 1, y + 2, x + 10, y + (w ? -1 : 3), K('#c83a2a')); for (let q = 0; q < 3; q++) ps(x + 3 + q * 3, y + 5 + (w ? -1 : 1) + q % 2, K('#a8a090')); }
  for (let k = 0; k < 3; k++) gaviota(((k * 110 + t * 14) % 360) - 20, 40 + k * 12 + Math.sin(t + k) * 3, t, k);
  sueno(t);
};

// ── 6 · a bordo (F2): un buzo se deja caer de espaldas ──
const p6 = (t) => {
  const ch = tramo(t, cae - 0.05, cae + 0.9);
  T.bimini(R, t, { encuadre: 'mar', camara: 'cerca', chapuzon: ch > 0 && ch < 1 ? ch : 0, xChapuzon: 222 });
  // el segundo buzo, sentado en la nevera, se pone las aletas y luego levanta el pulgar
  R.actor(EL.buzo68bAF, 92, 170, t, { dir: 1, dedo: t > cae + 0.3, sonrisa: t > cae + 0.3, habla: t > sept - 1 && t < sept - 0.2 && Math.sin(t * 7) > 0 });
  const w = tramo(t, P6 + 0.4, P6 + 1.9), sube = tramo(t, P6 + 2.0, P6 + 2.4), cu = tramo(t, sept - 0.05, cae);
  if (cu <= 0) {
    const x = Math.round(lerp(140, 200, ease(w))), suelo = Math.round(lerp(170, 140, ease(sube)));
    R.actor(EL.buzo68AF, x, suelo, t, { dir: 1, anda: w > 0 && w < 1, salto: sube > 0 && sube < 1 ? Math.round(Math.sin(sube * Math.PI) * 6) : 0, sonrisa: sube >= 1, dedo: sube >= 1 && t > sept - 0.9 });
    if (sube >= 1) { R.rect(200, 140, 214, 140, K('#2a2a32')); }
  } else if (cu < 1) { R.recorte([0, 0, 319, 126]); R.actor(EL.buzo68AF, Math.round(200 + cu * 14), Math.round(140 + cu * cu * 30), t, { dir: -1, sorpresa: true, brazos: true }); R.recorte(null); }
  T.biminiDelante(R, t, { encuadre: 'mar', camara: 'cerca' });
};

// ── 7 · bajo el agua (F3): los dos buzos nadan sobre la hilera y la señalan ──
const p7 = (t) => {
  T.bimini(R, t, { encuadre: 'fondo' });
  // el brillo que recorre la hilera en «long line»
  const gl = tramo(t, linea - 0.2, linea + 1.4);
  if (gl > 0 && gl < 1) for (let k = 0; k < 9; k++) { const u = gl - k * 0.03; if (u < 0) continue; const x = Math.round(lerp(30, 152, u)), y = Math.round(lerp(150, 70, u)); ps(x, y, K('#ffffff')); ps(x + 1, y, K('#c8f4f8')); ps(x, y - 1, K('#c8f4f8')); }
  const u = ease(tramo(t, P7, spotted + 1.2)), v = ease(tramo(t, P7 + 0.6, spotted + 2));
  const ax = Math.round(lerp(-30, 206, u)), ay = Math.round(lerp(84, 96, u) + Math.sin(t * 2) * 2), bx = Math.round(lerp(-60, 176, v)), by = Math.round(lerp(70, 78, v) + Math.sin(t * 2 + 1) * 2);
  girado(EL.buzo68bAF, bx, by, t, { anda: v < 1, sonrisa: t > blocks }, 'nada');
  girado(EL.buzo68AF, ax, ay, t, { anda: u < 1, dedo: t > blocks - 0.4, sorpresa: t > spotted && t < blocks }, 'nada');
  for (const [x, y, f] of [[ax, ay, 0], [bx, by, 1.3]]) for (let k = 0; k < 4; k++) { const q = ((t * 0.9 + k * 0.25 + f) % 1); burbuja(x + 2 + Math.sin(t * 4 + k) * 2, y - 4 - q * 40, q > 0.6 ? 2 : 1); }
  T.biminiDelante(R, t, { encuadre: 'fondo' });
};

// ── 8 · la barca (F1): el buzo sale y señala abajo; en «come true» saltan los de la barca (golpe) ──
const p8 = (t) => {
  const s1 = tramo(t, road - 0.3, road + 0.4);
  T.bimini(R, t, { encuadre: 'mar', chapuzon: s1 > 0 && s1 < 1 ? s1 : 0, xChapuzon: 58 });
  const salto = t > come - 0.05 && t < come + 0.9 ? Math.round(Math.sin(tramo(t, come - 0.05, come + 0.9) * Math.PI) * 7) : 0, fiesta = t > come - 0.05;
  R.actor(EL.marinero, 124, 150, t, { dir: -1, habla: t > word && t < come - 0.2 && Math.sin(t * 7) > 0, sorpresa: t > road + 0.3 && t < word, brazos: fiesta, salto, sonrisa: fiesta });
  R.actor(EL.buzo68bAF, 152, 150, t, { dir: -1, dedo: t > road + 0.6 && !fiesta, sorpresa: t > road + 0.3 && t < word + 0.6, brazos: fiesta, salto: fiesta ? Math.max(0, salto - 1) : 0, sonrisa: fiesta });
  // el buzo que asoma junto a la popa: cabeza y hombros sobre el agua, se sube la máscara y señala abajo
  const em = tramo(t, road - 0.2, road + 0.5);
  if (em > 0) { R.recorte([0, 0, 319, 156]); R.actor(EL.buzo68AF, 50, Math.round(lerp(186, 170, ease(em))), t, { dir: 1, sorpresa: t > road + 0.6 && t < come, dedo: t > road + 0.8 && !fiesta, brazos: fiesta, sonrisa: fiesta }); R.recorte(null);
    for (let x = 46; x <= 70; x++) if ((x + Math.floor(t * 6)) % 3) ps(x, 157 + Math.round(Math.sin(x * 0.6 + t * 4)), K('#f4fbff')); }
  if (fiesta && t < come + 1.4) { R.icono('!', 128, Math.round(108 - salto), K('#fff0a0')); R.icono('!', 156, Math.round(108 - salto), K('#fff0a0')); }
  T.biminiDelante(R, t, { encuadre: 'mar' });
  // las gaviotas que salen volando del agua con el alboroto
  if (fiesta) for (let k = 0; k < 3; k++) { const f = tramo(t, come + k * 0.15, come + 2.5); gaviota(230 + k * 14 + f * 50, 150 - f * 80 - k * 6, t, k); }
};

// ── 9 · INSERTO mitad fuera, mitad dentro: Atom nada con su tubo sobre la hilera que se pierde a lo lejos ──
const WL = 64, FUGA = [304, 100];
const p9 = (t) => {
  fijo('dosaguas', () => {
    grad(0, 0, 319, WL - 1, pal('#4a9ad8', '#6ab0e0', '#8ac4e8', '#b0d8f0'), 0.8, 61);
    // la isla a lo lejos, a la izquierda: playa, palmas, casitas
    for (let x = 0; x < 120; x++) { const hgt = Math.round(3 + Math.sin(x / 120 * Math.PI) * 4 + hh(x >> 2, 1, 62) * 2); R.linea(x, WL - hgt, x, WL - 1, x % 7 < 2 ? K('#3a7a4a') : K('#4a8a52')); ps(x, WL - 1, K('#f0e8c8')); }
    for (const [x, col] of [[30, '#f4f0e4'], [52, '#e8a0a0'], [76, '#a8d0f0']]) { R.rect(x, WL - 8, x + 4, WL - 3, K(col)); R.rect(x - 1, WL - 9, x + 5, WL - 9, K('#a83a2a')); ps(x + 2, WL - 5, K('#3a3a46')); }
    for (const x of [14, 44, 66, 98]) { R.linea(x, WL - 4, x + 1, WL - 15, K('#6a4a2a')); for (const [dx, dy] of [[-5, 2], [5, 2], [-3, -1], [4, -1]]) R.linea(x + 1, WL - 15, x + 1 + dx, WL - 15 + dy, K('#2a6a2a')); }
    // bajo el agua: el turquesa que se oscurece hacia abajo; el arrecife lejano en la bruma
    grad(0, WL, 319, 179, pal('#6ad8d4', '#4ac8cc', '#34b4c0', '#2aa0b4', '#2090a8'), 0.9, 63);
    for (let x = 0; x < 320; x++) { const hgt = Math.round(7 + Math.sin(x * 0.07) * 4 + hh(x >> 2, 1, 68) * 6); for (let y = 100 - hgt; y < 100; y++) if (bay(x, y) < 0.75) R.pset(x, y, y < 100 - hgt + 2 ? K('#3aa8b8') : K('#2e98ac')); }
    // EL FONDO DE ARENA en perspectiva, con ondas que se apagan en la bruma
    for (let y = 98; y < 180; y++) { const fog = 1 - (y - 98) / 81; for (let x = 0; x < 320; x++) { const sv = Math.sin(x * 0.32 / (0.35 + (y - 98) / 60) + y * 0.9 + Math.sin(x * 0.04) * 3), v = hh(x >> 1, y >> 1, 69);
      const col = sv > 0.6 ? K('#ecdcb0') : sv > -0.3 ? (v < 0.2 ? K('#c8b488') : K('#dccb9c')) : K('#c0ac80'); R.pset(x, y, mez(col, K('#2e9cb0'), Math.min(0.9, fog * fog * 0.95))); } }
    // corales, gorgonias, erizos y hierbas por el fondo (más pequeños cuanto más lejos)
    for (let k = 0; k < 34; k++) { const y = 104 + Math.round(hh(k, 2, 70) ** 0.7 * 74), x = Math.round(hh(k, 1, 70) * 320), sc = 0.4 + (y - 100) / 80, fog = Math.max(0, 1 - (y - 98) / 81) * 0.8;
      if (k % 3 === 0) { R.disco(x, y - Math.round(2 * sc), Math.max(1, Math.round(3 * sc)), mez(K('#a8784a'), K('#2e9cb0'), fog)); ps(x - 1, y - Math.round(3 * sc), mez(K('#d8a870'), K('#2e9cb0'), fog)); }
      else if (k % 3 === 1) for (let l = 0; l < 3; l++) R.linea(x + l * 2 - 2, y, x + l * 3 - 3, y - Math.round(7 * sc), mez(K('#a84a9a'), K('#2e9cb0'), fog));
      else { R.linea(x, y, x - 1, y - Math.round(5 * sc), mez(K('#3a8a4a'), K('#2e9cb0'), fog)); R.linea(x + 1, y, x + 2, y - Math.round(4 * sc), mez(K('#4a9a52'), K('#2e9cb0'), fog)); } }
    // LA HILERA DE BLOQUES: casi rectangulares, uno tras otro, desde abajo a la izquierda hasta perderse a lo lejos
    for (let k = 18; k >= 0; k--) { const sc = Math.pow(0.84, k), u = 1 - sc, cx = lerp(34, FUGA[0], u), y1 = Math.round(lerp(176, FUGA[1] + 6, u)), w = Math.round(66 * sc), hgt = Math.max(1, Math.round(16 * sc)), top = Math.max(1, Math.round(9 * sc));
      if (w < 3) continue; const x0 = Math.round(cx - w / 2), sk = Math.round(w * 0.22), fog = Math.min(0.85, u * 0.95);
      const cT = mez(K('#cfc092'), K('#2e9cb0'), fog), cF = mez(K('#9a8a68'), K('#2a94aa'), fog), cS = mez(K('#62563f'), K('#2690a8'), fog), cR = mez(K('#7a6c52'), K('#2690a8'), fog);
      R.poligono([[x0 + w, y1], [x0 + w + Math.round(sk * 0.6), y1 - top], [x0 + w + Math.round(sk * 0.6), y1 - hgt - top], [x0 + w, y1 - hgt]], cR);
      R.poligono([[x0 + Math.round(sk * 0.6), y1 - hgt - top], [x0 + w + Math.round(sk * 0.6), y1 - hgt - top], [x0 + w, y1 - hgt], [x0, y1 - hgt]], cT);
      R.rect(x0, y1 - hgt, x0 + w, y1, cF); R.linea(x0, y1, x0 + w, y1, cS); R.linea(x0, y1 - hgt, x0 + w, y1 - hgt, mez(cT, K('#ffffff'), 0.25));
      for (let q = 0; q < Math.round(14 * sc) + 1; q++) { const px = x0 + 1 + Math.round(hh(k, q, 64) * (w - 2)), py = y1 - hgt + 1 + Math.round(hh(q, k, 64) * Math.max(1, hgt - 2)); ps(px, py, cS); }
      if (k < 8) { for (let q = 0; q < Math.round(10 * sc) + 2; q++) { const px = x0 + 2 + Math.round(hh(k, q, 74) * (w - 3)), py = y1 - hgt - 1 - Math.round(hh(q, k, 74) * (top - 1)); ps(px, py, q % 3 ? mez(K('#a89a74'), K('#2e9cb0'), fog) : mez(K('#5a8a3a'), K('#2e9cb0'), fog)); }
        for (let l = 1; l < 3; l++) R.linea(x0, y1 - Math.round(hgt * l / 3), x0 + w, y1 - Math.round(hgt * l / 3) + (l % 2), mez(cF, cS, 0.45)); }
      // la sombra en la arena
      R.linea(x0 + 2, y1 + 1, x0 + w + 2, y1 + 1, mez(K('#8a7a58'), K('#2e9cb0'), fog)); }
  });
  // los rayos de sol que se mecen bajo el agua
  for (let k = 0; k < 6; k++) { const x0 = 20 + k * 56 + Math.sin(t * 0.6 + k) * 10; for (let y = WL + 2; y < 168; y++) { const x = Math.round(x0 + (y - WL) * 0.35), f = 0.75 - (y - WL) / 140; for (let w = 0; w < 4; w++) if (((x + w + y) & 3) === 0 && hh(x + w, y, 66) < f) R.pset(x + w, y, mez(R.pget(x + w, y), K('#e8fcff'), 0.3)); } }
  // nubes de tres tonos y gaviotas arriba
  for (const [x0, y, w, v] of [[40, 30, 44, 2], [200, 40, 34, 3.2], [140, 24, 54, 1.3], [300, 50, 26, 4.4]]) nube(((x0 + t * v) % 400) - 40, y, w, pal('#9ab8d8', '#d8e8f4', '#ffffff'));
  for (let k = 0; k < 2; k++) gaviota(((k * 150 + t * 18) % 360) - 20, 22 + k * 10, t, k);
  // la barca lejana con la bandera de buceo
  { const bx = 240; R.rect(bx, WL - 4, bx + 22, WL - 1, K('#f4f0e4')); R.rect(bx, WL - 2, bx + 22, WL - 2, K('#3a6ab0')); R.linea(bx + 20, WL - 4, bx + 20, WL - 14, K('#3a3a3a')); R.rect(bx + 21, WL - 14, bx + 26 + Math.round(Math.sin(t * 6)), WL - 10, K('#d83a2a')); R.linea(bx + 21, WL - 10, bx + 26, WL - 14, K('#ffffff')); }
  // el banco de peces, una tortuga y una raya que pasan
  for (let k = 0; k < 16; k++) { const bx = ((t * 14) % 420) - 60, x = Math.round(330 - bx + (k % 4) * 6 + Math.sin(t * 3 + k) * 2), y = 112 + (k >> 2) * 4 + Math.round(Math.sin(t * 2 + k * 0.7) * 2); R.rect(x, y, x + 3, y + 1, k % 3 ? K('#3a6ad8') : K('#f4d040')); ps(x + 4, y, K('#2a3aa8')); ps(x + 4, y + 1, K('#2a3aa8')); ps(x, y, K('#1a1a1a')); }
  { const tx = Math.round(lerp(-30, 340, ((t - P9) / 14) % 1)), ty = 92 + Math.round(Math.sin(t) * 2), fl = Math.sin(t * 3) > 0 ? 1 : -1;
    R.disco(tx, ty, 5, K('#4a5a2a')); R.disco(tx, ty, 4, K('#7a8a3a')); for (const [dx, dy] of [[-2, -2], [2, -2], [0, 1], [-3, 1], [3, 1]]) ps(tx + dx, ty + dy, K('#a8aa5a'));
    R.disco(tx + 7, ty - 1, 2, K('#8a9a5a')); ps(tx + 8, ty - 2, K('#1a1a1a')); R.linea(tx + 2, ty + 4, tx + 6, ty + 6 + fl, K('#6a7a3a')); R.linea(tx + 2, ty - 4, tx + 6, ty - 6 - fl, K('#6a7a3a')); R.linea(tx - 4, ty + 3, tx - 7, ty + 5, K('#6a7a3a')); }
  { const rx = Math.round(lerp(340, -30, ((t - P9 + 3) / 11) % 1)), ry = 150, ala = Math.round(Math.sin(t * 2.5) * 2);
    R.poligono([[rx - 9, ry - ala], [rx, ry - 4], [rx + 9, ry - ala], [rx, ry + 3]], K('#5a5a62')); R.poligono([[rx - 6, ry - ala], [rx, ry - 3], [rx + 6, ry - ala], [rx, ry + 2]], K('#7a7a84')); R.linea(rx, ry + 3, rx + 1, ry + 10, K('#4a4a52')); R.linea(rx - 7, ry + 6, rx + 7, ry + 6, mez(K('#2e9cb0'), K('#1a5a6a'), 0.4)); }
  // ATOM: se tira en la superficie y nada con su tubo de izquierda a derecha sobre la hilera
  const u = ease(tramo(t, P9 + 0.4, P10 - 0.4)), x = Math.round(lerp(44, 210, u)), mira = t > blq - 0.2;
  const y = WL + 21 + Math.round(Math.sin(t * 3) * 1.5);
  const r = AT.atom(R, x, y, t, { s: 2, dir: 1, pose: mira ? 'senala' : Math.floor(t * 3) % 2 ? 'brazos' : 'camina', cara: mira ? 'sorpresa' : 'sonrisa' });
  const [cx, cy] = r.centro.map(Math.round); R.linea(cx + 7, cy - 4, cx + 10, cy - 26, K('#c85a1a')); R.linea(cx + 8, cy - 4, cx + 11, cy - 26, K('#f08a2a')); R.linea(cx + 9, cy - 4, cx + 12, cy - 26, K('#f8b050')); R.rect(cx + 9, cy - 29, cx + 13, cy - 26, K('#2a2a32'));
  // la línea del agua, por delante de Atom: ondas con su brillo que corren
  for (let x2 = 0; x2 < 320; x2++) { const yy = WL + Math.round(Math.sin(x2 * 0.18 + t * 3) * 1.2); ps(x2, yy, (x2 + Math.floor(t * 10)) % 9 < 2 ? K('#ffffff') : K('#a8e8f0')); if (Math.abs(x2 - cx) > 12) ps(x2, yy + 1, K('#4ac0cc')); }
  if (t < P9 + 1.2) { const sp = tramo(t, P9, P9 + 1.2); for (let k = 0; k < 10; k++) { const ang = Math.PI + k / 9 * Math.PI; ps(44 + Math.cos(ang) * sp * 18, WL + Math.sin(ang) * sp * 12 + sp * sp * 14, K('#f4fbff')); } }
  for (let k = 0; k < 4; k++) { const q = (t * 0.8 + k * 0.25) % 1; burbuja(x - 6 - q * 10, y - 4 - q * 14, q > 0.5 ? 2 : 1); }
};

// ── 10 · la ciudad de la leyenda (A2): Atom, en la cubierta, se imagina encima de la Atlántida ──
const p10 = (t) => {
  T.ciudad(R, t, { encuadre: 'anillos', camara: 'cerca' });
  const pose = t > atl2 - 0.3 ? 'senala' : t > right - 0.6 ? 'brazos' : 'quieto';
  AT.atom(R, 112, 166, t, { s: 2, dir: 1, pose, cara: t > right - 0.6 ? 'sonrisa' : 'sorpresa', habla: 0 });
  T.ciudadDelante(R, t, { encuadre: 'anillos', camara: 'cerca' });
  // el sueño se deshace: suben burbujas y el agua tiñe la imagen
  const fin = tramo(t, Q1 - 0.7, Q1);
  if (fin > 0) { T.tinte(R, 0, 179, [40, 170, 190], fin * 0.5); for (let k = 0; k < 40; k++) { const x = Math.round(hh(k, 1, 71) * 320), y = Math.round(180 - fin * (120 + hh(k, 2, 71) * 160)); burbuja(x + Math.sin(t * 6 + k) * 2, y, k % 3 ? 1 : 2); } }
};

// ── 11 · PAUSA en la mesa del estudio (J2): GAG 5, el despertador ──
const q1 = (t) => {
  const g = T.estudio(R, t, { camara: 'mesa', pizarra: (R2, t2, rr) => { const [x0, y0, x1, y1] = rr || [0, 24, 100, 50];
    for (let x = x0 + 4; x < x1 - 4; x++) { const y = y0 + 8 + Math.round(Math.sin(x * 0.4) * 1.5); if ((x & 1) === 0) R2.pset(x, y, K('#e8f0e8')); }
    for (let k = 0; k < 30; k++) R2.pset(x0 + 6 + Math.round(hh(k, 1, 72) * (x1 - x0 - 12)), y0 + 16 + Math.round(hh(k, 2, 72) * 8), K('#d8e0c8')); } });
  const m = g.mesa || [108, 92, 222, 146];
  const pec = T.c_pecera(R, 140, m[3], t, { escala: 1.5, hunde: lerp(0.45, 0.55, ease(tramo(t, Q1 + 0.5, Q2 - 0.3))), glu: tramo(t, Q1 + 0.5, Q2 - 0.3) > 0 && tramo(t, Q1 + 0.5, Q2 - 0.3) < 1 ? 1 : 0 });
  const suena = t > notice - 0.05 && t < notice + 1.2 ? 1 : 0;
  T.c_gagAF(R, 214, m[3], t, { tipo: 'despertador', escala: 2, suena, dir: -1 });
  const desp = t > notice + 0.2, quita = tramo(t, studied - 0.2, studied + 0.4), sx = desp ? Math.round(Math.sin(tramo(t, notice + 0.2, notice + 0.8) * Math.PI) * 10) : 0;
  const ax = 184, suelo = m[3] + 4;
  const r = AT.atom(R, ax, suelo - sx, t, { s: 2, dir: desp && quita >= 1 ? -1 : 1, pose: !desp ? 'quieto' : quita < 1 ? 'brazos' : 'senala', cara: !desp ? 'normal' : quita < 1 ? 'sorpresa' : 'sonrisa', fase: desp ? 0 : dormido(t), habla: quita >= 1 && t > studied + 0.6 ? 0.6 : 0 });
  // las burbujitas del sueño (sin letras)
  if (!desp) for (let k = 0; k < 3; k++) { const q = (t * 0.7 + k * 0.33) % 1; R.disco(Math.round(r.centro[0] + 6 + q * 10), Math.round(r.centro[1] - 8 - q * 16), 1 + Math.round(q * 2), K('#d8e8f8')); }
  // el papel: salta del cuaderno, se le pega a la cara, y él se lo quita
  const vuela = tramo(t, notice + 0.15, notice + 0.55);
  if (vuela > 0) { const [fx, fy] = r.centro; let px, py;
    if (vuela < 1) { px = lerp(232, fx - 7, vuela); py = lerp(m[3] - 4, fy - 7, vuela) - Math.sin(vuela * Math.PI) * 20; }
    else if (quita < 1) { px = fx - 7; py = fy - 7; } else { const ca = tramo(t, studied + 0.4, studied + 1.2); px = lerp(fx - 18, 236, ca); py = lerp(fy - 4, m[3] - 3, ca) - Math.sin(ca * Math.PI) * 8; }
    px = Math.round(px); py = Math.round(py); R.rect(px, py, px + 14, py + 13, K('#2a2430')); R.rect(px + 1, py + 1, px + 13, py + 12, K('#f6f2e4'));
    for (let l = 0; l < 4; l++) R.linea(px + 3, py + 3 + l * 3, px + 11, py + 3 + l * 3, K('#a8c0d8')); R.linea(px + 2, py + 1, px + 2, py + 12, K('#e8a0a0')); }
  T.estudioDelante(R, t, { camara: 'mesa' });
};

// ── 12 · la losa de cerca (F4): la arena se cementa en una losa y se parte en bloques ──
const q2 = (t) => {
  const gr = ease(tramo(t, cracks - 0.5, Q3 - 0.4));
  T.bimini(R, t, { encuadre: 'fondo', camara: 'cerca', grietas: gr });
  // el brillo de la arena que se cementa: una onda de luz cruza la cara de arriba de la losa
  const ce = tramo(t, Q2 + 0.2, slab + 0.8);
  if (ce > 0 && ce < 1) for (let y = 104; y < 166; y++) for (let x = 0; x < 320; x++) { const dx = x - (ce * 400 - 40) - (y - 104) * 0.4; if (Math.abs(dx) < 14 && bay(x, y) < 0.7 * (1 - Math.abs(dx) / 14)) R.pset(x, y, mez(R.pget(x, y), K('#fff6d0'), 0.55)); }
  // granos de arena que bajan y se posan
  for (let k = 0; k < 22; k++) { const q = ((t - Q2) * 0.5 + hh(k, 1, 81)) % 1, x = Math.round(hh(k, 2, 81) * 320 + Math.sin(t * 2 + k) * 3), y = Math.round(60 + q * 46); if (t < slab + 0.6) ps(x, y, k % 2 ? K('#f4e8c0') : K('#d8c8a0')); }
  // ATOM baja nadando y señala la grieta
  const u = ease(tramo(t, Q2 + 0.3, cracks - 0.6)), ax = Math.round(lerp(-30, 150, u)), ay = Math.round(lerp(78, 98, u) + Math.sin(t * 2.4) * 1.5);
  AT.atom(R, ax, ay, t, { s: 2, dir: 1, pose: t > cracks - 0.6 ? 'senala' : Math.floor(t * 3) % 2 ? 'brazos' : 'camina', cara: t > cracks ? 'sorpresa' : 'normal' });
  for (let k = 0; k < 3; k++) { const q = (t * 0.8 + k * 0.33) % 1; burbuja(ax + 2 + Math.sin(t * 4 + k), ay - 40 - q * 30, q > 0.6 ? 2 : 1); }
  if (t > cracks && t < cracks + 1.2) R.icono('!', 205, 92, K('#fff0a0'));
  T.biminiDelante(R, t, { encuadre: 'fondo', camara: 'cerca' });
};

// ── 13 · INSERTO: una playa de hoy, con su roca de playa partida en la orilla ──
const HOR = 70, ORI = 128;
const losas = []; for (let k = 0; k < 7; k++) losas.push([2 + k * 46 + (k % 2) * 2, 148 + (k % 3), 40 + (k % 3) * 2]);
const q3 = (t) => {
  fijo('playa', () => {
    grad(0, 0, 319, HOR - 1, pal('#3a8ae0', '#5aa4e8', '#7ab8ec', '#a8d4f2', '#c8e4f4'), 0.9, 91);
    grad(0, HOR, 319, ORI + 2, pal('#1e6aa8', '#2a86b8', '#34a4c4', '#4ac0c8', '#7ad8d0'), 0.8, 92);
    for (let y = ORI + 3; y < 180; y++) for (let x = 0; x < 320; x++) { const v = hh(x >> 1, y >> 1, 93), s = Math.sin(x * 0.12 + y * 0.6 + Math.sin(x * 0.03) * 2); R.pset(x, y, y < ORI + 14 ? (v < 0.3 ? K('#c8b88a') : K('#d8c89a')) : s > 0.7 ? K('#f4e8c4') : v < 0.15 ? K('#d0bc8c') : K('#ecdcb0')); }
    // conchas, piedrecitas y huellas
    for (let k = 0; k < 40; k++) { const x = Math.round(hh(k, 1, 94) * 320), y = ORI + 22 + Math.round(hh(k, 2, 94) * 54); ps(x, y, k % 3 ? K('#b8a478') : K('#f8f0f0')); if (k % 5 === 0) ps(x + 1, y, K('#e8a8a0')); }
    for (let k = 0; k < 10; k++) { const x = 40 + k * 9, y = 168 - k * 2; R.rect(x, y, x + 2, y + 1, K('#c8b48a')); R.rect(x + 4, y + 3, x + 6, y + 4, K('#c8b48a')); }
    // la arena mojada de la orilla, más oscura y brillante
    for (let y = ORI + 3; y < 146; y++) for (let x = 0; x < 320; x++) if (bay(x, y) < 0.8 - (y - ORI) / 30) R.pset(x, y, hh(x, y, 97) < 0.1 ? K('#e8dcc0') : K('#b8a47a'));
    // LA ROCA DE PLAYA: una losa gris partida en bloques casi rectangulares, con sus capas, sus grietas y sus algas
    for (const [x0, y0, w] of losas) { const P = (u, v) => [x0 + u, y0 + v];
      R.rect(x0 + 1, y0 + 12, x0 + w + 1, y0 + 13, K('#8a7a58'));
      R.rect(x0, y0 + 3, x0 + w, y0 + 11, K('#7a705a')); R.rect(x0, y0 - 4, x0 + w, y0 + 3, K('#b0a486')); R.rect(x0, y0 - 4, x0 + w, y0 - 4, K('#d0c4a4'));
      for (let l = 0; l < 2; l++) R.linea(x0, y0 + 6 + l * 3, x0 + w, y0 + 6 + l * 3 + (l ? 0 : 1), K('#625a48'));
      R.linea(x0, y0 + 11, x0 + w, y0 + 11, K('#4a4234')); R.linea(x0 + w, y0 - 4, x0 + w, y0 + 11, K('#4a4234')); R.linea(x0, y0 - 4, x0, y0 + 11, K('#8a8068'));
      for (let q = 0; q < 26; q++) { const qx = x0 + 1 + Math.round(hh(x0, q, 95) * (w - 2)), qy = y0 - 3 + Math.round(hh(q, x0, 95) * 13); ps(qx, qy, q % 3 === 0 ? K('#5a5244') : q % 3 === 1 ? K('#c8bc9c') : K('#94886c')); }
      const gx = x0 + Math.round(w * (0.4 + hh(x0, 1, 98) * 0.2)); R.linea(gx, y0 - 4, gx + 2, y0 + 2, K('#3a3428')); R.linea(gx + 2, y0 + 2, gx + 1, y0 + 11, K('#3a3428'));
      for (let q = 0; q < 4; q++) ps(x0 + 2 + q * Math.round(w / 4), y0 + 10, K('#4a7a3a')); ps(x0 + 3, y0 + 9, K('#5a8a3a')); }
    // el chiringuito de sombrillas y una toalla
    { const sx = 290; R.linea(sx, 178, sx + 3, 136, K('#7a5a3a')); R.poligono([[sx - 22, 142], [sx + 26, 134], [sx + 4, 124]], K('#e84a4a')); R.poligono([[sx - 10, 140], [sx + 4, 124], [sx + 12, 137]], K('#f4f0e4')); R.rect(sx - 46, 172, sx - 14, 178, K('#3a8ad8')); for (let x = sx - 46; x <= sx - 14; x += 4) R.rect(x, 172, x + 1, 178, K('#f4f0e4')); }
    { const cx = 60; R.rect(cx, 168, cx + 10, 174, K('#e8b830')); R.rect(cx + 2, 166, cx + 8, 167, K('#c83a2a')); R.linea(cx + 10, 168, cx + 14, 164, K('#7a5a3a')); }
  });
  // nubes, gaviotas, un velero que cruza
  for (const [x0, y, w, v] of [[30, 34, 50, 1.6], [190, 30, 40, 2.4], [120, 52, 30, 3.6], [300, 56, 26, 4.2], [260, 44, 44, 2.8], [80, 58, 22, 4.8]]) nube(((x0 + t * v) % 400) - 40, y, w, pal('#a8c0d8', '#e0ecf4', '#ffffff'));
  for (let k = 0; k < 3; k++) gaviota(((k * 120 + t * 16) % 360) - 20, 30 + k * 9 + Math.sin(t * 2 + k) * 2, t, k);
  { const vx = Math.round(((t * 6) % 360) - 20); R.poligono([[vx, HOR + 4], [vx + 14, HOR + 4], [vx + 11, HOR + 7], [vx + 2, HOR + 7]], K('#f4f0e4')); R.linea(vx + 7, HOR + 3, vx + 7, HOR - 10, K('#3a3a3a')); R.poligono([[vx + 8, HOR - 10], [vx + 8, HOR + 2], [vx + 15, HOR + 2]], K('#ffffff')); R.poligono([[vx + 6, HOR - 8], [vx + 6, HOR + 2], [vx + 1, HOR + 2]], K('#e8e0d0')); }
  // olas que corren por el mar
  for (let k = 0; k < 30; k++) { const y = HOR + 4 + Math.round(hh(k, 1, 96) * (ORI - HOR - 10)), x = Math.round((hh(k, 2, 96) * 340 + t * (3 + (y - HOR) * 0.1)) % 340) - 10; ps(x, y, K('#c8f0f8')); ps(x + 1, y, K('#ffffff')); ps(x + 2, y, K('#c8f0f8')); }
  // LA OLA QUE LAVA LAS LOSAS: sube espumando por la arena y entre los bloques, y se retira
  const ciclo = ((t - Q3 + 0.4) / 2.6) % 1, sube = Math.sin(ciclo * Math.PI), ya = Math.round(ORI + 2 + sube * 24);
  for (let x = 0; x < 320; x++) { const yy = ya + Math.round(Math.sin(x * 0.15 + t * 3) * 2); for (let y = ORI; y <= yy; y++) if (bay(x, y) < 0.55 && (y < 143 || y > 160 || ((x + 2) % 46 < 44))) R.pset(x, y, mez(R.pget(x, y), K('#7ad8e0'), 0.45)); ps(x, yy, K('#ffffff')); if ((x + Math.floor(t * 8)) % 3 === 0) ps(x, yy - 1, K('#e8fbff')); }
  for (const [x0, y0, w] of losas) if (sube > 0.6) for (let x = x0 + 1; x < x0 + w; x += 3) ps(x, y0 - 4, K('#ffffff'));
  // la niña que salta de bloque en bloque
  const hu = tramo(t, Q3 + 0.3, Q4 - 0.3), kk = Math.min(3, Math.floor(hu * 4)), fr = hu >= 1 ? 1 : (hu * 4) % 1;
  const [xa, ya0, wa] = losas[1 + kk], [xb, , wb] = losas[Math.min(6, 2 + kk)], nx = Math.round(lerp(xa + wa / 2 - 7, xb + wb / 2 - 7, ease(fr)));
  R.actor(EL.ninaParqueAM, nx, ya0 - 1, t, { dir: 1, salto: hu > 0 && hu < 1 ? Math.round(Math.sin(fr * Math.PI) * 9) : 0, sonrisa: true, brazos: hu > 0 && hu < 1 && fr > 0.2 && fr < 0.8 });
  // un cangrejo que corre de lado por la arena
  { const cx = Math.round(lerp(300, 150, tramo(t, Q3, Q4))), cy = 166 + (Math.floor(t * 8) % 2); R.rect(cx, cy, cx + 5, cy + 2, K('#d84a2a')); ps(cx + 1, cy - 1, K('#1a1a1a')); ps(cx + 4, cy - 1, K('#1a1a1a')); for (let l = 0; l < 3; l++) { ps(cx - 1, cy + 1 + (l % 2), K('#a83a1a')); ps(cx + 6, cy + 1 + (l % 2), K('#a83a1a')); } }
  R.actor(EL.turistaLF, 196, 177, t, { dir: -1, sonrisa: true, dedo: t > beaches - 0.2 && t < beaches + 1.4 });
};

// ── 14 · el estudio (J1): en la pizarra, el mar se lleva la arena de debajo y los bloques se asientan ──
const q4 = (t) => {
  const tiza = K('#eef4ee'), tizaS = K('#b8c8b8'), tizaA = K('#a8d8f0'), tizaO = K('#f0d890');
  T.estudio(R, t, { pizarra: (R2, t2, rr) => { const [x0, y0, x1, y1] = rr; const lim = (x) => Math.round(x);
    // el mar arriba, con olas que corren
    for (let x = x0 + 3; x < x1 - 3; x++) { const y = y0 + 12 + Math.round(Math.sin(x * 0.35 + t2 * 3)); if ((x + Math.floor(t2 * 6)) % 4 !== 0) R2.pset(x, y, tizaA); }
    // el lecho de roca abajo, rayado
    for (let x = x0 + 3; x < x1 - 3; x++) { R2.pset(x, y1 - 6, tiza); if (x % 4 === 0) R2.linea(x, y1 - 5, x - 3, y1 - 3, tizaS); }
    // la arena de debajo: puntitos que el agua se lleva a partir de «washed»
    const lleva = tramo(t2, washed - 0.2, settled - 0.3);
    for (let k = 0; k < 90; k++) { const x = x0 + 6 + Math.round(hh(k, 1, 101) * (x1 - x0 - 12)), y = y1 - 16 + Math.round(hh(k, 2, 101) * 9); const sale = hh(k, 3, 101) < lleva * 1.05; if (!sale) R2.pset(x, y, tizaO); else { const dx = lim(x + (t2 - washed) * 18 * (k % 2 ? 1 : -1)); if (dx > x0 + 3 && dx < x1 - 3 && t2 < settled + 0.5) R2.pset(dx, y - 1, tizaS); } }
    // las flechas curvas del agua que entra por debajo
    if (lleva > 0 && lleva < 1) for (const s of [-1, 1]) { const cx = s < 0 ? x0 + 10 : x1 - 10, ph = (t2 * 2) % 1; for (let k = 0; k < 8; k++) { const ang = k / 8 * Math.PI * (0.6 + ph * 0.4); R2.pset(lim(cx + s * -Math.sin(ang) * 8 * -1), lim(y1 - 12 + Math.cos(ang) * 4), tizaA); } }
    // LOS BLOQUES: cuatro, en fila; bajan y se asientan en «settled» (un saltito)
    const baja = ease(tramo(t2, settled - 0.4, settled + 0.2)), rebote = t2 > settled + 0.2 && t2 < settled + 0.5 ? -1 : 0;
    for (let k = 0; k < 4; k++) { const bw = 16, bx = x0 + 8 + k * 19, by = lim(y1 - 22 + baja * (6 + (k % 2)) + rebote);
      R2.linea(bx, by, bx + bw, by, tiza); R2.linea(bx, by + 6, bx + bw, by + 6, tiza); R2.linea(bx, by, bx, by + 6, tiza); R2.linea(bx + bw, by, bx + bw, by + 6, tiza); R2.linea(bx + 3, by + 3, bx + 7, by + 3, tizaS); }
  } });
  // ATOM delante de la pizarra explica, señala la arena y luego los bloques asentados
  const pose = t < washed - 0.3 ? 'quieto' : t < settled + 0.4 ? 'senala' : 'brazos';
  AT.atom(R, 220, 162, t, { s: 2, dir: -1, pose, cara: t > settled ? 'sonrisa' : 'normal', habla: t > Q4 + 0.2 && t < settled - 0.3 ? 0.6 : 0 });
  T.estudioDelante(R, t, {});
};

// ── 15 · INSERTO a vista de pájaro: la «carretera» bajo el agua; el mar se retira y queda la playa antigua ──
// la hilera en J, como la de verdad: bloques casi rectangulares a lo largo de una curva
const HILERA = []; { let x = 30, y = 156, ang = -0.4; for (let k = 0; k < 19; k++) { const w = 15 + Math.round(hh(k, 1, 111) * 4), hgt = 11 + Math.round(hh(k, 2, 111) * 3); HILERA.push([x, y, w, hgt, ang + (hh(k, 3, 111) - 0.5) * 0.14]); x += Math.cos(ang) * (w + 2); y += Math.sin(ang) * (w + 2); if (k > 12) ang -= 0.2; } }
const bloqueArriba = (x, y, w, hgt, ang, top, side, line, luz) => { const ca = Math.cos(ang), sa = Math.sin(ang), P = (u, v) => [Math.round(x + u * ca - v * sa), Math.round(y + u * sa + v * ca)];
  R.poligono([P(2, 2), P(w + 2, 2), P(w + 2, hgt + 2), P(2, hgt + 2)], side); R.poligono([P(0, 0), P(w, 0), P(w, hgt), P(0, hgt)], top);
  const a1 = P(0, 0), a2 = P(w, 0), a3 = P(w, hgt), a4 = P(0, hgt); R.linea(...a1, ...a2, luz); R.linea(...a2, ...a3, line); R.linea(...a3, ...a4, line); R.linea(...a4, ...a1, luz); };
// la profundidad: más honda arriba a la derecha
const prof = (x, y) => Math.max(0, Math.min(1, (x * 0.55 + (180 - y) * 0.9 - 60) / 260));
const q5 = (t) => {
  const seco = ease(tramo(t, ancient - 0.7, ancient + 1.0)), lim = seco * 460 - 60;
  fijo('aerea', () => {
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const sv = Math.sin(x * 0.11 + y * 0.23 + Math.sin(y * 0.06 + x * 0.02) * 2.2 + hh(x >> 3, y >> 3, 115) * 1.2), v = hh(x >> 1, y >> 1, 112); R.pset(x, y, sv > 0.7 ? K('#eee2bc') : v < 0.1 ? K('#c4b086') : sv < -0.6 ? K('#d0be92') : K('#dccca0')); }
    // praderas de hierba marina, cabezas de coral y piedras
    for (let k = 0; k < 9; k++) { const cx = Math.round(hh(k, 1, 116) * 320), cy = Math.round(hh(k, 2, 116) * 180), rx = 10 + Math.round(hh(k, 3, 116) * 16);
      for (let y = -rx; y <= rx; y++) for (let x = -rx; x <= rx; x++) if (x * x + y * y * 1.6 < rx * rx * (0.7 + hh(cx + x >> 2, cy + y >> 2, 117) * 0.5) && bay(cx + x, cy + y) < 0.6) R.pset(cx + x, cy + y, hh(cx + x, cy + y, 118) < 0.3 ? K('#5a7a3a') : K('#7a9a4a')); }
    for (let k = 0; k < 16; k++) { const x = Math.round(hh(k, 4, 113) * 320), y = Math.round(hh(k, 5, 113) * 180), r = 2 + (k % 3); R.disco(x + 1, y + 1, r, K('#a08a62')); R.disco(x, y, r, k % 2 ? K('#9a6a5a') : K('#8a7a9a')); ps(x - 1, y - 1, K('#d8b8a8')); ps(x + 1, y, K('#6a4a4a')); }
    // las palmas de un cayo abajo a la izquierda, vistas desde arriba
    for (const [px, py] of [[16, 168], [40, 176], [6, 150]]) { for (let k = 0; k < 7; k++) { const a2 = k / 7 * TAU + px; R.linea(px, py, Math.round(px + Math.cos(a2) * 9), Math.round(py + Math.sin(a2) * 7), K('#2a6a2a')); R.linea(px + 1, py, Math.round(px + 1 + Math.cos(a2) * 7), Math.round(py + Math.sin(a2) * 5), K('#4a8a3a')); } R.disco(px, py, 1, K('#6a4a2a')); }
    for (const [x, y, w, hgt, ang] of HILERA) bloqueArriba(x, y, w, hgt, ang, K('#b4a684'), K('#4a4234'), K('#2e2a22'), K('#e0d4b2'));
    for (const [x, y, w, hgt, ang] of HILERA) for (let q = 0; q < 7; q++) { const u = hh(x, q, 114) * (w - 2) + 1, v = hh(q, y, 114) * (hgt - 2) + 1; ps(x + u * Math.cos(ang) - v * Math.sin(ang), y + u * Math.sin(ang) + v * Math.cos(ang), q % 2 ? K('#8a7e64') : K('#6a8a4a')); }
  });
  // EL AGUA por encima (se retira hacia arriba a la derecha en «ancient beach»): turquesa que se ahonda, cáusticas
  // en red que se mueven y destellos de olas
  const B = R.buf;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const fondo = x * 0.4 + (180 - y) * 0.6; if (fondo < lim) continue; const pr = prof(x, y), borde = Math.min(1, (fondo - lim) / 30), p = y * 320 + x;
    const net = Math.abs(Math.sin(x * 0.21 + t * 1.3 + Math.sin(y * 0.17)) + Math.sin(y * 0.24 - t * 1.1 + Math.sin(x * 0.13))) < 0.09;
    const agua = pr > 0.66 ? K('#1e7aa8') : pr > 0.33 ? (bay(x, y) < (pr - 0.33) * 3 ? K('#1e7aa8') : K('#2aa4bc')) : (bay(x, y) < pr * 3 ? K('#2aa4bc') : K('#48ccc8'));
    B[p] = mez(B[p], agua, (0.22 + pr * 0.42) * borde); if (net && pr < 0.75) B[p] = mez(B[p], K('#e8fcff'), 0.28 * borde); }
  for (let k = 0; k < 40; k++) { const x = Math.round((hh(k, 1, 119) * 340 + t * 5) % 340) - 10, y = Math.round(hh(k, 2, 119) * 180); if (x * 0.4 + (180 - y) * 0.6 > lim + 20 && Math.sin(t * 4 + k) > 0) { ps(x, y, K('#ffffff')); ps(x + 1, y, K('#c8f4f8')); } }
  // la orilla de la playa antigua: la espuma que avanza y retrocede, y la arena mojada detrás
  if (seco > 0) for (let y = 0; y < 180; y++) { const xx = Math.round((lim - (180 - y) * 0.6) / 0.4) + Math.round(Math.sin(y * 0.3 + t * 3) * 2); for (let k = -10; k < 0; k++) if (bay(xx + k, y) < 0.5 + k / 20) R.pset(xx + k, y, mez(R.pget(xx + k, y), K('#8a7a58'), 0.3)); for (let k = 0; k < 4; k++) ps(xx + k, y, k === 1 || k === 2 ? K('#ffffff') : K('#d8f4f8')); }
  // las juntas que brillan como las de un suelo de baldosas
  const bri = tramo(t, tiled - 0.5, tiled + 0.8);
  if (bri > 0) HILERA.forEach(([x, y, w, hgt, ang], k) => { if (Math.abs(k / HILERA.length - bri) < 0.14) { const ca = Math.cos(ang), sa = Math.sin(ang); for (let v = -1; v <= hgt + 1; v++) { ps(x + (w + 1) * ca - v * sa, y + (w + 1) * sa + v * ca, K('#fff6c0')); ps(x - 1 * ca - v * sa, y - 1 * sa + v * ca, K('#fff6c0')); } } });
  // la barca de los buzos (vista desde arriba) pasa sobre la hilera con su estela; dos buzos y sus burbujas
  const ba = 1 - seco;
  if (ba > 0.3) { const bx = Math.round(lerp(330, 120, tramo(t, Q5, ancient))), by = 46;
    for (let i = 0; i < 30; i++) if ((i + Math.floor(t * 6)) % 3) { ps(bx + 34 + i, by + 5 + Math.round(i / 6), K('#f4fbff')); ps(bx + 34 + i, by + 9 - Math.round(i / 6), K('#f4fbff')); }
    R.poligono([[bx - 1, by + 7], [bx + 8, by - 1], [bx + 35, by - 1], [bx + 35, by + 15], [bx + 8, by + 15]], K('#2a2a32')); R.poligono([[bx, by + 7], [bx + 8, by], [bx + 34, by], [bx + 34, by + 14], [bx + 8, by + 14]], K('#f4f0e4'));
    R.rect(bx + 9, by + 2, bx + 32, by + 12, K('#c8a878')); for (let x = bx + 11; x < bx + 31; x += 3) R.linea(x, by + 2, x, by + 12, K('#a8885a')); R.rect(bx + 14, by + 3, bx + 24, by + 11, K('#3a6ab0')); for (let x = bx + 14; x < bx + 24; x += 4) R.rect(x, by + 3, x + 1, by + 11, K('#f4f0e4'));
    R.rect(bx + 26, by + 4, bx + 29, by + 10, K('#e8b830')); R.rect(bx + 35, by + 5, bx + 38, by + 9, K('#3a3a3a'));
    for (const [dx, dy] of [[-30, 60], [-10, 82]]) { const hx = Math.round(bx + dx + 60 + Math.sin(t * 1.5 + dx) * 3), hy = by + dy; R.rect(hx - 2, hy + 2, hx + 2, hy + 10, K('#1a1a22')); R.linea(hx - 2, hy + 3, hx - 6, hy - 1 + Math.round(Math.sin(t * 4 + dx)), K('#1a1a22')); R.linea(hx + 2, hy + 3, hx + 6, hy - 1 - Math.round(Math.sin(t * 4 + dx)), K('#1a1a22'));
      const pat = Math.sin(t * 6 + dx) > 0 ? 1 : -1; R.rect(hx - 2, hy + 11, hx - 1, hy + 14 + pat, K('#e8c020')); R.rect(hx + 1, hy + 11, hx + 2, hy + 14 - pat, K('#e8c020')); R.rect(hx - 1, hy + 4, hx + 1, hy + 7, K('#e8b830'));
      R.disco(hx, hy, 3, K('#1a1a22')); R.disco(hx, hy, 2, K('#3a2418')); ps(hx - 1, hy - 2, K('#a8d4ec')); ps(hx + 1, hy - 2, K('#a8d4ec')); for (let k = 0; k < 3; k++) { const q = (t * 1.2 + k * 0.33) % 1, r = Math.round(1 + q * 5); for (let a2 = 0; a2 < TAU; a2 += 0.6) ps(hx + 2 + Math.cos(a2) * r, hy - 3 + Math.sin(a2) * r, K('#e8fbff')); } } }
  // en la playa antigua: las huellas de un ave que corre por la orilla
  if (seco > 0.6) { const f = tramo(t, ancient + 0.6, Q5 + 6.8); for (let k = 0; k < Math.round(f * 14); k++) { const x = 70 + k * 7, y = 118 - k * 4 + (k % 2) * 3; ps(x, y, K('#8a7a58')); ps(x - 1, y + 1, K('#8a7a58')); ps(x + 1, y + 1, K('#8a7a58')); }
    const k2 = Math.round(f * 14), x = 70 + k2 * 7, y = 112 - k2 * 4; R.disco(x, y, 2, K('#f4f4f0')); ps(x + 2, y - 1, K('#e8a030')); ps(x - 1, y - 1, K('#5a6470')); }
};

const año = (t) => t < expect - 0.2 ? 1940 : t < P6 ? Math.round(lerp(1940, 1968, ease(tramo(t, expect - 0.2, P6 - 0.3)))) : t < Q1 ? 1968 : 2026;
const efectos = [[kentucky, 'toc'], [P2 + 0.6, 'pasos'], [profeta - 0.4, 'golpecito'], [P3 + 0.4, 'lapiz'], [atl, 'brillo'], [bimi, 'pop'], [rise, 'ola'], [expect, 'papel'],
  [cae, 'chof'], [P7 + 0.5, 'burbujas'], [blocks, 'brillo'], [road, 'chof'], [come, 'palmada'], [P9 + 0.3, 'chof'], [atl2, 'brillo'],
  [notice, 'ring'], [notice + 0.5, 'papel'], [studied, 'papel'], [cracks, 'toc'], [beaches, 'ola'], [settled, 'golpecito'], [ancient, 'whoosh'], [tiled, 'brillo']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [Q1, q1], [Q2, q2], [Q3, q3], [Q4, q4], [Q5, q5]], { cartela: '1968', efectos, año });
''')
