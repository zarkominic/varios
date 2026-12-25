import re

E = {}

# Las palabras que mandan, en segundos desde el principio de la escena (atomo/build/largo/ep55/linea.json): se escriben
# en el código como en('marca', fracción) de su frase.
FRASES = [('virrey', 0.5, 17.881), ('cerco', 18.281, 36.831), ('viento', 37.231, 52.294)]
PAL = dict(
    ENOUGH=1.98, Y1808=3.20, P2=4.32, RED=4.52, WIPED=5.30, SQUADRON=7.00, P3=8.20, VICEROY=8.94, CANTON=9.86,
    ELSE=10.88, SEALING=12.06, COAST=12.66, P4=13.50, RICE=14.20, SUPPLIES=14.98, PIRATES=16.58, LAND=17.32,
    P5=18.28, Y1809=18.90, HELP=20.82, ABROAD=21.32, P6=22.32, NAVY=22.76, JOINED=23.56, PORTUG=24.02, MACAU=25.22,
    P7=26.26, ZHANG=26.60, BAY=28.10, LANTOU=28.68, HONG=30.74, P8=31.94, FIRED=32.60, ENTRANCE=33.20, SURE=34.14,
    P9=35.56, WAYOUT=36.08, BUT=37.23, NIGHT=37.63, WIND=38.09, CHANGED=38.35, P10=39.29, WHOLE=39.69,
    SLIPPED=40.91, BAYW=42.15, GUNS=43.05, ENEMIES=43.83, P11=44.83, ESCAPED=45.61, EUROPEANS=47.39, SAME=48.27,
    LOOKED=49.65, NOONE=50.45, BEAT=51.67, FIN=52.30)


def en_(s):
    k, a, b = FRASES[0]
    for kk, aa, bb in FRASES:
        if s >= aa - 0.45:
            k, a, b = kk, aa, bb
    return "en('%s', %.4f)" % (k, (s - a) / (b - a))


CONST = 'const ' + ', '.join('%s = %s' % (n, en_(s)) for n, s in PAL.items()) + ';\n'

CUERPO = CONST + r'''
const rd = Math.round, cl = (u) => Math.max(0, Math.min(1, u)), ease = (u) => { u = cl(u); return u * u * (3 - 2 * u); };
const K = hex('#1a1424');
const mez = (a, b, f) => (0xff000000 | (rd(((a >> 16) & 255) * (1 - f) + ((b >> 16) & 255) * f) << 16) | (rd(((a >> 8) & 255) * (1 - f) + ((b >> 8) & 255) * f) << 8) | rd((a & 255) * (1 - f) + (b & 255) * f)) >>> 0;
const sombra = (cx, y, rx, a = 0.45) => { cx = rd(cx); y = rd(y); for (let x = -rx; x <= rx; x++) { const f = 1 - (x / (rx + 1)) ** 2; R.pset(cx + x, y, mez(R.pget(cx + x, y), K, a * f)); if (Math.abs(x) < rx * 0.7) R.pset(cx + x, y + 1, mez(R.pget(cx + x, y + 1), K, a * 0.4 * f)); } };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], dith = (x, y) => (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const rampa = (cols, u, x, y) => { const n = cols.length - 1, v = Math.max(0, Math.min(n - 1e-6, u * n)), i = Math.floor(v); return v - i > dith(x, y) ? cols[i + 1] : cols[i]; };
const BUF = {};
const horno = (k, f) => { if (!BUF[k]) { const b = R.nuevo(), prev = R.usar(b); f(); R.usar(prev); BUF[k] = b; } return BUF[k]; };
const CS = T.CS, AT = T.AT;
// un chibi de pie, con su sombra pegada
const chibi = (def, x, s, t, o = {}) => { sombra(x + 7, s, 6); return R.actor(def, rd(x), rd(s), t, o); };
const hh = (x, y, k = 0) => { const n = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return n - Math.floor(n); };

// la bandera amarilla dentada de la armada Qing en su asta, que ondea (mx, my: la mano que la lleva; h: alto del asta)
const banderaQing = (mx, my, t, h = 26, dir = -1, k = 0) => {
  const x = rd(mx), y0 = rd(my) + 5, y1 = rd(my) - h;
  R.linea(x, y0, x, y1, hex('#4a2e18')); R.linea(x + 1, y0, x + 1, y1, hex('#7a5430')); R.pset(x, y1 - 1, hex('#e8c040')); R.pset(x + 1, y1 - 1, hex('#e8c040'));
  const L = 13;
  for (let i = 0; i <= L; i++) { const u = i / L, ond = Math.sin(t * 7 + k - i * 0.6) * 1.4 * u, ancho = rd(7 * (1 - u) + 1);
    const xx = x - dir * (i + 1) * -1 * -1 * (dir < 0 ? 1 : 1);
    const px = x + (dir < 0 ? -(i + 1) : i + 2);
    for (let j = 0; j < ancho; j++) R.pset(px, rd(y1 + 1 + j + ond), j === 0 ? hex('#fff0a0') : j === ancho - 1 ? hex('#c88a20') : hex('#f0c838'));
    if (i % 3 === 1) R.pset(px, rd(y1 + 1 + ancho + ond), hex('#c8302a')); }
};
// un saco de arroz (cerrado o vacío y lacio) con la mano en (x, y)
const saco = (x, y, vacio = false) => { x = rd(x); y = rd(y);
  if (vacio) { R.poligono([[x - 2, y], [x + 2, y], [x + 3, y + 10], [x - 3, y + 11]], hex('#a89062')); R.linea(x - 3, y + 11, x + 3, y + 10, hex('#7a6440')); R.linea(x, y + 2, x - 1, y + 9, hex('#c8b484')); R.linea(x - 2, y, x + 2, y, hex('#5a4428')); return; }
  R.disco(x, y + 5, 5, hex('#6a5434')); R.disco(x, y + 5, 4, hex('#c8a870')); R.disco(x - 1, y + 4, 2, hex('#e0c898')); R.linea(x - 2, y - 1, x + 2, y - 1, hex('#5a4428')); R.pset(x + 2, y + 7, hex('#9a7c4c')); R.pset(x - 3, y + 6, hex('#9a7c4c')); };

// ── el mar de los insertos: cielo tramado con nubes, el horizonte y el mar en filas, en un búfer por luz ───────────
const HZ = 96;
const PALM = {
  tarde: { S: ['#7a6a9a', '#b07a8a', '#d89a80', '#eab884', '#f4d098'], M: ['#c8a07a', '#8a7a72', '#5a6a72', '#3e5462', '#2e4454'], mo: ['#7a6a7a', '#6a5a6a', '#9a8288'], cl: '#f8d8a8', os: '#2a3a48', nb: ['#a07a8a', '#e8b8a0', '#fce0c0'] },
  dia: { S: ['#3e82c8', '#5a9ad6', '#7ab2e2', '#a2cceb', '#cce2ee'], M: ['#9ad0d8', '#5aaec2', '#3a8eaa', '#246e8e', '#1a5676'], mo: ['#6a8aa6', '#58788e', '#8aa8bc'], cl: '#c8eef2', os: '#1a5070', nb: ['#a8c4dc', '#e4eef4', '#ffffff'] },
  alba: { S: ['#4a5a9a', '#8a6aa0', '#d88a9a', '#f4b090', '#fcdca0'], M: ['#f0c89a', '#c89a92', '#7a7a94', '#4a5a7a', '#2e3e5e'], mo: ['#5a4a6a', '#4a3e5e', '#7a5e7a'], cl: '#fce0b8', os: '#26304a', nb: ['#9a6a8a', '#f0a8a0', '#ffe0c0'] },
};
const fondoMar = (luz, deco) => horno('mar' + luz, () => {
  const P = PALM[luz], S = P.S.map(hex), M = P.M.map(hex), MO = P.mo.map(hex);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y < HZ ? rampa(S, y / HZ, x, y) : rampa(M, (y - HZ) / (180 - HZ), x, y));
  const monte = (x0, x1, h, k) => { for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0), m = rd(h * Math.sin(u * Math.PI) ** 0.8 + Math.sin(x * 0.31 + k) * 1.4 + Math.sin(x * 0.11 + k) * 2);
    for (let y = HZ - m; y < HZ; y++) R.pset(x, y, y < HZ - m + 2 ? MO[2] : (x + y + k) % 5 === 0 ? MO[1] : MO[0]); } };
  if (deco) deco(monte, MO);
  for (let x = 0; x < 320; x++) for (let y = HZ - 3; y < HZ; y++) if (dith(x, y) < 0.35) R.pset(x, y, mez(R.pget(x, y), hex(P.cl), 0.5));
  R.linea(0, HZ, 319, HZ, hex(P.cl));
});
const NUBES = [[0, 30, 50, 1.4, 4], [130, 50, 36, 1.4, 3], [236, 40, 40, 1.4, 4], [60, 64, 26, 3.2, 3], [200, 60, 30, 3.2, 3], [300, 74, 22, 6, 2], [120, 78, 18, 6, 2]];
const nubes = (t, luz, v = 1) => { const C3 = PALM[luz].nb.map(hex);
  for (const [x0, y, w, vv, n] of NUBES) { const x = ((x0 + t * vv * v) % 400 + 400) % 400 - 40;
    if (x > 250 && y < 50) continue; if (x > -40 && x < 200 && y < 40) continue;
    for (let c = 0; c < 3; c++) for (let i = 0; i < n; i++) { const cx = x + (i / (n - 1 || 1) - 0.5) * w, rr = w / n * (1 - Math.abs(i / (n - 1 || 1) - 0.5) * 0.6) + 2;
      R.disco(rd(cx + (c === 0 ? 1 : 0)), rd(y + (c === 0 ? 2 : c === 2 ? -1 : 0) - rr * 0.3), rd(c === 2 ? rr * 0.6 : rr), C3[c]); }
    for (let i = -w / 2 - 2; i <= w / 2 + 2; i++) R.pset(rd(x + i), y + 1, C3[0]); } };
const gaviotas = (t, n = 3, col = '#f4f4f0') => { for (let k = 0; k < n; k++) { const x = rd(((40 + k * 97 + t * (9 + k * 3)) % 360) - 20), y = rd(30 + k * 9 + Math.sin(t * 0.7 + k) * 4), b = Math.sin(t * 7 + k * 2) > 0 ? 1 : 0;
  if (x > 268 && y < 50) continue; if (x > 16 && x < 176 && y < 22) continue; for (const s of [-1, 1]) { R.pset(x + s, y - b, K); R.pset(x + 2 * s, y - 1, K); R.pset(x + 3 * s, y - 1 + b, K); } R.pset(x, y, hex(col)); } };
const olas = (t, v, luz) => { const CL = hex(PALM[luz].cl), OS = hex(PALM[luz].os);
  for (let y = HZ + 3, r = 0; y < 180; r++) { const p = (y - HZ) / 84, esp = rd(9 + p * 26), lar = rd(1 + p * 7), off = t * v * (0.25 + p) + r * 37;
    for (let x = -esp + ((off % esp) + esp) % esp; x < 320; x += esp) { const xx = rd(x + Math.sin(r * 1.7) * 4); R.linea(xx, y, xx + lar, y, CL); if (p > 0.3) R.linea(xx + 1, y + 1, xx + lar + 1, y + 1, OS); }
    y += Math.max(2, rd(2 + p * 6)); } };
const brillos = (t, cx, col = '#ffffff') => { for (let k = 0; k < 26; k++) { const y = HZ + 2 + ((k * 13) % 70), x = rd(cx + Math.sin(k * 2.3 + t * 0.8) * (4 + (y - HZ) * 0.45)); if (Math.sin(t * 5 + k * 1.9) > 0.3) { R.pset(x, y, hex(col)); R.pset(x + 1, y, hex(col)); } } };
// el humo de la pólvora: bandas tramadas que se arrastran (densidad 0–1)
const humo = (t, y0, y1, d, v, col = '#cfc4bc') => { const c = hex(col);
  for (let y = y0; y <= y1; y++) for (let x = 0; x < 320; x++) { const n = d * (0.55 + 0.45 * Math.sin((x + t * v) * 0.035 + y * 0.21) * Math.sin((x - t * v * 0.6) * 0.013 + y * 0.07)) * Math.sin(Math.PI * (y - y0) / (y1 - y0 + 1));
    if (n > dith(x, y)) R.pset(x, y, mez(R.pget(x, y), c, 0.6)); } };

// ── 1 · Cantón al atardecer: por la puerta de la ciudad sale la tropa; en el muelle, la escuadra que marcha a la costa ─
const p1 = (t) => {
  const o = { encuadre: 'puerto', camara: 'general', hora: 'atardecer' };
  T.canton(R, t, o);
  // la escuadra sale del almacén de la derecha, uno tras otro, y marcha hacia la izquierda; el oficial alza el puño en «enough»
  const S = 154, fin = [150, 182, 214];
  for (let k = 2; k >= 0; k--) {
    if (t < k * 0.55) continue;
    const u = ease(tramo(t, k * 0.55, Y1808 - 0.2 + k * 0.25)), x = lerp(282, fin[k], u), anda = u > 0 && u < 1;
    if (k === 0) { chibi(CS.soldadoQingCS, x, S, t, { dir: -1, anda, dedo: t > ENOUGH - 0.1 && t < ENOUGH + 1.4, enfado: t > ENOUGH - 0.1, habla: t > ENOUGH - 0.1 && t < ENOUGH + 0.6 && Math.sin(t * 10) > 0 }); continue; }
    const r = chibi(CS.soldadoQingCS, x, S, t, { dir: -1, anda, sostiene: [rd(x + 2), S - 16] });
    banderaQing(r.mano ? r.mano[0] : x + 2, r.mano ? r.mano[1] : S - 16, t, 24, -1, k);
  }
  // el estibador con su saco se aparta en «enough» (de cara a la tropa), y un mercader se mete en su puesto
  const apart = ease(tramo(t, ENOUGH - 0.2, ENOUGH + 0.8));
  { const x = lerp(96, 58, apart), r = chibi(CS.campesinoCS, x, S, t, { dir: apart > 0 && apart < 1 ? -1 : 1, anda: apart > 0 && apart < 1, sostiene: [rd(x + (apart > 0 && apart < 1 ? 0 : 12)), S - 22], sorpresa: t > ENOUGH && t < Y1808 + 0.4 });
    saco(r.mano ? r.mano[0] : x + 12, (r.mano ? r.mano[1] : S - 22) - 9); }
  { const x = lerp(36, 24, ease(tramo(t, Y1808, Y1808 + 0.7))); chibi(CS.mercaderCantonCS, x, S, t, { dir: 1, sorpresa: t > Y1808 - 0.2, anda: t > Y1808 && t < Y1808 + 0.7 }); }
  T.cantonDelante(R, t, o);
};

// ── 2 · INSERTO a la tarde, de lejos: entre el humo, la escuadra imperial arría sus banderas y asoman velas rojas ─────
const p2 = (t) => {
  R.copiar(fondoMar('tarde', (monte) => { monte(-20, 90, 18, 2); monte(60, 150, 10, 5); monte(220, 330, 14, 8); }));
  R.halo(250, 74, 16, [hex('#fce8b8'), hex('#f4c890')]); R.disco(250, 74, 7, hex('#fff2d0'));
  nubes(t, 'tarde', 0.6); gaviotas(t, 2, '#f8e0c8');
  brillos(t, 250, '#fff0c8');
  humo(t, 72, 118, 0.95, 6, '#9a8a88');
  // las velas rojas que asoman entre el humo, a la izquierda (lejos)
  const vr = ease(tramo(t, WIPED + 0.6, SQUADRON + 0.6));
  T.c_junco(R, rd(lerp(-30, 26, vr)), 108, t, { escala: 0.28, dir: 1, luz: 'tarde', lejos: 0.45, k: 2 });
  T.c_junco(R, rd(lerp(-70, -6, vr)), 113, t, { escala: 0.34, dir: 1, luz: 'tarde', lejos: 0.35, k: 5 });
  // las tres naves imperiales: arrían la bandera y pliegan las velas, una tras otra, desde «wiped out»
  const N = [[236, 112, 0.36, 0.0], [154, 128, 0.46, 0.45], [74, 150, 0.6, 0.9]];
  // el humo que sale de cada nave (ya sin fuego): bocanadas grises que suben y se van con el viento a la izquierda
  for (const [x, a, s, d] of N) for (let q = 0; q < 9; q++) { const f = ((t * 0.35 + q / 9 + d) % 1), px = x + 6 * s - f * 60 * s - Math.sin(f * 5 + q) * 4, py = a - 40 * s - f * 70 * s, rr = rd((3 + f * 9) * s * 1.6);
    const C = [hex('#5a4e50'), hex('#7a6c6c'), hex('#a89a96')];
    for (let j = -rr; j <= rr; j++) for (let i = -rr; i <= rr; i++) { const g = 1 - Math.hypot(i, j) / (rr + 0.5); if (g > 0 && g * (1.2 - f) > dith(rd(px) + i, rd(py) + j)) R.pset(rd(px) + i, rd(py) + j, C[j < -rr / 3 ? 2 : j > rr / 3 ? 0 : 1]); } }
  for (const [x, a, s, d] of N) { const u = tramo(t, WIPED - 0.1 + d, WIPED + 0.9 + d);
    T.c_barcoImperial(R, x + Math.sin(t * 0.4 + x) * 1.5, a, t, { escala: s, dir: -1, luz: 'tarde', arria: u, pliega: u * 0.85, lejos: s < 0.4 ? 0.25 : 0.05, estela: 0, k: x }); }
  humo(t, 122, 172, 0.7, 9, '#c8bcb2');
  olas(t, 4, 'tarde');
};

// ── 3 · La playa cerrada: el virrey Bai Ling llega y señala; dos soldados clavan la empalizada nueva en «sealing off» ─
const p3 = (t) => {
  const o = { encuadre: 'playa', hora: 'dia' };
  T.costa(R, t, o);
  // la empalizada nueva, estaca a estaca (la última, en «coast»)
  const n = 7, hecho = (k) => tramo(t, P3 + 0.8 + k * ((COAST - P3 - 0.8) / n), P3 + 1.1 + k * ((COAST - P3 - 0.8) / n));
  for (let k = 0; k < n; k++) { const x = 100 + k * 13, u = hecho(k); if (u <= 0) continue; const h = rd(4 + 10 * ease(u)), y = 147;
    sombra(x + 1, y, 3, 0.35); R.linea(x, y, x, y - h, hex('#6a4a2a')); R.linea(x + 1, y, x + 1, y - h, hex('#9a7044')); R.pset(x, y - h - 1, hex('#c8a070')); R.pset(x + 1, y - h - 1, hex('#5a3a1e'));
    if (k > 0 && hecho(k - 1) >= 1 && u >= 1) { R.linea(x - 12, y - 9, x, y - 9, hex('#c8b484')); R.linea(x - 12, y - 4, x, y - 4, hex('#a89064')); } }
  // el soldado del mazo va de estaca en estaca y golpea; el otro trae las estacas al hombro
  const kNow = Math.min(n - 1, Math.max(0, Math.floor((t - P3 - 0.8) / ((COAST - P3 - 0.8) / n))));
  const golpe = (Math.sin((t - P3) * 13) > 0.2);
  { const x = 100 + kNow * 13 - 16; chibi(CS.soldadoQingCS, x, 153, t, { dir: 1, sostiene: [x + 14, golpe ? 133 : 128], enfado: true });
    const mx = x + 14, my = golpe ? 133 : 128; R.linea(mx, my, mx + 4, my - 5, hex('#6a4a2a')); R.rect(mx + 3, my - 8, mx + 7, my - 5, hex('#5a3a1e')); R.linea(mx + 3, my - 8, mx + 7, my - 8, hex('#8a6038')); }
  { const x = lerp(22, 52, ease(tramo(t, P3 + 0.3, ELSE))); const r = chibi(CS.soldadoQingCS, x, 162, t, { dir: 1, sostiene: true, anda: t > P3 + 0.3 && t < ELSE });
    const [mx, my] = r.mano || [x + 12, 146]; for (let q = 0; q < 3; q++) { R.linea(mx - 6 + q, my - 2 - q, mx + 10 + q, my - 7 - q, q === 1 ? hex('#9a7044') : hex('#6a4a2a')); } }
  // el virrey llega por el camino y en «something else» señala la costa
  const llega = ease(tramo(t, P3, VICEROY + 0.6));
  { const x = lerp(250, 196, llega);
    chibi(CS.bailingCS, x, 158, t, { dir: -1, anda: llega > 0 && llega < 1, dedo: t > ELSE - 0.2, habla: t > CANTON && t < ELSE + 0.6 && Math.sin(t * 9) > 0, enfado: t > SEALING }); }
  // un guardia detrás del virrey con el quitasol
  { const x = lerp(272, 222, llega), r = chibi(CS.guardiaCS, x, 162, t, { dir: -1, anda: llega > 0 && llega < 1, sostiene: [rd(x - 2), 140] });
    const [mx, my] = r.mano || [x - 2, 140]; R.linea(mx, my + 2, mx, my - 16, hex('#3a2a1a')); for (let i = -9; i <= 9; i++) { const yy = rd(my - 16 + Math.abs(i) * 0.45); R.pset(mx + i, yy, hex('#c8302a')); R.pset(mx + i, yy - 1, hex(Math.abs(i) < 3 ? '#f0c838' : '#e04a3a')); } }
  T.costaDelante(R, t, o);
};

// ── 4 · La oficina de los pases, gris: un pirata pide arroz; el escribiente abre los brazos: ya no hay; se va con el saco vacío ─
const p4 = (t) => {
  const o = { encuadre: 'aldea', camara: 'cerca', hora: 'gris' };
  T.costa(R, t, o);
  // el escribiente, detrás del mostrador: «no rice» abre los brazos, triste
  R.actor(CS.escribienteCS, 183, 142, t, { dir: -1, brazos: t > RICE - 0.1 && t < PIRATES, triste: t > RICE - 0.1, habla: t > RICE && t < SUPPLIES + 0.5 && Math.sin(t * 9) > 0 });
  // la cesta del arroz, vacía y volcada junto al mostrador, con cuatro granos; un ratón que husmea y se va en «rice»
  { const bx = 102, by = 166; sombra(bx, by + 1, 8, 0.35); R.poligono([[bx - 8, by - 9], [bx + 6, by - 11], [bx + 9, by], [bx - 6, by + 1]], hex('#7a5a30'));
    for (let q = -6; q <= 6; q += 2) R.linea(bx + q, by - 10 + q * 0.1, bx + q + 2, by, hex('#b08a50')); R.linea(bx - 8, by - 9, bx + 6, by - 11, hex('#d0aa68'));
    R.disco(bx - 9, by - 4, 3, hex('#3a2a18')); for (const [gx, gy] of [[-14, 1], [-17, 0], [-12, 2], [12, 1]]) R.pset(bx + gx, by + gy, hex('#f4ecd8'));
    const rx = rd(bx - 16 - Math.max(0, t - RICE) * 40); if (rx > -6) { const ry = by + 1; R.linea(rx, ry, rx + 3, ry, hex('#6a6070')); R.pset(rx + 1, ry - 1, hex('#8a8090')); R.pset(rx - 1, ry - 1, hex('#e8a0a8')); R.linea(rx + 4, ry, rx + 7, ry + (Math.sin(t * 9) > 0 ? 1 : 0), hex('#b07a80')); } }
  // el pirata llega con el saco vacío, pide, y en «from land» se da la vuelta y se va
  const llega = ease(tramo(t, P4, P4 + 0.8)), va = tramo(t, PIRATES + 0.2, FIN);
  const x = va > 0 ? lerp(86, 20, va) : lerp(40, 86, llega), anda = (llega > 0 && llega < 1) || va > 0;
  const r = chibi(CS.pirataCS, x, 164, t, { dir: va > 0 ? -1 : 1, anda, habla: t > P4 + 0.8 && t < RICE && Math.sin(t * 9) > 0, sostiene: [rd(x + (va > 0 ? 0 : 14)), 146], triste: t > SUPPLIES, enfado: t > RICE && t < SUPPLIES });
  saco(r.mano ? r.mano[0] : x + 14, r.mano ? r.mano[1] : 146, true);
  T.costaDelante(R, t, o);
};

// ── 5 · INSERTO en Macao: el bergantín portugués suelta las velas en «help» y sale del puerto con la bandera al viento ─
const p5 = (t) => {
  R.copiar(fondoMar('dia', (monte, MO) => {
    monte(-20, 140, 30, 1); monte(110, 190, 14, 3); monte(260, 340, 8, 6);
    // la colina de la Guía con su fortaleza y el faro, las casas de la Praia Grande y la fachada de la iglesia
    R.poligono([[56, HZ - 30], [84, HZ - 30], [86, HZ - 25], [54, HZ - 25]], hex('#c8c0a8')); R.linea(54, HZ - 25, 86, HZ - 25, hex('#8a8270'));
    for (let x = 56; x <= 84; x += 3) R.pset(x, HZ - 31, hex('#c8c0a8'));
    R.rect(66, HZ - 40, 70, HZ - 30, hex('#f4f0e6')); R.rect(65, HZ - 42, 71, HZ - 41, hex('#8a6a5a')); R.pset(68, HZ - 44, hex('#ffe890'));
    R.rect(20, HZ - 26, 34, HZ - 12, hex('#e8dcc0')); R.poligono([[20, HZ - 26], [27, HZ - 33], [34, HZ - 26]], hex('#e8dcc0')); R.rect(26, HZ - 18, 28, HZ - 12, hex('#5a4a3a')); R.pset(27, HZ - 29, hex('#5a4a3a'));
    for (let k = 0; k < 6; k++) { R.pset(21 + k * 2, HZ - 22, hex('#8a7a62')); }
    const COL = ['#f0ece0', '#f2c8c0', '#f4e0a0', '#e8eef0', '#f0d0a8'];
    for (let x = 4, k = 0; x < 200; k++) { const w = 7 + (k % 3) * 2, hgt = 7 + (k % 2) * 3, y = HZ - 2 - rd(Math.max(0, 100 - x) * 0.06);
      R.rect(x, y - hgt, x + w, y, hex(COL[k % 5])); R.rect(x - 1, y - hgt - 1, x + w + 1, y - hgt - 1, hex('#b85a3a'));
      for (let wx = x + 1; wx < x + w; wx += 2) { R.pset(wx, y - hgt + 2, hex('#5a6a7a')); R.pset(wx, y - 3, hex('#7a5a4a')); }
      if (k % 4 === 2) { R.disco(x + w + 2, y - 4, 3, hex('#3a6a3a')); R.pset(x + w + 1, y - 6, hex('#5a8a4a')); }
      x += w + 2; }
  }));
  R.halo(236, 30, 13, [hex('#fff4c8'), hex('#ffe08a')]); R.disco(236, 30, 6, hex('#fff8dc'));
  nubes(t, 'dia', 1); gaviotas(t, 3);
  brillos(t, 236); olas(t, 10, 'dia');
  // el bergantín sale hacia la izquierda; las velas, aferradas hasta «help», caen de las vergas y se hinchan
  const X = rd(lerp(214, 176, ease(tramo(t, P5, FIN)))), A = 150, s = 1.2;
  const suelta = ease(tramo(t, HELP - 0.1, HELP + 0.9));
  let b;
  if (suelta < 1) b = T.c_barcoPortugues(R, X, A, t, { escala: s, dir: -1, luz: 'dia', velas: 'recogidas', estela: 0.6, gente: true });
  if (suelta > 0) { R.recorte([0, 0, 319, rd(lerp(A - 92 * s, A - 10, suelta))]); b = T.c_barcoPortugues(R, X, A, t, { escala: s, dir: -1, luz: 'dia', velas: 'llenas', estela: 0.6, gente: true }); R.recorte(null); }
  // un pescador de Macao en su sampán, delante, que mira y saluda
  const sp = T.c_sampan(R, rd(56 + Math.sin(t * 0.5) * 2), 172, t, { escala: 1, dir: 1, luz: 'dia', rema: false });
  chibi(CS.pescadorCS, sp.popa[0] - 7, sp.popa[1], t, { dir: 1, dedo: t > ABROAD - 0.6 && t < ABROAD + 0.6 });
};

// ── 6 · En la cubierta pirata, mirando a la boca: llegan los juncos imperiales y el bergantín; Zhang Bao hace visera ─
const p6 = (t) => {
  const o = { encuadre: 'bahia', camara: 'cerca', fuego: 0 };
  const r = T.lantau(R, t, o);
  // Zhang Bao llega a la borda y en «Imperial Navy» se hace visera
  const llega = ease(tramo(t, P6, NAVY - 0.1)), x = lerp(60, 98, llega), mira = t > NAVY - 0.15;
  chibi(CS.zhangbaoCS, x, 152, t, { dir: 1, anda: llega > 0 && llega < 1, sostiene: mira ? [rd(x + 11), 131] : undefined, sorpresa: t > PORTUG });
  // el artillero se vuelve y en «Portuguese» señala la boca
  chibi(CS.pirataCS, 206, 152, t, { dir: t > JOINED ? -1 : 1, dedo: t > PORTUG - 0.1, habla: t > PORTUG && t < MACAU + 0.4 && Math.sin(t * 9) > 0, enfado: t > MACAU });
  // el grumete con una bala de cañón en brazos se queda parado
  { const u = ease(tramo(t, P6 + 0.2, PORTUG - 0.1)), xx = lerp(300, 176, u), r2 = chibi(CS.ninoPirataCS, xx, 172, t, { dir: -1, anda: u > 0 && u < 1, sostiene: true, sorpresa: t > PORTUG });
    const [mx, my] = r2.mano || [xx, 156]; R.disco(mx, my + 1, 3, hex('#1a1a22')); R.pset(mx - 1, my, hex('#6a6a7a')); }
  T.lantauDelante(R, t, o);
};

// ── 7 · La carta, rasante: las fichas imperiales caen una a una y cierran Lantau; la roja queda dentro, apretada ────
const p7 = (t) => {
  const cer = tramo(t, ZHANG, LANTOU + 0.5);
  const o = { camara: 'cerca', cerco: cer };
  const r = T.carta(R, t, o);
  // la ficha roja dentro de la bahía de Lantau: tiembla cuando la última imperial cierra
  const [lx, ly] = r.lugares.lantau;
  const tiembla = cer > 0.7 ? Math.sin(t * 30) * 0.8 : 0;
  T.c_ficha(R, rd(lx - 6 + tiembla), ly + 4, t, { color: 'roja', escala: 1.6 * r.escala(ly + 4), dir: 1, salto: t > BAY && t < BAY + 0.35 ? 0.4 : 0 });
  // Atom, a escala de chibi sobre el mar pintado: llega, se lleva las manos arriba en «trapped… bay» y señala Lantau en «Hong Kong»
  const llega = ease(tramo(t, P7, ZHANG + 0.8)), ax = lerp(60, 120, llega);
  AT.atom(R, rd(ax), 150, t, { dir: 1, pose: llega > 0 && llega < 1 ? 'camina' : t > HONG - 0.1 ? 'senala' : t > BAY - 0.2 ? 'brazos' : 'quieto', cara: t > HONG ? 'normal' : t > BAY - 0.2 ? 'sorpresa' : 'normal' });
  if (t > BAY - 0.2 && t < HONG) { const q = tramo(t, BAY - 0.2, BAY + 0.1); R.icono('!', rd(ax) - 2, rd(118 - q * 4), hex('#ffe070'), hex('#1a1020'), 2); }
  T.cartaDelante(R, t, o);
};

// ── 8 · La bahía desde la playa: fogonazos en la boca y columnas de agua entre los juncos; un vecino se tapa los oídos ─
const p8 = (t) => {
  const o = { encuadre: 'bahia', camara: 'general', fuego: 0.8 };
  T.lantau(R, t, o);
  chibi(CS.campesinoCS, 62, 170, t, { dir: 1, brazos: t > FIRED - 0.1, sorpresa: t > FIRED - 0.1 });
  // la pescadora se lleva la cesta lejos del agua y en «Sure» se vuelve a mirar
  const va = ease(tramo(t, P8, SURE - 0.2)), x = lerp(116, 92, va);
  const r = chibi(CS.pescadoraCS, x, 170, t, { dir: t > SURE - 0.2 ? 1 : -1, anda: va > 0 && va < 1, sostiene: true, triste: t > SURE });
  { const [mx, my] = r.mano || [x + 10, 156]; R.poligono([[mx - 5, my - 1], [mx + 5, my - 1], [mx + 4, my + 5], [mx - 4, my + 5]], hex('#8a6a3a'));
    for (let q = -4; q <= 4; q += 2) R.linea(mx + q, my, mx + q * 0.8, my + 4, hex('#c8a060')); R.linea(mx - 5, my - 1, mx + 5, my - 1, hex('#5a4024'));
    R.pset(mx - 2, my - 2, hex('#a8c0c8')); R.pset(mx + 1, my - 2, hex('#c8d8e0')); R.pset(mx, my - 3, hex('#8aa0a8')); }
  chibi(CS.nina2CS, 34, 172, t, { dir: 1, sorpresa: t > ENTRANCE, salto: t > FIRED && t < FIRED + 0.3 ? 2 : 0 });
  T.lantauDelante(R, t, o);
};

// ── 9 · GAG 6 · La popa, de noche: el viento cambia; la veleta da una vuelta entera de golpe con Atom agarrado ────────
const p9 = (t) => {
  const vi = lerp(0.15, 1, ease(tramo(t, BUT + 0.3, CHANGED)));
  const gira = ease(tramo(t, CHANGED - 0.05, CHANGED + 0.7));
  const ang = t < CHANGED - 0.05 ? Math.sin(t * 1.3) * 0.25 : -0.25 + gira * (Math.PI * 2 + Math.PI) ;
  const o = { encuadre: 'noche', camara: 'cerca', viento: vi, fuego: 0.4, salen: 0.3, veleta: ang };
  const r = T.lantau(R, t, o);
  // el timonel en la caña
  const tm = r.timon ?? [64, 138];
  chibi(CS.pirata2CS, tm[0] - 18, 150, t, { dir: 1, sostiene: [tm[0], tm[1]], sorpresa: t > CHANGED });
  // un pirata moja el dedo y lo alza al viento en «wind»
  chibi(CS.pirataCS, 150, 150, t, { dir: 1, dedo: t > NIGHT, sorpresa: t > CHANGED + 0.1, habla: t > WIND && t < CHANGED && Math.sin(t * 9) > 0 });
  // las líneas del giro alrededor del asta mientras da la vuelta
  if (gira > 0.03 && gira < 0.97) { const [bx, by] = r.veleta.tope || [206, 46]; for (let a = 0; a < Math.PI * 2; a += 0.12) { const fase = (a - gira * 12) % (Math.PI * 2); if (Math.sin(fase * 2) < 0.2) continue; R.pset(rd(bx + Math.cos(a) * 34), rd(by + 8 + Math.sin(a) * 9), hex('#e8ecff')); } }
  // Atom, agarrado a la punta de la veleta
  const [px, py] = r.veleta.punta;
  AT.atom(R, rd(px), rd(py + 24), t, { dir: Math.cos(ang) >= 0 ? 1 : -1, pose: 'brazos', cara: t > CHANGED ? 'sorpresa' : 'normal' });
  T.lantauDelante(R, t, o);
};

// ── 10 · La boca, de noche, desde fuera: en «slipped» la fila de juncos sin luces se escurre; el vigía mira al otro lado ─
const p10 = (t) => {
  const o = { encuadre: 'noche', camara: 'general', viento: 0.8, salen: 0.06 + 0.56 * tramo(t, SLIPPED - 0.6, P11), fuego: 0.5 };
  T.lantau(R, t, o);
  const vuelve = t > ENEMIES;
  const r = chibi(CS.soldadoQingCS, 264, 168, t, { dir: vuelve ? -1 : 1, sostiene: vuelve ? undefined : [282, 150], sorpresa: vuelve });
  if (!vuelve) { const [mx, my] = r.mano || [282, 150]; R.halo(mx + 2, my + 3, 7, [hex('#ffd890'), hex('#c8803a')]); R.rect(mx, my, mx + 3, my + 5, hex('#e8a040')); R.linea(mx, my - 1, mx + 3, my - 1, K); }
  if (vuelve) { const q = tramo(t, ENEMIES, ENEMIES + 0.3); R.icono('?', 268, rd(136 - q * 5), hex('#ffe070'), hex('#1a1020'), 2); }
  T.lantauDelante(R, t, o);
};

// ── 11 · INSERTO al alba: el junco de Zhang Bao corre a toda vela; la tripulación lo celebra; Atom se posa en el gallardete ─
const p11 = (t) => {
  const u = (t - P11) / (FIN - P11);
  R.copiar(fondoMar('alba', (monte) => { monte(-20, 70, 10, 3); monte(200, 290, 7, 5); }));
  R.halo(70, 86, 20, [hex('#ffe8b8'), hex('#f8b890')]); R.disco(70, 88, 9, hex('#fff4d8'));
  nubes(t, 'alba', 1.4); gaviotas(t, 3, '#ffe8d0');
  brillos(t, 70, '#fff0c8'); olas(t, 40, 'alba');
  for (let k = 0; k < 3; k++) T.c_junco(R, rd(-30 + k * 46 + (t - P11) * 3), HZ + 3 + k, t, { escala: 0.16 + k * 0.02, dir: 1, luz: 'atardecer', lejos: 0.5, k: k + 4 });
  const X = rd(lerp(196, 162, ease(u))), A = 166;
  const j = T.c_junco(R, X, A, t, { escala: 1.3, dir: 1, luz: 'atardecer', estela: 1, viento: -1, gente: false });
  const sy = (xx) => j.sueloEn ? j.sueloEn(xx) : A - 22;
  const [cx, cy] = j.popaAlta || [X - 62, A - 43];
  chibi(CS.chingCS, cx - 7, cy, t, { dir: 1, dedo: t > ESCAPED && t < EUROPEANS + 0.5, sonrisa: t > EUROPEANS });
  { const x = X + 4; chibi(CS.zhangbaoCS, x - 7, sy(x), t, { dir: -1, brazos: t > ESCAPED - 0.1 && t < SAME, sonrisa: true }); }
  { const x = X + 30; chibi(CS.pirata3CS, x - 7, sy(x), t, { dir: 1, brazos: t > ESCAPED + 0.2 && t < SAME + 0.3, sonrisa: true, salto: t > ESCAPED + 0.2 && t < ESCAPED + 0.6 ? 3 : 0 }); }
  // Atom luciérnaga que persigue el junco y en «beat them» se posa en la punta del gallardete
  const tope = j.tope || [X - 3, A - 129];
  const posa = ease(tramo(t, NOONE, BEAT + 0.1));
  const fx = lerp(300, tope[0] - 6, posa) + (posa < 1 ? Math.sin(t * 3) * 6 : 0), fy = lerp(70, tope[1] - 6, posa) + (posa < 1 ? Math.cos(t * 2.4) * 5 : 0);
  AT.luciernaga(R, rd(fx), rd(fy), t, { dir: -1, cara: t > BEAT ? 'sonrisa' : 'normal' });
};

const efectos = [[0.4, 'pasos'], [ENOUGH, 'palmada'], [Y1808 + 0.4, 'whoosh'],
  [WIPED, 'boom'], [WIPED + 1.4, 'whoosh'],
  [SEALING - 0.4, 'golpecito'], [COAST, 'golpecito'],
  [RICE + 0.1, 'toc'], [LAND, 'pasos'],
  [Y1809, 'campana'], [HELP + 0.1, 'rafaga'],
  [NAVY, 'ola'], [PORTUG, 'golpecito'],
  [ZHANG, 'toc'], [LANTOU + 0.3, 'toc'],
  [FIRED, 'boom'], [ENTRANCE, 'chof'], [SURE + 0.3, 'boom'],
  [NIGHT, 'viento'], [CHANGED, 'whoosh'], [CHANGED + 0.4, 'boing'],
  [SLIPPED, 'ola'], [GUNS, 'boom'], [ENEMIES + 0.1, 'pop'],
  [P11 + 0.2, 'ola'], [ESCAPED + 0.1, 'publico'], [BEAT, 'brillo']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11]],
  { efectos, año: (t) => (t < P3 ? 1808 : 1809) });
'''

COM = '''// CS-LANTAU (frases 18–20), sin cartela; barra del año 1808 y 1809 desde el virrey. Once planos, cortados en la palabra
// inglesa que abre cada uno:
// 1. «By then…» Cantón al atardecer: la tropa sale por la puerta de la ciudad; tres soldados marchan por el muelle con las
//    banderas amarillas y el oficial alza el puño en «enough»; el estibador del saco se aparta;
// 2. «the red flag…» INSERTO de lejos, a la tarde: entre el humo, las tres naves imperiales arrían la bandera y pliegan
//    las velas una tras otra desde «wiped out»; entre el humo asoman velas rojas;
// 3. «so the new viceroy…» la playa cerrada: Bai Ling llega por el camino con su quitasol y en «else» señala; un soldado
//    clava la empalizada nueva estaca a estaca hasta «coast», otro trae las estacas;
// 4. «so that no rice…» la oficina de los pases, gris: un pirata llega con el saco vacío, el escribiente abre los brazos
//    en «no rice» y el pirata se va en «from land»;
// 5. «And in late 1809…» INSERTO en Macao: el bergantín portugués suelta las velas en «help» y sale; el oficial señala en
//    «abroad»; un pescador en su sampán lo mira pasar;
// 6. «The Imperial Navy…» en la cubierta pirata: Zhang Bao se asoma con la mano de visera en «Navy»; el artillero señala
//    la boca en «Portuguese»;
// 7. «trapped…» la carta rasante: las fichas imperiales caen y cierran Lantau; la roja, dentro; Atom alza las manos en
//    «bay» y señala en «Hong Kong»;
// 8. «For days they fired…» la bahía desde la playa: fogonazos, humo y columnas de agua, siempre de lejos; un vecino se
//    tapa los oídos en «fired»; la pescadora se lleva la cesta;
// 9. «there was no way out. But one night…» GAG 6: en la popa de noche, la veleta gira de golpe en «changed» y Atom,
//    agarrado a ella, da la vuelta entera; el pirata alza el dedo al viento;
// 10. «and the whole red flag fleet slipped…» la boca de noche: la fila de siluetas sale en «slipped»; los enemigos disparan
//    al aire; el vigía del farol mira al otro lado y se vuelve tarde en «enemies»;
// 11. «The pirates had escaped…» INSERTO al alba: el junco de Zhang Bao corre a toda vela; la tripulación lo celebra en
//    «escaped»; Atom luciérnaga se posa en el gallardete en «beat them».'''

E['cs-lantau'] = ('Lantau', COM, CUERPO)
