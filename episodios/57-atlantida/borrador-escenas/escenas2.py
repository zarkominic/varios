# Ep57 · grupo 2 del reparto: af-ciudad (cartela 360, frases 5–8, 95,5 s).
# Los instantes se escriben aquí en segundos de escena (de atomo/build/largo/ep57/linea.json, palabras.en) y se pasan
# a en('marca', fracción) con las marcas reales de la voz (atomo/plato/escenas/marcas-ep57.json): el .html lleva en().
import json, os, re

_RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
_M = json.load(open(os.path.join(_RAIZ, 'atomo/plato/escenas/marcas-ep57.json')))['af-ciudad']['marcas']
_FR = [(k, _M[k], _M[k + '_fin']) for k in ('solon', 'anillos', 'reyes', 'fijate')]


def _en(s):
    k, a, b = _FR[0]
    for k2, a2, b2 in _FR:
        if s >= a2 - 0.05:
            k, a, b = k2, a2, b2
    return "en('%s', %.4f)" % (k, (s - a) / (b - a))


# las palabras (segundos de escena) en las que corta cada plano y caen las acciones
S = dict(
    plato=2.04, story=3.06, told=3.74, priests=4.60, solon=5.92, came=7.12, nueve=7.64, earlier=9.08, atlantis=10.34,
    empire=11.36, larger=11.72, libya=12.68, asia=13.42, together=14.02, beyond=14.46, pillars=15.42, hercules=16.02,
    greeks=17.62, strait=18.62, gibraltar=19.14,
    city=20.60, legend=22.22, three=23.18, water=23.78, two=24.66, land=25.04, hill=25.88, bridges=26.60, tunnels=27.36,
    ships=28.18, walls=29.28, bronze=30.16, tin=31.08, last=31.94, orichalcum=32.88, metal=34.16, flashed=35.88,
    red=36.52, fire=37.26, center=38.32, temple=39.16, poseidon=39.66, silver=40.74, gold=41.34, outside=41.58,
    coated=42.74, orich2=43.42, within=44.22,
    ten=45.31, kings=45.49, there=46.11, andthey=46.87, hunted=47.17, bulls=47.43, intemple=48.03, iron=48.59,
    weapons=49.15, only=50.09, clubs=50.41, nooses=51.07, but=52.47, arrogant=53.49, conquer=55.09, athens=55.43,
    gods=56.95, decided=57.25, punish=57.89, zeus=59.53, speak=60.51, story2=61.37, breaks=61.85, off=62.27,
    middle=62.95, sentence=63.43, plato2=64.51, never=64.89, finished=65.23,
    notice=66.58, numbers=67.09, tale=69.05, nine2=69.88, years2=70.61, plato3=71.38, wasnt=72.30, city2=73.08,
    world=73.72, villages=74.72, boats=75.75, canoes=76.36, rafts=76.83, bronze2=78.05, thousands=78.69, away=79.62,
    island=80.73, larger2=81.16, cant=83.12, fit=83.62, atlantic=84.38, without=84.81, trace=86.01, seafloor=87.07,
    but2=88.41, fijate0=66.435, stop=89.41, anyone=89.66, unfinished=91.03, mystery=91.50, exactly=92.62, keep=94.53, going=94.69,
)


def _t(cuerpo):
    return re.sub(r'@(\w+)@', lambda m: _en(S[m.group(1)]), cuerpo)


E = {}
E['af-ciudad'] = ('La ciudad', '''// AF-CIUDAD (frases 5–8), «360» a. C. (cartela). Diecinueve planos:
// 1. Sais: Solón entra en la sala hipóstila; el sacerdote mayor le despliega un rollo y el otro habla y señala; «Solon»: sorpresa;
// 2. la mesa del rollo: la mano del sacerdote recorre el mapa (las columnas, las olas) y da dos toques en la isla en «Atlantis»;
// 3. INSERTO: el mapa grande sobre la mesa de cedro: la isla del Atlántico crece hasta ser más grande que Libia y Asia («put together»);
// 4. el estrecho: dos peñones con sus columnas; un barco griego pasa por delante y el marinero señala las columnas («Greeks»);
// 5. la ciudad desde lo alto (sin ola, sin mirador): se encienden los tres anillos de agua, luego los dos de tierra y la colina;
// 6. a ras del canal: marineros en cubierta señalan el puente y el túnel; destellan el muro de bronce («bronze») y el de estaño («tin»);
// 7. INSERTO: las tres murallas en gradas; la de oricalco se enciende («orichalcum») y destella roja como el fuego («flashed»);
// 8. INSERTO: el templo de Poseidón de plata y oro, con gente que sube la escalinata; brilla la plata y luego el oro;
// 9. el altar y la columna de oricalco: los muros se encienden rojos («within»); entran tres reyes y uno jura ante la columna («there»);
// 10. el recinto: los diez reyes rodean al toro con palos y lazos, sin hierro; el lazo le cae en los cuernos («nooses»); el toro, ileso;
// 11. INSERTO: la flota zarpa hacia Atenas; el rey de la proa, soberbio, señala la costa de Atenas («Athens»);
// 12. INSERTO: la tormenta de los dioses: rayos («punish») y el rayo dorado que se alza en la nube («Zeus»), y todo se queda en vilo;
// 13. INSERTO, GAG 1: la mesa de Platón: moja el cálamo, escribe y se le rompe la punta en «breaks off»; el renglón queda a medias;
// 14. PAUSA, el estudio: Atom traza en la pizarra la línea del tiempo hacia muy atrás, desde el rollo de Platón;
// 15. INSERTO, la pizarra de cerca: Atom dibuja una ciudad y la tacha («world»), una aldea que sí («villages»), una canoa y una balsa;
// 16. INSERTO: una aldea de cazadores a la orilla de un lago: canoa, balsa y el hacha de piedra («bronze»: aún no hay bronce);
// 17. INSERTO: el globo: Atom intenta meter una isla de papel enorme en el Atlántico y no cabe («can't fit»);
// 18. INSERTO: el corte del fondo del Atlántico con su dorsal: el sónar barre y no encuentra nada («trace»);
// 19. la mesa del estudio: la maqueta se hunde un poco más en la pecera (0,25); Atom señala el misterio y saluda («keep going»).''', _t(r'''
// ── utilidades ─────────────────────────────────────────────────────────────────────────────────────────────
const rd = Math.round, cl = (u) => Math.max(0, Math.min(1, u)), K = T.C.k;
const hh = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], bay = (x, y) => (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const mez = (a, b, u) => { const r1 = a & 255, g1 = (a >>> 8) & 255, b1 = (a >>> 16) & 255;
  return (0xff000000 | (rd(b1 + (((b >>> 16) & 255) - b1) * u) << 16) | (rd(g1 + (((b >>> 8) & 255) - g1) * u) << 8) | rd(r1 + ((b & 255) - r1) * u)) >>> 0; };
const aclara = (x, y, c, a) => { x = rd(x); y = rd(y); if (x < 0 || x > 319 || y < 0 || y > 179 || a <= 0) return; R.pset(x, y, mez(R.pget(x, y), c, Math.min(1, a))); };
const sombra = (cx, y, w, a = 0.35) => { for (let i = -w; i <= w; i++) { const k = 1 - (i / w) ** 2; aclara(cx + i, y, K, a * (0.4 + k * 0.6)); if (Math.abs(i) < w * 0.7) aclara(cx + i, y + 1, K, a * 0.45); } };
// lo fijo de cada inserto, pintado una vez en su búfer (fondo opaco) o en una capa con transparencia (0 = hueco)
const BUF = {};
const fijo = (k, f) => { if (!BUF[k]) { const b = R.nuevo(), prev = R.usar(b); f(); R.usar(prev); BUF[k] = b; } R.copiar(BUF[k]); };
const capa = (k, f) => { if (!BUF[k]) { const b = R.nuevo(), prev = R.usar(b); f(); R.usar(prev); BUF[k] = b; } const c = BUF[k], B = R.buf; for (let i = 0; i < 57600; i++) if (c[i]) B[i] = c[i]; };
const enAtom = (x, y) => x >= 270 && y <= 48;   // la esquina de Atom: ahí no pasa nada
// degradado tramado de cols (arriba → abajo) entre y0 e y1
const degradado = (y0, y1, cols, x0 = 0, x1 = 319) => { const n = cols.length - 1; for (let y = y0; y <= y1; y++) { const u = (y - y0) / Math.max(1, y1 - y0) * n, i = Math.min(n - 1, Math.floor(u)), f = u - i; for (let x = x0; x <= x1; x++) { let c = f > bay(x, y) ? cols[i + 1] : cols[i]; const w = Math.min(1, Math.max(0, Math.min((x - 250) / 22, (62 - y) / 22))); if (w > 0) c = mez(c, mez(cols[i], cols[i + 1], f), w); R.pset(x, y, c); } } };
// una nube de tres tonos (sombra, cuerpo, luz) con la base plana; la recorta la esquina de Atom
const nube = (x, y, w, N, k) => { const hgt = w * 0.26, pts = [];
  for (let i = 0; i < 6; i++) pts.push([x + w * (0.1 + i * 0.16), y + hgt * (0.15 - 0.55 * Math.sin((i + 0.5) / 6 * Math.PI)) , hgt * (0.45 + hh(k, i, 9) * 0.45)]);
  const pinta = (dx, dy, rf, c) => { for (const [cx, cy, r] of pts) { const rr = r * rf; for (let j = -rr; j <= rr; j++) for (let i = -rr; i <= rr; i++) { if (i * i + j * j > rr * rr) continue; const X = rd(cx + i + dx), Y = rd(cy + j + dy); if (Y > y + hgt * 0.3 || X < 0 || X > 319 || Y < 0 || enAtom(X, Y)) continue; R.pset(X, Y, c); } } };
  pinta(0, 1, 1, N[2]); pinta(-0.6, -0.4, 0.86, N[1]); pinta(-1.6, -1.8, 0.52, N[0]); };
const nubes = (t, N, lista) => { for (const [k, x0, y, w, v] of lista) { const x = ((x0 + t * v) % 400 + 400) % 400 - 70; nube(x, y, w, N, k); } };
const pajaro = (x, y, t, c = K, k = 0) => { x = rd(x); y = rd(y); if (enAtom(x, y)) return; const a = Math.sin(t * 9 + k) > 0 ? -1 : 1; R.pset(x, y, c); R.pset(x - 1, y + a, c); R.pset(x + 1, y + a, c); R.pset(x - 2, y + a * 2 - (a > 0 ? 1 : 0), c); R.pset(x + 2, y + a * 2 - (a > 0 ? 1 : 0), c); };
const bandada = (t, x0, y0, v, n, c) => { for (let i = 0; i < n; i++) pajaro(((x0 + t * v + i * 13) % 380 + 380) % 380 - 30, y0 + (i % 3) * 5 + Math.sin(t * 1.3 + i) * 2, t, c, i); };
// mar tramado de y0 a y1 con reflejos que se mueven
const mar = (t, y0, y1, cols, brillo, x0 = 0, x1 = 319) => { degradado(y0, y1, cols, x0, x1);
  for (let k = 0; k < 90; k++) { const y = y0 + 2 + rd(hh(k, 1, 31) * (y1 - y0 - 3)), x = rd(((hh(k, 2, 31) * 360 + t * (4 + hh(k, 3, 31) * 6)) % 360) - 20), w = 3 + rd(hh(k, 4, 31) * 6) * (0.5 + (y - y0) / (y1 - y0));
    if (x + w < x0 || x > x1) continue; for (let i = 0; i < w; i++) if (x + i >= x0 && x + i <= x1) R.pset(x + i, y, Math.sin(t * 2 + k) > 0.2 ? brillo : cols[Math.max(0, cols.length - 3)]); } };
// un barco antiguo de perfil (x: el centro; y: la línea de flotación; s: 1 ≈ 92 px de largo; dir: hacia dónde va).
// parte 'atras' (estela, mástil, vela, verga y jarcia) o 'delante' (casco, regala, ojo, remos que bogan); sin parte, todo.
// Devuelve la cubierta [x0, x1, y] para poner gente encima entre las dos partes.
const barco = (x, y, s, t, o = {}, parte) => {
  const d = o.dir ?? 1, P = (i, j) => [rd(x + d * i * s), rd(y + j * s)], casco = o.casco ?? hex('#3a2418'), cascoL = o.cascoL ?? hex('#6a4428');
  const vela = o.vela ?? [hex('#f2ead2'), hex('#c8b890')], fase = o.fase ?? 0;
  if (parte !== 'delante') {
    // la estela
    for (let k = 0; k < 14; k++) { const u = ((t * 0.7 + k / 14) % 1), [ex, ey] = P(-46 - u * 40, 1 + Math.sin(k) * 1.5); if (u < 0.9) R.pset(ex, ey + rd(u * 2), u < 0.5 ? hex('#f4f8ff') : hex('#a8c8e0')); }
    // el mástil, la verga y la vela hinchada, con sus franjas
    const [mx0, my0] = P(2, -6), [mx1, my1] = P(2, -50); R.linea(mx0, my0, mx1, my1, K); R.linea(mx0 + 1, my0, mx1 + 1, my1, hex('#7a5030'));
    const hin = 3 + Math.sin(t * 1.6 + fase) * 1.2, top = -46, bot = -20;
    const vp = [P(-17, top), P(21, top), P(21 + hin, (top + bot) / 2), P(20, bot), P(-16, bot), P(-17 + hin * 0.6, (top + bot) / 2)];
    R.poligono(vp.map(([a, b]) => [a - 1, b - 1]), K); R.poligono(vp.map(([a, b]) => [a + 1, b + 1]), K);
    R.poligono(vp, (X, Y) => { const u = d > 0 ? (X - (x - 17 * s)) / (38 * s) : ((x + 17 * s) - X) / (38 * s); const fr = Math.floor(u * 5) % 2; const c = fr ? vela[1] : vela[0]; return (u > 0.82 && bay(X, Y) < 0.5) ? mez(c, K, 0.18) : c; });
    if (o.emblema) { const [ex, ey] = P(2, -33); R.disco(ex, ey, Math.max(1.5, 5 * s), K); R.disco(ex, ey, Math.max(1, 4 * s), o.emblema); }
    const [y0x, y0y] = P(-19, top - 1), [y1x, y1y] = P(23, top - 1); R.linea(y0x, y0y, y1x, y1y, K); R.linea(y0x, y0y - 1, y1x, y1y - 1, hex('#8a5a34'));
    // la jarcia: estay a proa y a popa
    const [a0, b0] = P(44, -9), [a1, b1] = P(-40, -11); R.linea(mx1, my1, a0, b0, hex('#2a1a10')); R.linea(mx1, my1, a1, b1, hex('#2a1a10'));
    if (s >= 0.6) { const [gx, gy] = P(2, -52); R.linea(gx, gy, gx + rd(-d * 6 * s), gy + rd(Math.sin(t * 6) * 1.5), o.gallardete ?? hex('#c83a2a')); }
  }
  if (parte !== 'atras') {
    // los remos (bogan a compás), por debajo del casco
    const n = Math.max(3, rd(9 * s)); for (let i = 0; i < n; i++) { const u = -32 + i * 64 / Math.max(1, n - 1), ph = Math.sin(t * 3.2 + fase), [r0x, r0y] = P(u, -2), [r1x, r1y] = P(u - 7 * ph, 9 + Math.abs(ph) * 2); R.linea(r0x, r0y, r1x, r1y, hex('#c8a070')); if (s > 0.5) R.pset(r1x, r1y, hex('#e8f4ff')); }
    // el casco: popa curvada que sube (aplustre) y proa con espolón
    const cp = [P(-46, -12), P(-41, -6), P(38, -6), P(46, -9), P(51, 0), P(40, 2), P(-36, 2), P(-44, -4)];
    R.poligono(cp.map(([a, b]) => [a, b - 1]), K); R.poligono(cp.map(([a, b]) => [a, b + 1]), K); R.poligono(cp.map(([a, b]) => [a - 1, b]), K); R.poligono(cp.map(([a, b]) => [a + 1, b]), K);
    R.poligono(cp, (X, Y) => (Y < y - 3 * s ? cascoL : Y > y ? mez(casco, K, 0.3) : casco));
    const [w0x, w0y] = P(-40, -4), [w1x, w1y] = P(40, -4); R.linea(w0x, w0y, w1x, w1y, o.franja ?? hex('#c8302a'));
    const [ox, oy] = P(41, -4); if (s >= 0.5) { R.pset(ox, oy, hex('#f6f2e8')); R.pset(ox + d, oy, K); }
    const [px0, py0] = P(-46, -12), [px1, py1] = P(-50, -18); R.linea(px0, py0, px1, py1, K); R.pset(px1, py1, cascoL);
    // el reflejo en el agua
    if (o.reflejo !== false) for (let i = -40; i <= 40; i += 2) { const [rx, ry] = P(i, 3 + (i & 3 ? 1 : 0)); aclara(rx, ry, K, 0.3); }
  }
  const [c0] = P(-30, 0), [c1] = P(30, 0); return [Math.min(c0, c1), Math.max(c0, c1), rd(y - 6 * s)];
};
const AZUL_AT = [hex('#3a5aa8'), hex('#24387a')], ORO = hex('#f0c040');
// ── los cortes ─────────────────────────────────────────────────────────────────────────────────────────────
const P2 = @came@, P3 = @empire@, P4 = @pillars@, P5 = @city@, P6 = @bridges@, P7 = @last@, P8 = @center@, P9 = @coated@, P10 = @andthey@;
const P11 = @but@, P12 = @decided@, P13 = @story2@, P14 = @fijate0@, P15 = @wasnt@, P16 = @rafts@, P17 = @island@, P18 = @without@, P19 = @anyone@;
// una ruta por fotogramas clave [[t, x, y], …], suavizada entre clave y clave
const ruta = (t, ks) => { if (t <= ks[0][0]) return [ks[0][1], ks[0][2]]; for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) { const u = tramo(t, ks[i - 1][0], ks[i][0]); return [lerp(ks[i - 1][1], ks[i][1], u), lerp(ks[i - 1][2], ks[i][2], u)]; } const z = ks[ks.length - 1]; return [z[1], z[2]]; };
// un brazo que entra desde abajo (el hombro, fuera del cuadro, a dx, dy de la muñeca), con el codo un poco hacia fuera
const brazoAbajo = (wx, wy, manga, dir, lado) => { const sy = 188, sx = wx + Math.sign(lado) * Math.max(14, (sy - wy) * 0.55); T.brazo(R, sx, sy, wx, wy, manga, dir, { codo: [rd((sx + wx) / 2 + Math.sign(lado) * 6), rd((sy + wy) / 2 + 3)] }); };
const destellos = (cx, cy, r, t, u, c = hex('#fff0a0')) => { if (u <= 0 || u >= 1) return; for (let a = 0; a < 10; a++) { const p = a / 10 * 6.283 + t * 1.5, rr = r * (0.6 + u * 0.6), x = rd(cx + Math.cos(p) * rr), y = rd(cy + Math.sin(p) * rr * 0.8); if (Math.sin(t * 20 + a) > -0.3) { R.pset(x, y, c); if (a % 2 === 0) { R.pset(x - 1, y, c); R.pset(x + 1, y, c); R.pset(x, y - 1, c); R.pset(x, y + 1, c); } } } };

// ── 1 · Sais: Solón entra; el sacerdote mayor le despliega un rollo ─────────────────────────────────────────
const rollito = ([mx, my], u) => { const w = rd(3 + u * 28), x1 = rd(mx) + 1, x0 = x1 - w, y0 = rd(my) - 8, y1 = rd(my) + 4;
  R.rect(x0 - 1, y0 - 1, x1 + 1, y1 + 1, K); R.rect(x0, y0, x1, y1, T.C.papiro); R.rect(x0, y1, x1, y1, hex('#c8b888'));
  R.rect(x0 - 3, y0 - 2, x0, y1 + 2, K); R.rect(x0 - 2, y0 - 1, x0 - 1, y1 + 1, hex('#a07a4a'));
  R.rect(x1, y0 - 2, x1 + 3, y1 + 2, K); R.rect(x1 + 1, y0 - 1, x1 + 2, y1 + 1, hex('#a07a4a'));
  if (w > 12) { const cx = x0 + 7, cy = (y0 + y1) >> 1; R.pset(cx, cy, hex('#c8302a')); for (const r of [2, 4]) for (let a = 0; a < 16; a++) R.pset(rd(cx + Math.cos(a / 16 * 6.28) * r), rd(cy + Math.sin(a / 16 * 6.28) * r * 0.8), hex('#c8302a'));
    for (let i = x0 + 14; i < x1 - 2; i += 3) R.linea(i, y0 + 2, i, y1 - 2 - (i & 1), hex('#4a3a2a')); } };
const p1 = (t) => {
  T.atenas(R, t, { encuadre: 'egipto' });
  const u = tramo(t, 1.35, @priests@ - 0.2), sx = rd(lerp(-18, 86, u)), des = tramo(t, @told@, @solon@ - 0.3);
  R.actor(EL.sacerdoteEgipcioAF, 194, 156, t, { dir: -1, habla: t > @story@ && t < @solon@ - 0.2 && Math.sin(t * 8) > -0.2, dedo: t > @priests@ - 0.1 && t < @priests@ + 1.3, sonrisa: t > @solon@ + 0.3 });
  const r = R.actor(EL.sacerdoteEgipcio2AF, 116, 156, t, { dir: -1, sostiene: true, sonrisa: t > @solon@, habla: t > @solon@ + 0.5 && Math.sin(t * 7) > 0 });
  rollito(r.mano, des);
  R.actor(EL.solonAF, sx, 156, t, { dir: 1, anda: u > 0 && u < 1, sorpresa: t > @solon@ - 0.1 && t < @solon@ + 1.0, sonrisa: t > @solon@ + 1.0 });
  if (t > @solon@ - 0.1 && t < @solon@ + 0.9) R.icono('!', sx + 6, 118, hex('#ffd040'), K, 1);
  T.atenasDelante(R, t, { encuadre: 'egipto' });
};

// ── 2 · la mesa del rollo: la mano del sacerdote recorre el mapa y toca la isla ─────────────────────────────
const p2 = (t) => {
  T.atenas(R, t, { encuadre: 'egipto', camara: 'cerca', rollo: 'mapa' });
  // un escarabajo que cruza el canto de la mesa
  { const x = rd(lerp(236, 276, cl((t - P2) / 4.4))), y = 147, l = Math.floor(t * 8) % 2; R.rect(x - 2, y - 2, x + 2, y + 1, K); R.rect(x - 1, y - 1, x + 1, y, hex('#2a6a5a')); R.pset(x, y - 1, hex('#6ac8a8')); R.pset(x - 3, y - 1 + l, K); R.pset(x + 3, y - l, K); R.pset(x - 2, y + 2 - l, K); R.pset(x + 2, y + 1 + l, K); }
  // la mano de Solón sujeta el cilindro de la izquierda; se sobresalta en «Atlantis»
  const sj = tramo(t, P2 + 0.6, P2 + 1.3), bote = t > @atlantis@ && t < @atlantis@ + 0.4 ? -2 : 0;
  if (sj > 0) brazoAbajo(lerp(64, 84, sj), lerp(196, 146, sj) + bote, '#7a5232', 1, -1);
  // la mano del sacerdote: las columnas, las olas (muy atrás) y dos toques en la isla
  const ks = [[P2, 150, 214], [P2 + 0.7, 122, 141], [@nueve@ + 0.5, 124, 139], [@earlier@ + 0.2, 160, 132], [@atlantis@ - 0.35, 198, 136], [P3, 198, 136]];
  let [wx, wy] = ruta(t, ks); if ((t > @atlantis@ && t < @atlantis@ + 0.15) || (t > @atlantis@ + 0.3 && t < @atlantis@ + 0.45)) wy += 2;
  brazoAbajo(wx, wy, '#f2eee2', -1, 1);
  destellos(185, 130, 13, t, tramo(t, @atlantis@, @atlantis@ + 0.9), hex('#ffe070'));
};

// ── 3 · INSERTO: el mapa grande sobre la mesa de cedro; la isla crece más que Libia y Asia juntas ────────────
const EUR = [[150, 24], [150, 44], [142, 56], [140, 70], [146, 84], [156, 90], [164, 84], [170, 72], [184, 68], [194, 74], [200, 90], [206, 96], [210, 80], [220, 66], [230, 72], [234, 86], [240, 94], [244, 80], [238, 58], [234, 24]];
const LIB = [[150, 166], [150, 110], [154, 102], [162, 100], [176, 108], [196, 114], [214, 118], [230, 114], [246, 120], [266, 124], [266, 166]];
const ASI = [[234, 24], [238, 58], [246, 78], [250, 98], [258, 108], [256, 116], [266, 124], [266, 24]];
const TINTA = hex('#3a2a1a'), ROJA = hex('#b8302a'), PERG = hex('#ead9b0'), PERGS = hex('#d2bc8a');
const costa = (pol, fill) => { for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) R.poligono(pol.map(([x, y]) => [x + dx, y + dy]), TINTA); R.poligono(pol, fill); };
const monte = (x, y) => { R.linea(x - 4, y, x, y - 5, TINTA); R.linea(x, y - 5, x + 4, y, TINTA); R.linea(x + 1, y - 4, x + 3, y - 1, hex('#8a6a4a')); };
const mapaFijo = () => {
  // la mesa de cedro con su veta
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const v = Math.sin(y * 0.55 + Math.sin(x * 0.03 + y * 0.02) * 3) * 0.5 + 0.5, c = v + hh(x >> 2, y, 3) * 0.3 > 1.0 ? hex('#7a4a2a') : v > 0.35 ? hex('#5e3820') : hex('#4a2c18'); R.pset(x, y, x > 266 && y < 52 ? (bay(x, y) < 0.3 ? hex('#5a3620') : hex('#5e3820')) : c); }
  // la sombra del pergamino y el pergamino con sus bordes gastados, manchas y fibras
  for (let y = 26; y <= 170; y++) for (let x = 18; x <= 270; x++) aclara(x, y, K, 0.35);
  for (let y = 24; y <= 166; y++) for (let x = 14; x <= 266; x++) { const e = Math.min(x - 14, 266 - x, y - 24, 166 - y), g = hh(x >> 1, y >> 1, 7); if (e < 2 && g < 0.4) continue;
    let c = e < 6 && bay(x, y) < (6 - e) / 7 ? PERGS : PERG; if (hh(x >> 3, y >> 3, 8) < 0.12 && bay(x, y) < 0.4) c = PERGS; if (hh(x, y, 9) < 0.02) c = hex('#c8a878'); R.pset(x, y, c); }
  // las olas del mar en tinta
  for (let y = 30; y < 164; y += 7) for (let x = 18 + ((y / 7) % 2) * 6; x < 262; x += 13) { R.pset(x, y, hex('#8a7a5a')); R.pset(x + 1, y - 1, hex('#8a7a5a')); R.pset(x + 2, y - 1, hex('#8a7a5a')); R.pset(x + 3, y, hex('#8a7a5a')); R.pset(x + 4, y, hex('#8a7a5a')); R.pset(x + 5, y - 1, hex('#8a7a5a')); }
  costa(EUR, (x, y) => (bay(x, y) < 0.3 ? hex('#a8a468') : hex('#bcb47a')));
  costa(LIB, (x, y) => (bay(x, y) < 0.3 ? hex('#c89a58') : hex('#d8b070')));
  costa(ASI, (x, y) => (bay(x, y) < 0.3 ? hex('#b88a58') : hex('#c8a070')));
  for (const [x, y] of [[176, 40], [186, 44], [196, 40], [222, 50], [252, 70], [258, 86], [252, 44], [180, 150], [236, 144]]) monte(x, y);
  // el Nilo y su delta, un barco de tinta, la rosa de los vientos en rombos y un monstruo marino
  for (let y = 118; y < 166; y++) R.pset(rd(212 + Math.sin(y * 0.2) * 2), y, hex('#3a5a8a')); R.linea(212, 118, 206, 114, hex('#3a5a8a')); R.linea(212, 118, 218, 114, hex('#3a5a8a'));
  { const x = 208, y = 104; R.linea(x - 6, y, x + 6, y, TINTA); R.linea(x - 5, y + 1, x + 5, y + 1, TINTA); R.linea(x, y, x, y - 8, TINTA); R.poligono([[x + 1, y - 8], [x + 6, y - 3], [x + 1, y - 2]], ROJA); }
  { const x = 36, y = 46; for (let a = 0; a < 8; a++) { const p = a / 8 * 6.283, r = a % 2 ? 5 : 9; R.linea(x, y, rd(x + Math.cos(p) * r), rd(y + Math.sin(p) * r), a % 4 === 0 ? ROJA : TINTA); } R.disco(x, y, 1.5, ROJA); }
  { const x = 120, y = 158; for (let i = 0; i < 3; i++) { R.linea(x + i * 7, y, x + i * 7 + 3, y - 4, TINTA); R.linea(x + i * 7 + 3, y - 4, x + i * 7 + 6, y, TINTA); } R.disco(x + 22, y - 3, 2, TINTA); R.pset(x + 23, y - 4, PERG); }
  // los cilindros del rollo
  for (const x0 of [6, 266]) { R.rect(x0, 18, x0 + 8, 172, K); R.rect(x0 + 1, 19, x0 + 7, 171, hex('#8a5a30')); R.rect(x0 + 2, 19, x0 + 3, 171, hex('#b88a50')); R.rect(x0 - 1, 14, x0 + 9, 19, K); R.rect(x0 - 1, 167, x0 + 9, 174, K); R.rect(x0, 15, x0 + 8, 18, hex('#c8a040')); R.rect(x0, 168, x0 + 8, 173, hex('#c8a040')); }
  // a la derecha, sobre la mesa: el tintero de loza azul y dos cálamos; abajo, un sello de escarabajo y una copa
  R.disco(298, 152, 8, K); R.disco(298, 152, 7, hex('#2a6a9a')); R.disco(297, 150, 3, hex('#5aa8d8')); R.disco(298, 152, 3, hex('#141018')); R.linea(290, 168, 312, 130, K); R.linea(291, 168, 313, 130, hex('#c8a070')); R.linea(286, 172, 300, 134, K); R.linea(287, 172, 301, 134, hex('#b89060'));
  R.disco(52, 172, 5, K); R.disco(52, 172, 4, hex('#2a8a7a')); R.linea(49, 172, 55, 172, hex('#145a4a')); R.disco(230, 174, 7, K); R.disco(230, 174, 6, hex('#c8a040')); R.disco(230, 173, 4, hex('#7a3a2a'));
};
const lamparaAceite = (x, y, t) => { R.disco(x, y, 9, K); R.rect(x - 16, y - 2, x - 6, y + 2, K); R.disco(x, y, 8, hex('#b8603a')); R.disco(x - 2, y - 2, 4, hex('#d8805a')); R.rect(x - 15, y - 1, x - 7, y + 1, hex('#a0502a')); R.disco(x + 1, y, 2, hex('#3a1a10'));
  const f = Math.sin(t * 17) + Math.sin(t * 11.3); for (let j = 0; j < 7; j++) { const w = (7 - j) / 3; R.linea(rd(x - 15 - w + f * j * 0.15), y - 3 - j, rd(x - 15 + w + f * j * 0.15), y - 3 - j, j > 4 ? hex('#fff0a0') : j > 1 ? hex('#ffb040') : hex('#ff7020')); }
  for (let a = 0; a < 40; a++) { const p = a / 40 * 6.283, r = 10 + hh(a, 1, 4) * 8; aclara(x - 15 + Math.cos(p) * r, y - 6 + Math.sin(p) * r, hex('#ffd070'), 0.18 + 0.06 * f); } };
const p3 = (t) => {
  fijo('mapa', mapaFijo);
  lamparaAceite(300, 104, t);
  const g = tramo(t, @larger@ - 0.1, @together@), rx = lerp(8, 58, g), ry = rx * 0.93, cx = 80, cy = 96, junta = tramo(t, @together@, @together@ + 0.5) * (1 - tramo(t, P4 - 0.6, P4));
  // Libia y Asia se marcan en «Libya» y en «Asia»; en «put together» parpadean juntas y la isla las supera
  const marca = (pol, u) => { if (u <= 0) return; for (let i = 0; i < pol.length; i++) { const [a, b] = pol[i], [c, d] = pol[(i + 1) % pol.length], n = Math.max(Math.abs(c - a), Math.abs(d - b)); for (let k = 0; k <= n; k++) if (((k + rd(t * 12)) & 3) < 2 && k / n <= u * 1.2) R.pset(rd(a + (c - a) * k / n), rd(b + (d - b) * k / n), ROJA); } };
  marca(LIB, tramo(t, @libya@ - 0.1, @libya@ + 0.5)); marca(ASI, tramo(t, @asia@ - 0.1, @asia@ + 0.5));
  if (junta > 0 && Math.floor(t * 6) % 2) { R.poligono(LIB, (x, y) => (bay(x, y) < 0.5 ? hex('#e8c888') : hex('#d8b070'))); R.poligono(ASI, (x, y) => (bay(x, y) < 0.5 ? hex('#e0b888') : hex('#c8a070'))); marca(LIB, 1); marca(ASI, 1); }
  // la isla de los anillos, con su costa irregular, montes, prados y los anillos en tinta roja
  const pol = []; for (let a = 0; a < 40; a++) { const p = a / 40 * 6.283, f = 1 + 0.08 * Math.sin(3 * p + 1) + 0.05 * Math.sin(7 * p); pol.push([cx + Math.cos(p) * rx * f, cy + Math.sin(p) * ry * f]); }
  costa(pol, (x, y) => { const d = Math.hypot((x - cx) / rx, (y - cy) / ry); return d > 0.85 ? (bay(x, y) < 0.5 ? hex('#e0c070') : hex('#d0a858')) : hh(x >> 2, y >> 2, 5) < 0.3 && bay(x, y) < 0.6 ? hex('#98a860') : (bay(x, y) < 0.25 ? hex('#c89848') : hex('#e0b860')); });
  if (rx > 20) for (const [a, d] of [[0.6, 0.6], [2.2, 0.55], [3.8, 0.62], [5.0, 0.5]]) monte(rd(cx + Math.cos(a) * rx * d), rd(cy + Math.sin(a) * ry * d));
  for (const k of [0.1, 0.18, 0.26]) for (let a = 0; a < 48; a++) { const p = a / 48 * 6.283; R.pset(rd(cx + Math.cos(p) * rx * k), rd(cy + Math.sin(p) * ry * k * 0.8), ROJA); }
  R.pset(cx, cy, ROJA);
  if (junta > 0) destellos(cx, cy, rx * 0.9, t, cl(junta * 1.6), hex('#fff0a0'));
  // la mano del sacerdote señala la isla, Libia, Asia y otra vez la isla
  const ks = [[P3, 120, 214], [P3 + 0.5, 104, 150], [@libya@ - 0.3, 104, 150], [@libya@, 212, 152], [@asia@ - 0.2, 212, 152], [@asia@ + 0.15, 270, 140], [@together@ - 0.2, 270, 140], [@together@ + 0.3, 116, 150], [P4, 116, 150]];
  const [wx, wy] = ruta(t, ks); brazoAbajo(wx, wy, '#f2eee2', -1, 1);
};

// ── 4 · el estrecho: las columnas de Hércules; un barco griego pasa por delante ──────────────────────────────
const CALPE = [[0, 136], [0, 62], [12, 50], [28, 42], [48, 38], [66, 42], [80, 52], [94, 58], [106, 72], [116, 90], [122, 106], [128, 124], [132, 136]];
const ABILA = [[198, 136], [204, 120], [212, 104], [222, 88], [236, 74], [250, 66], [262, 64], [276, 68], [292, 74], [306, 80], [320, 86], [320, 136]];
const roca = (pol, luzDer) => { const xs = pol.map((p) => p[0]), x0 = Math.min(...xs), x1 = Math.max(...xs);
  R.poligono(pol.map(([x, y]) => [x, y - 1]), K);
  R.poligono(pol, (x, y) => { const e = (x - x0) / (x1 - x0), lado = luzDer ? e : 1 - e, v = hh(x >> 2, y >> 1, 21), estr = Math.sin(y * 0.5 + x * 0.12) > 0.85;
    let c = lado > 0.72 ? (bay(x, y) < 0.6 ? hex('#e8b080') : hex('#c89070')) : lado > 0.45 ? hex('#a87a68') : (bay(x, y) < 0.5 ? hex('#7a5a5a') : hex('#6a4a52'));
    if (estr) c = mez(c, K, 0.25); if (v < 0.07) c = hex('#5a7a4a'); if (v > 0.96) c = hex('#f0c8a0'); return c; }); };
const columna = (x, ybase, alto, u, t) => { R.rect(x - 4, ybase - 2, x + 4, ybase, K); R.rect(x - 3, ybase - 1, x + 3, ybase - 1, hex('#e8e0d0'));
  R.rect(x - 3, ybase - alto, x + 3, ybase - 2, K); for (let y = ybase - alto + 1; y < ybase - 2; y++) for (let i = -2; i <= 2; i++) R.pset(x + i, y, i < 0 ? hex('#fff8ea') : i === 2 ? hex('#b8a890') : hex('#e8e0cc'));
  R.rect(x - 5, ybase - alto - 3, x + 5, ybase - alto, K); R.rect(x - 4, ybase - alto - 2, x + 4, ybase - alto - 1, hex('#f0e8d8'));
  if (u > 0) for (let a = 0; a < 50; a++) { const p = a / 50 * 6.283, r = 6 + hh(a, 2, 7) * 9; aclara(x + Math.cos(p) * r, ybase - alto / 2 + Math.sin(p) * r * 1.4, hex('#fff0a0'), 0.5 * u * (0.6 + 0.4 * Math.sin(t * 9 + a))); } };
const CIELO4 = [hex('#3a2e6a'), hex('#6a4a82'), hex('#b8687a'), hex('#e89a70'), hex('#f8c878'), hex('#fff0b8')];
const N_TARDE = [hex('#fff0d0'), hex('#f0a890'), hex('#a86a80')];
const p4 = (t) => {
  fijo('estrecho', () => { degradado(0, 96, CIELO4); R.disco(166, 92, 11, hex('#fff6c8')); R.disco(166, 92, 9, hex('#fffce8')); });
  nubes(t - P4, N_TARDE, [[1, 0, 22, 70, 3], [2, 160, 40, 50, 5], [3, 260, 30, 60, 2], [4, 90, 60, 44, 7], [5, 330, 66, 40, 6]]);
  mar(t, 96, 179, [hex('#f0c890'), hex('#c8907a'), hex('#7a6a8a'), hex('#3a4a7a'), hex('#24305a')], hex('#fff4c8'));
  // el camino del sol entre los peñones
  for (let k = 0; k < 40; k++) { const y = 98 + rd(hh(k, 1, 41) * 40), w = 2 + rd(hh(k, 2, 41) * 5), x = rd(150 + hh(k, 3, 41) * 32 + Math.sin(t * 2 + k) * 3); if (Math.sin(t * 3 + k * 1.7) > -0.2) R.rect(x, y, x + w, y, hex('#fff8d8')); }
  // un barco lejano cruza el estrecho hacia el océano en «Strait»
  { const u = tramo(t, @greeks@, @gibraltar@ + 0.6); barco(lerp(178, 152, u), 101, 0.2, t, { dir: -1, reflejo: false }); }
  roca(CALPE, true); roca(ABILA, false);
  for (const [pol, d] of [[CALPE, 1], [ABILA, -1]]) for (let k = 0; k < 24; k++) { const x = rd(d > 0 ? 4 + k * 5.4 : 204 + k * 4.8), y = 136 + rd(Math.sin(t * 3 + k) * 1.2); R.pset(x, y, Math.sin(t * 4 + k * 2) > 0 ? hex('#ffffff') : hex('#c8e0f0')); R.pset(x + 1, y + 1, hex('#a8c8e0')); }
  for (let x = 0; x < 320; x += 2) { if (x > 132 && x < 198) continue; aclara(x, 138 + (x % 4 === 0 ? 1 : 0), K, 0.25); }
  const brillo = tramo(t, P4, P4 + 0.6) * (1 - tramo(t, P4 + 1.6, P4 + 2.4));
  columna(100, 62, 20, brillo, t); columna(240, 72, 20, brillo, t);
  bandada(t, 60, 46, 8, 4, hex('#2a1e2e')); bandada(t, 230, 54, -6, 3, hex('#2a1e2e'));
  // el barco griego: entra por la derecha y cruza; el viajero de proa señala las columnas en «Greeks»
  const bx = lerp(318, 118, tramo(t, P4 - 0.3, P5 + 0.3)), [, , cub] = barco(bx, 168, 1, t, { dir: -1, vela: [hex('#f2ead2'), hex('#b8302a')], casco: hex('#24181a'), cascoL: hex('#4a3028'), fase: 1 }, 'atras');
  R.actor(EL.viajeroAF, rd(bx - 34), cub + 3, t, { dir: -1, dedo: t > @greeks@ - 0.2 && t < @gibraltar@ + 0.4, habla: t > @greeks@ && t < @strait@ + 0.4 && Math.sin(t * 8) > 0, sonrisa: t > @gibraltar@ });
  R.actor(EL.ateniense2AF, rd(bx + 18), cub + 3, t, { dir: -1, sostiene: [rd(bx + 30), cub - 2] });
  { const sx = rd(bx + 30); R.linea(sx, cub - 2, sx + 8, cub + 14, K); R.linea(sx + 1, cub - 2, sx + 9, cub + 14, hex('#b88a50')); }
  barco(bx, 168, 1, t, { dir: -1, casco: hex('#24181a'), cascoL: hex('#4a3028'), fase: 1 }, 'delante');
};

// ── 5 · la ciudad desde lo alto: se encienden los anillos de agua, los de tierra y la colina ─────────────────
const elip = (r, a) => [160 + Math.cos(a) * r, 108 + Math.sin(a) * r * 0.42];
const trasTemplo = (x, y) => x > 141 && x < 179 && y < 104 && y > 66;
const anillo = (r0, r1, u, t, c, densa) => { if (u <= 0) return; const n = rd((r0 + r1) * 4.5), m = Math.max(2, rd((r1 - r0) * 0.6));
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + i / n * 6.283, f = i / n; if (f > u * 1.15) continue; const cab = Math.max(0, 1 - (u * 1.15 - f) * 4);
    for (let k = 0; k <= m; k++) { const r = r0 + 1 + (r1 - r0 - 2) * k / m, [x, y] = elip(r, a); if (trasTemplo(x, y)) continue; const brillo = 0.45 + 0.25 * Math.sin(t * 7 - i * 0.3) + cab * 0.4; if (!densa && hh(i, k, 51) < 0.35) continue; aclara(x, y, c, Math.min(0.9, brillo)); } } };
const p5 = (t) => {
  T.ciudad(R, t, { mirador: false });
  const fade = (a) => tramo(t, a, a + 0.9) * (1 - tramo(t, a + 2.2, a + 3.2) * 0.65);
  anillo(78, 90, fade(@three@), t, hex('#e8f8ff'), true); anillo(48, 58, fade(@three@ + 0.25), t, hex('#e8f8ff'), true); anillo(24, 32, fade(@water@), t, hex('#e8f8ff'), true);
  anillo(58, 78, fade(@two@), t, hex('#fff0a0'), false); anillo(32, 48, fade(@land@), t, hex('#fff0a0'), false);
  const c = tramo(t, @hill@ - 0.1, @hill@ + 0.5) * (1 - tramo(t, @hill@ + 0.6, P6)); if (c > 0) for (let a = 0; a < 70; a++) { const p = a / 70 * 6.283, [x, y] = elip(17 + Math.sin(t * 8 + a) * 3, p); if (!trasTemplo(x, y)) aclara(x, y, hex('#fff6c0'), 0.8 * c); }
  // dos gaviotas grandes, cerca de la cámara, cruzan por delante
  for (const [k, y0, v] of [[0, 128, 34], [1, 140, 30]]) { const x = -20 + (t - P5) * v + k * 22, y = y0 - (t - P5) * 3 + Math.sin(t * 2 + k) * 2, a = Math.sin(t * 7 + k * 2) > 0 ? -2 : 2;
    if (x > -10 && x < 330) { const X = rd(x), Y = rd(y); R.linea(X - 6, Y + a, X - 2, Y, K); R.linea(X + 2, Y, X + 6, Y + a, K); R.linea(X - 5, Y + a - 1, X - 2, Y - 1, hex('#f4f0ea')); R.linea(X + 2, Y - 1, X + 5, Y + a - 1, hex('#f4f0ea')); R.rect(X - 2, Y - 1, X + 2, Y + 1, K); R.rect(X - 1, Y - 1, X + 1, Y, hex('#ffffff')); R.pset(X + 3, Y, hex('#f0a020')); } }
};

// ── 6 · a ras del canal: el puente, el túnel y los muros de bronce y de estaño que destellan ─────────────────
const barre = (t, a, y0, y1, c, ancho = 12, salta) => { const u = (t - a) / 0.8; if (u < 0 || u > 1) return; const xc = -30 + u * 380;
  for (let y = y0; y <= y1; y++) for (let x = rd(xc - ancho - (y - y0) * 0.6); x <= rd(xc + ancho - (y - y0) * 0.6); x++) { if (x < 0 || x > 319 || (salta && salta(x, y))) continue; const d = 1 - Math.abs(x - (xc - (y - y0) * 0.6)) / ancho; aclara(x, y, c, 0.7 * d); } };
const p6 = (t) => {
  T.ciudad(R, t, { camara: 'cerca' });
  barre(t, @bronze@ - 0.15, 106, 131, hex('#fff0b0'), 14, (x, y) => x > 133 && x < 187 && y > 110);
  barre(t, @tin@ - 0.15, 70, 92, hex('#f4f8ff'), 12);
  // el rey anfitrión enseña el puente; el marinero llega y señala el túnel; en «bronze» y «tin» se asombran
  const mira = t > @walls@ - 0.3;
  R.actor(EL.reyAtlante2AF, 64, 166, t, { dir: 1, habla: t < @tunnels@ + 0.6 && Math.sin(t * 7) > 0, dedo: t > P6 + 0.1 && t < @ships@ || (t > @bronze@ && t < @tin@ + 0.8), sonrisa: t > @ships@ });
  const u = tramo(t, P6 + 0.1, @tunnels@ - 0.1), mx = rd(lerp(232, 188, u));
  R.actor(EL.atenienseAF, mx, 166, t, { dir: -1, anda: u > 0 && u < 1, dedo: t > @tunnels@ - 0.1 && t < @walls@, sorpresa: t > @bronze@ - 0.1 && t < @bronze@ + 0.9, sonrisa: t > @tin@ });
  const lev = tramo(t, @ships@, @walls@);
  const r2 = R.actor(EL.ateniense2AF, 252, 166, t, { dir: -1, sostiene: lev < 1 ? true : undefined, brazos: lev >= 1 && t > @tin@ - 0.1 && t < @tin@ + 0.9, sorpresa: t > @tin@ - 0.1 && t < @tin@ + 1.0 });
  if (lev < 1) { const [hx, hy] = r2.mano; for (let k = 0; k < 3; k++) { R.disco(hx - 1, hy + 1, 4 - k, k % 2 ? hex('#c8a070') : hex('#8a6a40')); } R.disco(hx - 1, hy + 1, 1, K); }
  T.ciudadDelante(R, t, { camara: 'cerca' });
};

// ── 7 · INSERTO: las tres murallas en gradas; la de oricalco destella roja como el fuego ─────────────────────
const arcY = (x, yc, ye) => yc - (yc - ye) * ((x - 160) / 170) ** 2;
const MASC = new Uint8Array(57600);   // 1 bronce, 2 estaño, 3 oricalco
const muro = (x0, x1, yt0, yt1, alto, id, P, torres) => {
  for (let x = x0; x <= x1; x++) { const yt = rd(arcY(x, yt0, yt1)), yb = yt + alto, merl = ((x + 2) % 7) < 4;
    for (let y = yt - (merl ? 4 : 0); y <= yb; y++) { const i = y * 320 + x; if (y < 0 || y > 179) continue;
      const borde = y === yt - (merl ? 4 : 0) || y === yb, placa = ((y - yt) % 7 === 0) || ((x + (Math.floor((y - yt) / 7) % 2) * 5) % 10 === 0), rem = ((x + 2) % 10 === 0) && ((y - yt) % 7 === 3);
      let c = borde ? K : placa ? P[2] : (bay(x, y) < 0.3 ? P[1] : P[0]); if (y < yt + 2 && !borde) c = P[3]; if (rem) c = P[3]; if (x === x0 || x === x1) c = K;
      R.pset(x, y, c); MASC[i] = id; } }
  for (const tx of torres) { const yt = rd(arcY(tx, yt0, yt1)) - 9; for (let y = yt; y <= yt + alto + 8; y++) for (let x = tx - 6; x <= tx + 6; x++) { const merl = y > yt + 3 || ((x + 1) % 4) < 2, borde = x === tx - 6 || x === tx + 6 || y === yt + alto + 8 || (y === yt && merl) || (y === yt + 4 && !merl);
      if (!merl && y < yt + 4) continue; R.pset(x, y, borde ? K : x < tx - 2 ? P[3] : x > tx + 3 ? P[2] : P[0]); MASC[y * 320 + x] = id; }
    R.rect(tx - 1, yt + 8, tx + 1, yt + 12, K); }
};
const casas = (x0, x1, ya0, ya1, k) => { for (let x = x0; x < x1; x += 7 + rd(hh(x, k, 61) * 4)) { const yb = rd(arcY(x, ya0, ya1)), h = 5 + rd(hh(x, k, 62) * 5), w = 6 + rd(hh(x, k, 63) * 3), c = [hex('#f4ece0'), hex('#e8d8c0'), hex('#c87a5a')][rd(hh(x, k, 64) * 2)];
    if (hh(x, k, 65) < 0.25) { R.rect(x + 2, yb - 12, x + 5, yb, K); R.disco(x + 3, yb - 12, 3, hex('#2a5a2a')); R.pset(x + 2, yb - 13, hex('#4a8a3a')); continue; }
    R.rect(x - 1, yb - h - 1, x + w + 1, yb, K); R.rect(x, yb - h, x + w, yb - 1, c); R.rect(x, yb - h, x + w, yb - h + 1, hex('#b8503a')); R.pset(x + 2, yb - h + 3, K); R.pset(x + w - 2, yb - h + 3, K); } };
const murallasCapa = () => {
  // la colina con su arboleda de cipreses y, arriba, la punta dorada del frontón del templo
  R.poligono([[40, 100], [70, 78], [104, 62], [134, 52], [160, 50], [186, 52], [216, 62], [250, 78], [280, 100]], (x, y) => (bay(x, y) < 0.4 ? hex('#5a7a3a') : hex('#6a8a42')));
  for (const x of [92, 108, 122, 138, 182, 198, 212, 228]) { const yb = rd(arcY(x, 60, 70)) + 6; R.poligono([[x - 3, yb], [x, yb - 14], [x + 3, yb]], K); R.poligono([[x - 2, yb], [x, yb - 12], [x + 2, yb]], hex('#2a4a2a')); R.pset(x - 1, yb - 6, hex('#4a6a3a')); }
  R.poligono([[148, 52], [160, 44], [172, 52]], K); R.poligono([[150, 51], [160, 45], [170, 51]], hex('#f0c040')); R.pset(160, 42, hex('#fff0a0')); R.rect(149, 52, 171, 54, hex('#d8dce4'));
  // el suelo de la ciudad entre muralla y muralla: calles claras y jardines
  for (let x = 0; x < 320; x++) for (let y = rd(arcY(x, 78, 68)); y < 162; y++) R.pset(x, y, hh(x >> 2, y >> 2, 66) < 0.3 ? (bay(x, y) < 0.5 ? hex('#6a8a42') : hex('#5a7a3a')) : (bay(x, y) < 0.3 ? hex('#d0c0a0') : hex('#e0d4b8')));
  casas(56, 262, 66, 60, 1); casas(20, 300, 92, 80, 4); casas(4, 316, 130, 118, 5); muro(52, 268, 66, 58, 16, 3, [hex('#d8603a'), hex('#b8482a'), hex('#8a3020'), hex('#ffb070')], [86, 160, 234]);
  casas(14, 306, 101, 89, 2); muro(10, 310, 102, 90, 18, 2, [hex('#b8bcc4'), hex('#9a9ea8'), hex('#6a6e78'), hex('#f0f4fa')], [36, 98, 222, 284]);
  casas(0, 320, 137, 127, 3); muro(0, 319, 138, 128, 22, 1, [hex('#b8803a'), hex('#9a6428'), hex('#6a4418'), hex('#f0c070')], [22, 92, 228, 298]);
  // la puerta del canal en el muro de bronce
  R.poligono([[148, 162], [148, 146], [152, 140], [160, 138], [168, 140], [172, 146], [172, 162]], K); R.poligono([[150, 162], [150, 147], [154, 142], [160, 140], [166, 142], [170, 147], [170, 162]], hex('#1a1420'));
};
const p7 = (t) => {
  fijo('murCielo', () => degradado(0, 110, [hex('#4a3a7a'), hex('#8a5a8a'), hex('#d88a7a'), hex('#f8b878'), hex('#fff0c0')]));
  nubes(t - P7, N_TARDE, [[11, 20, 30, 60, 2], [12, 150, 30, 46, 4], [13, 250, 18, 52, 3], [14, 60, 44, 36, 6]]);
  bandada(t, 20, 30, 9, 4, hex('#2a1e2e'));
  mar(t, 160, 179, [hex('#5a6a9a'), hex('#3a4a7a'), hex('#24305a')], hex('#f8e0b0'));
  capa('muros', murallasCapa);
  // los destellos: el bronce y el estaño al empezar; el oricalco se enciende en «orichalcum» y destella en «flashed»
  const on = tramo(t, @orichalcum@ - 0.2, @orichalcum@ + 0.4), fl = Math.exp(-Math.max(0, t - @flashed@) * 3) * (t > @flashed@ ? 1 : 0), fuego = tramo(t, @red@, @fire@ + 0.3);
  const B = R.buf, pulso = 0.25 + 0.2 * Math.sin(t * 6) + 0.3 * fl + 0.15 * fuego * (0.5 + 0.5 * Math.sin(t * 13));
  const bx = (a) => -30 + (t - a) / 0.8 * 380;
  for (let i = 0; i < 57600; i++) { const m = MASC[i]; if (!m) continue; const x = i % 320, y = (i - x) / 320;
    if (m === 3 && on > 0) B[i] = mez(B[i], hex('#ff5a2a'), Math.min(0.8, on * pulso + (bay(x, y) < 0.15 ? 0.2 : 0)));
    if (m === 1 || m === 2) { const xc = bx(m === 1 ? P7 + 0.05 : P7 + 0.45), d = Math.abs(x - (xc - (y - 100) * 0.5)); if (d < 10) B[i] = mez(B[i], m === 1 ? hex('#fff0b0') : hex('#f4f8ff'), 0.7 * (1 - d / 10)); } }
  // el resplandor rojo sobre el cielo y su reflejo en el agua
  if (on > 0) { for (let a = 0; a < 260; a++) { const x = 52 + hh(a, 1, 71) * 216, y = arcY(x, 66, 58) - 2 - hh(a, 2, 71) * (8 + 14 * fl); aclara(x, y, hex('#ff7a3a'), 0.35 * on * (0.5 + fl)); }
    for (let a = 0; a < 120; a++) { const x = rd(40 + hh(a, 3, 71) * 240), y = 162 + rd(hh(a, 4, 71) * 16); if (Math.sin(t * 5 + a) > 0) aclara(x, y, hex('#ff6a3a'), 0.4 * on); } }
  // como el fuego: lenguas de luz que suben por la cresta del muro de oricalco
  if (fuego > 0) for (let k = 0; k < 34; k++) { const x = 56 + k * 6.3, yt = rd(arcY(x, 66, 58)) - 4, h = rd((2 + 4 * (0.5 + 0.5 * Math.sin(t * 11 + k * 1.9))) * fuego); for (let j = 0; j < h; j++) R.pset(rd(x + Math.sin(t * 9 + k + j) * 0.8), yt - j, j > h - 2 ? hex('#fff0a0') : j > h / 2 ? hex('#ffb040') : hex('#ff6a2a')); }
  if (fl > 0.05) for (let i = 0; i < 57600; i += 1) { if ((i & 1) === 0) continue; B[i] = mez(B[i], hex('#ff7040'), 0.22 * fl); }
  // los guardias en el adarve del muro de bronce: pasean, y en «flashed» se paran y señalan arriba
  const para = t > @flashed@ - 0.3, ug = tramo(t, P7, @flashed@ - 0.3);
  const g1 = rd(lerp(40, 104, ug)), g2 = rd(lerp(262, 206, ug));
  for (const [def, gx, dir] of [[EL.atenienseAF, g1, 1], [EL.ateniense2AF, g2, -1]]) {
    const yt = rd(arcY(gx + 7, 138, 128)); R.actor(def, gx, yt + 3, t, { dir, anda: !para && ug < 1, dedo: para && t < @fire@ + 0.6, sorpresa: para && t < @flashed@ + 1.2, sonrisa: t > @fire@ + 0.6 });
    for (let y = yt - 5; y <= yt + 4; y++) for (let x = gx - 1; x <= gx + 16; x++) { const i = y * 320 + x; if (MASC[i] === 1 && y >= yt - 4 && BUF.muros[i] && (y >= yt || ((x + 2) % 7) < 4)) B[i] = BUF.muros[i]; } }
  // una barca a remo en el foso
  barco(lerp(300, 60, (t - P7) / 6.4), 172, 0.42, t, { dir: -1, vela: [hex('#f2ead2'), AZUL_AT[0]], fase: 2 });
};

// ── 8 · INSERTO: el templo de Poseidón, de plata y oro; la gente sube la escalinata ────────────────────────────
const XCOL = [94, 114, 134, 186, 206, 226];
const temploCapa = () => {
  // la terraza de mármol con su escalinata y los jardines
  for (let y = 120; y < 180; y++) for (let x = 0; x < 320; x++) { const enEsc = Math.abs(x - 160) < 40 + (y - 132) * 0.55 && y >= 132;
    if (enEsc) { const paso = (y - 132) % 5; R.pset(x, y, paso === 0 ? hex('#a89c88') : paso === 1 ? hex('#fffaf0') : bay(x, y) < 0.2 ? hex('#d8d0c0') : hex('#ece6d8')); continue; }
    const v = hh(x >> 1, y >> 1, 81); let c = bay(x, y) < 0.45 ? hex('#4a7a34') : hex('#5a8a3a'); if (v < 0.06) c = hex('#f0d040'); else if (v < 0.1) c = hex('#e87aa0'); else if (v > 0.9) c = hex('#3a6a2a');
    if (y < 136 && Math.abs(x - 160) < 86) c = ((x >> 3) + (y >> 2)) % 2 ? hex('#e8e0d0') : hex('#d8d0c0'); R.pset(x, y, c); }
  for (const x of [118, 202]) R.linea(x, 132, x - 24 * (x < 160 ? 1 : -1), 179, K);
  // cipreses y estatuas doradas en sus pedestales
  for (const [x, h] of [[22, 70], [44, 54], [278, 56], [300, 70]]) { const yb = 150; R.poligono([[x - 6, yb], [x, yb - h], [x + 6, yb]], K); R.poligono([[x - 5, yb - 1], [x, yb - h + 2], [x + 5, yb - 1]], (X, Y) => (X < x ? hex('#3a6a32') : hex('#24482a'))); R.rect(x - 1, yb, x + 1, yb + 4, hex('#5a3a22')); }
  for (const x of [70, 250]) { R.rect(x - 7, 112, x + 7, 136, K); R.rect(x - 6, 113, x + 6, 135, hex('#ece6d8')); R.rect(x - 6, 113, x + 6, 115, hex('#fffaf0'));
    R.poligono([[x - 6, 112], [x - 4, 100], [x - 1, 92], [x + 3, 92], [x + 5, 100], [x + 7, 112]], K); R.poligono([[x - 5, 111], [x - 3, 100], [x, 94], [x + 2, 94], [x + 4, 100], [x + 6, 111]], hex('#e8b830')); R.disco(x + 1, 90, 3, K); R.disco(x + 1, 90, 2, hex('#f0c840')); R.linea(x + 3, 96, x + 9, 84, K); R.linea(x + 8, 84, x + 10, 84, hex('#f0c840')); }
  // el templo: crepidoma, columnas de plata, muro de la cella, la puerta de oricalco, entablamento y frontón de oro
  for (let k = 0; k < 3; k++) { R.rect(80 - k * 4, 118 + k * 5, 240 + k * 4, 122 + k * 5, K); R.rect(81 - k * 4, 119 + k * 5, 239 + k * 4, 121 + k * 5, hex('#ece6d8')); R.rect(81 - k * 4, 119 + k * 5, 239 + k * 4, 119 + k * 5, hex('#fffaf0')); }
  for (let y = 78; y < 118; y++) for (let x = 84; x <= 236; x++) R.pset(x, y, ((x >> 2) + (y >> 3)) % 2 ? hex('#9aa0ac') : hex('#8a909c'));
  R.rect(146, 88, 174, 118, K); for (let y = 89; y < 118; y++) for (let x = 147; x <= 173; x++) R.pset(x, y, x === 160 ? hex('#5a1a10') : ((x + y) % 6 === 0 && (y - 89) % 6 === 0) ? hex('#ffb070') : bay(x, y) < 0.3 ? hex('#b8482a') : hex('#d8603a'));
  for (const x of XCOL) { R.rect(x - 5, 78, x + 5, 118, K); for (let y = 79; y < 118; y++) for (let i = -4; i <= 4; i++) R.pset(x + i, y, i === -3 ? hex('#ffffff') : i < -1 ? hex('#e8ecf4') : i === 4 ? hex('#7a808c') : (i & 1) ? hex('#b8bcc8') : hex('#d0d4e0'));
    R.rect(x - 7, 74, x + 7, 78, K); R.rect(x - 6, 75, x + 6, 77, hex('#f0c040')); R.rect(x - 6, 115, x + 6, 118, K); R.rect(x - 5, 116, x + 5, 117, hex('#d8dce4')); }
  R.rect(78, 64, 242, 74, K); for (let y = 65; y < 74; y++) for (let x = 79; x < 242; x++) R.pset(x, y, y < 67 ? hex('#fff0a0') : y > 71 ? hex('#b8902a') : (x % 9 < 3 && y < 71) ? hex('#c89a30') : hex('#e8b830'));
  R.poligono([[74, 64], [160, 34], [246, 64]], K); R.poligono([[80, 62], [160, 37], [240, 62]], (x, y) => (y > 59 || Math.abs(x - 160) > (y - 37) * 3.3 ? hex('#fff0a0') : bay(x, y) < 0.3 ? hex('#c89a30') : hex('#e0b030')));
  // en el tímpano, delfines y el tridente en relieve
  R.linea(160, 42, 160, 60, hex('#8a6a20')); R.linea(156, 46, 156, 50, hex('#8a6a20')); R.linea(164, 46, 164, 50, hex('#8a6a20')); R.linea(156, 50, 164, 50, hex('#8a6a20'));
  for (const d of [-1, 1]) { const x = 160 + d * 34; R.disco(x, 56, 3, hex('#a07a24')); R.linea(x - d * 3, 56, x - d * 8, 53, hex('#a07a24')); R.linea(x + d * 3, 56, x + d * 6, 59, hex('#a07a24')); }
  for (const [x, y] of [[160, 30], [78, 60], [242, 60]]) { R.rect(x - 3, y - 4, x + 3, y + 3, K); R.rect(x - 2, y - 3, x + 2, y + 2, hex('#f0c840')); R.pset(x, y - 5, K); }
  // los pebeteros junto a la puerta
  for (const x of [130, 190]) { R.rect(x - 4, 108, x + 4, 118, K); R.rect(x - 3, 109, x + 3, 117, hex('#b8803a')); R.rect(x - 5, 106, x + 5, 109, K); R.rect(x - 4, 107, x + 4, 108, hex('#e0a85a')); }
};
const p8 = (t) => {
  fijo('tCielo', () => { degradado(0, 124, [hex('#3e3a7a'), hex('#7a5a9a'), hex('#c87a8a'), hex('#f0a878'), hex('#ffe0a8')]); R.disco(40, 100, 9, hex('#fff0c0')); R.disco(40, 100, 7, hex('#fffce8')); });
  nubes(t - P8, N_TARDE, [[21, 0, 14, 58, 2.5], [22, 230, 30, 44, 4], [23, 120, 50, 40, 6], [24, 300, 70, 50, 3]]);
  bandada(t, 260, 40, -7, 3, hex('#2a1e2e'));
  capa('templo', temploCapa);
  // la puerta de oricalco se entreabre al final («coated…»): sale la luz roja de dentro
  const ab = tramo(t, P9 - 0.5, P9 + 0.2); if (ab > 0) { const w = rd(ab * 9); R.rect(160 - w, 89, 160 + w, 117, hex('#ff8a3a')); R.rect(160 - w + 1, 92, 160 + w - 1, 117, hex('#ffd070')); for (let a = 0; a < 80; a++) aclara(160 + (hh(a, 1, 91) - 0.5) * 50, 118 + hh(a, 2, 91) * 30, hex('#ff8a3a'), 0.35 * ab); }
  // el humo de los pebeteros
  for (const x of [130, 190]) for (let k = 0; k < 8; k++) { const u = ((t * 0.35 + k / 8) % 1), sx = x + Math.sin(t * 1.5 + k) * 2 + u * 6, sy = 104 - u * 34; aclara(sx, sy, hex('#e8e0f0'), 0.55 * (1 - u)); aclara(sx + 1, sy, hex('#e8e0f0'), 0.4 * (1 - u)); }
  { const f = Math.sin(t * 14); for (const x of [130, 190]) { R.pset(x, 104, hex('#ffb040')); R.pset(x - 1, 105, hex('#ff7020')); R.pset(x + 1, 105 - (f > 0 ? 1 : 0), hex('#ffd070')); } }
  // la plata brilla en «silver» (pasa un brillo por las columnas) y el oro en «gold» (chispas por el frontón)
  barre(t, @silver@ - 0.2, 74, 118, hex('#ffffff'), 9, (x, y) => !XCOL.some((c) => Math.abs(x - c) <= 4) && !(y < 88 && x > 84 && x < 236));
  const og = tramo(t, @gold@ - 0.1, @gold@ + 0.3) * (1 - tramo(t, @gold@ + 1.2, @gold@ + 1.8));
  if (og > 0) for (let k = 0; k < 16; k++) { const u = ((k * 0.37 + t * 0.6) % 1), x = k % 2 ? lerp(80, 160, u) : lerp(240, 160, u), y = k % 2 ? lerp(62, 37, u) : lerp(62, 37, u); if (Math.sin(t * 14 + k * 2) > 0) { const X = rd(x), Y = rd(y); R.pset(X, Y, hex('#ffffff')); R.pset(X - 1, Y, hex('#fff0a0')); R.pset(X + 1, Y, hex('#fff0a0')); R.pset(X, Y - 1, hex('#fff0a0')); R.pset(X, Y + 1, hex('#fff0a0')); } }
  // tres atlantes suben la escalinata hacia la puerta
  for (const [def, x0, x1, d0, k] of [[EL.atenienseAF, 118, 132, 0, 0], [EL.ateniense2AF, 172, 160, 0.5, 1], [EL.viajeroAF, 196, 176, 1.2, 2]]) {
    const u = cl((t - P8 - d0) / 5.2), sy = rd(lerp(180, 138, u) + (k === 2 ? 6 : 0)), sx = rd(lerp(x0, x1, u)); R.actor(def, sx, sy, t, { dir: x1 > x0 ? 1 : -1, anda: u < 1, sonrisa: t > @gold@ });
  }
  // palomas que dan vueltas al frontón
  for (let k = 0; k < 3; k++) { const p = t * 0.9 + k * 2.1, x = 160 + Math.cos(p) * (70 + k * 8), y = 40 + Math.sin(p) * 10 + k * 4; pajaro(x, y, t, hex('#f4f2ee'), k); }
};

// ── 9 · el altar y la columna de oricalco: el muro se enciende rojo; entran los reyes y uno jura ─────────────
const p9 = (t) => {
  T.ciudad(R, t, { encuadre: 'templo', camara: 'cerca' });
  const on = tramo(t, @orich2@ - 0.3, @within@), B = R.buf, pul = on * (0.18 + 0.08 * Math.sin(t * 5));
  if (on > 0) for (let y = 26; y < 150; y++) for (let x = 0; x < 320; x++) { if (x >= 194 && x <= 234) continue; if (Math.hypot(x - 120, y - 66) < 19) continue; if (x > 56 && x < 158 && y > 128) continue; const i = y * 320 + x; B[i] = mez(B[i], (x + y) % 9 === 0 ? hex('#ffb070') : hex('#ff5a2a'), pul); }
  // un rey vierte la libación de la copa en el fuego; en «Ten kings» entran otros dos y uno jura ante la columna
  const r1 = R.actor(EL.reyAtlanteAF, 34, 168, t, { dir: 1, sostiene: t < @ten@ + 0.4 ? [52, 138] : undefined, sonrisa: t > @kings@, habla: t > @there@ && Math.sin(t * 7) > 0 });
  if (t < @ten@ + 0.4) { const [cx, cy] = r1.mano; R.rect(cx - 2, cy - 3, cx + 2, cy + 1, K); R.rect(cx - 1, cy - 2, cx + 1, cy, hex('#f0c040')); const v = (t * 6) % 1; R.pset(cx + 3, cy + 1 + rd(v * 4), hex('#c83a4a')); R.pset(cx + 3, cy + 3 + rd(v * 4), hex('#e85a6a')); }
  const u2 = tramo(t, @ten@ - 0.1, @there@ - 0.1), u3 = tramo(t, @kings@, @there@ + 0.4);
  R.actor(EL.reyAtlanteAF, rd(lerp(334, 166, u2)), 168, t, { dir: u2 < 1 ? -1 : 1, anda: u2 > 0 && u2 < 1, dedo: u2 >= 1 && t > @there@, pal: { D: hex('#3ac86a') } });
  R.actor(EL.reyAtlante2AF, rd(lerp(344, 262, u3)), 168, t, { dir: -1, anda: u3 > 0 && u3 < 1, sonrisa: u3 >= 1 });
  if (t > @there@ + 0.1) destellos(214, 70, 16, t, tramo(t, @there@ + 0.1, @there@ + 0.8), hex('#ffd070'));
};

// ── 10 · el recinto: los diez reyes rodean al toro con palos y lazos; el lazo le cae en los cuernos ───────────
const toro = (x, s, t, o = {}) => { const d = o.dir ?? 1, X = (i) => rd(x + d * i), cab = o.cabezaBaja ? 3 : 0;
  sombra(rd(x), s + 1, 19, 0.45);
  const paso = o.anda ? Math.sin(t * 13) : 0;
  for (const [lx, ph] of [[-13, 0], [-9, 3.14], [9, 1.6], [13, 4.7]]) { const off = rd(paso * 2 * Math.sin(ph + 1)), a = X(lx + off), b = X(lx + off + 2); R.rect(Math.min(a, b) - 1, s - 10, Math.max(a, b) + 1, s, K); R.rect(Math.min(a, b), s - 10, Math.max(a, b), s - 2, hex('#2a1a14')); R.rect(Math.min(a, b), s - 1, Math.max(a, b), s, hex('#0a0606')); }
  const cuerpo = [[-18, -12], [-16, -19], [-6, -21], [6, -22], [12, -20], [15, -13], [12, -9], [-15, -9]].map(([i, j]) => [X(i), s + j]);
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) R.poligono(cuerpo.map(([a, b]) => [a + dx, b + dy]), K);
  R.poligono(cuerpo, (px, py) => (py < s - 19 ? hex('#6a4430') : py < s - 16 ? (bay(px, py) < 0.4 ? hex('#5a3a28') : hex('#3a2418')) : py > s - 11 ? hex('#1c100c') : hex('#2e1c14')));
  // la cola que se mueve
  { const a = Math.sin(t * 4) * 2; R.linea(X(-18), s - 17, X(-21), s - 11 + rd(a), K); R.pset(X(-21), s - 10 + rd(a), hex('#6a4430')); }
  // la cabeza, el morro claro, el ojo y los cuernos de marfil
  const hc = [[11, -21], [18, -20], [23, -15], [23, -11], [18, -10], [12, -14]].map(([i, j]) => [X(i), s + j + cab]);
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) R.poligono(hc.map(([a, b]) => [a + dx, b + dy]), K);
  R.poligono(hc, hex('#2e1c14')); R.rect(Math.min(X(20), X(23)), s - 13 + cab, Math.max(X(20), X(23)), s - 11 + cab, hex('#8a6a5a')); R.pset(X(17), s - 17 + cab, hex('#f4f0e8')); R.pset(X(21), s - 12 + cab, K);
  for (const [i0, i1] of [[14, 11], [19, 22]]) { R.linea(X(i0), s - 21 + cab, X(i1), s - 25 + cab, K); R.linea(X(i1), s - 25 + cab, X(i1 + (i1 > i0 ? -1 : 1)), s - 28 + cab, K); R.pset(X(i0), s - 22 + cab, hex('#f0e8d0')); R.pset(X(rd((i0 + i1) / 2)), s - 23 + cab, hex('#f0e8d0')); R.pset(X(i1), s - 25 + cab, hex('#fffaf0')); }
  if (o.resopla) for (let k = 0; k < 3; k++) { const u = (t * 2 + k / 3) % 1; aclara(X(25 + u * 6), s - 12 + cab - u * 3, hex('#ffffff'), 0.6 * (1 - u)); }
  return { cuerno: [X(17), s - 24 + cab] };
};
const p10 = (t) => {
  T.ciudad(R, t, { encuadre: 'templo' });
  const ap = tramo(t, P10, @nooses@ - 0.6), rx = lerp(134, 98, ap), ry = lerp(19, 17, ap), lazo = tramo(t, @nooses@ - 0.1, @nooses@ + 0.35), lazo2 = tramo(t, @nooses@ + 0.45, @nooses@ + 0.85);
  const bx = lazo >= 1 ? lerp(166 + 22 * Math.sin((@nooses@ + 0.35) * 1.7), 170, tramo(t, @nooses@ + 0.35, @nooses@ + 1.2)) : 166 + 22 * Math.sin(t * 1.7), bdir = lazo >= 1 ? 1 : Math.cos(t * 1.7) >= 0 ? 1 : -1;
  const reyes = []; for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283 + 0.31, x = rd(166 + Math.cos(a) * rx - 7), s = rd(158 + Math.sin(a) * ry); reyes.push({ k, x, s, a }); }
  const cosas = [...reyes.map((r) => ({ ...r, tipo: 'rey' })), { tipo: 'toro', s: 160 }].sort((a, b) => a.s - b.s);
  let toroR = null; const manos = {};
  for (const c of cosas) {
    if (c.tipo === 'toro') { toroR = toro(bx, 160, t, { dir: bdir, anda: lazo < 1 && ap > 0, cabezaBaja: lazo < 1, resopla: t > @iron@ - 0.5 }); continue; }
    const dir = c.x + 7 < bx ? 1 : -1, def = c.k % 2 ? EL.reyAtlante2AF : EL.reyAtlanteAF, palo = c.k % 3 !== 1, alza = t > @clubs@ - 0.2 && palo;
    const hm = [c.x + 7 + dir * 9, c.s - (alza ? 22 : 15)];
    const r = R.actor(def, c.x, c.s, t, { dir, anda: ap > 0 && ap < 1, sostiene: hm, enfado: t > @hunted@ && lazo < 1 && c.k % 4 === 0, sonrisa: lazo >= 1, pal: { D: [hex('#c8303a'), hex('#2a8ac8'), hex('#3ac86a'), hex('#e8b830'), hex('#a83ac8')][c.k % 5] } });
    const [mx, my] = r.mano; manos[c.k] = [mx, my];
    if (palo) { const w = alza ? Math.sin(t * 6 + c.k) * 1.5 : 0; R.linea(mx, my + 3, rd(mx + dir * (3 + w)), my - 9, K); R.linea(mx + dir, my + 3, rd(mx + dir * (4 + w)), my - 9, K); R.linea(mx, my + 2, rd(mx + dir * (3 + w)), my - 8, hex('#a8784a')); R.disco(rd(mx + dir * (3 + w)), my - 9, 1.6, hex('#6a4428')); }
    else { for (let a = 0; a < 14; a++) { const p = a / 14 * 6.283; R.pset(rd(mx + Math.cos(p) * 3), rd(my + 2 + Math.sin(p) * 2), a % 3 ? hex('#d8b070') : hex('#8a6a40')); } }
  }
  // el lazo vuela hasta los cuernos (sin herir al toro) y queda tenso; luego un segundo lazo
  const [hx, hy] = toroR.cuerno;
  for (const [k, u] of [[4, lazo], [7, lazo2]]) { const m = manos[k]; if (!m || u <= 0) continue; const [mx, my] = m, px = lerp(mx, hx, u), py = lerp(my, hy, u) - Math.sin(u * Math.PI) * 18;
    if (u < 1) { for (let a = 0; a < 16; a++) { const p = a / 16 * 6.283 + t * 9; R.pset(rd(px + Math.cos(p) * 4), rd(py + Math.sin(p) * 2.5), hex('#d8b070')); } }
    else { for (let a = 0; a < 12; a++) { const p = a / 12 * 6.283; R.pset(rd(hx + Math.cos(p) * 4), rd(hy + 3 + Math.sin(p) * 2), hex('#d8b070')); } }
    const ex = u < 1 ? px : hx, ey = u < 1 ? py : hy + 3, n = Math.max(1, rd(Math.hypot(ex - mx, ey - my)));
    for (let i = 0; i <= n; i++) { const f = i / n, sag = u < 1 ? 0 : Math.sin(f * Math.PI) * 2; R.pset(rd(mx + (ex - mx) * f), rd(my + (ey - my) * f + sag), (i & 1) ? hex('#d8b070') : hex('#a8844a')); } }
  T.ciudadDelante(R, t, { encuadre: 'templo' });
};

// ── 11 · INSERTO: la flota zarpa hacia Atenas; el rey de proa, soberbio, señala la costa ──────────────────────
const p11 = (t) => {
  fijo('flCielo', () => { degradado(0, 84, [hex('#3a5a9a'), hex('#6a80b4'), hex('#b8a0b0'), hex('#f0c090'), hex('#fff0c0')]);
    // a la derecha, la ciudad de los anillos: la muralla exterior con torres y, detrás, la colina con el templo
    R.poligono([[196, 84], [214, 66], [240, 56], [268, 52], [300, 54], [320, 58], [320, 84]], hex('#5a6a4a'));
    for (let k = 0; k < 26; k++) { const x = 214 + rd(hh(k, 1, 112) * 100), yb = rd(64 + (x - 260) ** 2 * 0.0035) - 1, w = 4 + rd(hh(k, 2, 112) * 3), h = 3 + rd(hh(k, 3, 112) * 3); if (yb - h < 50 && x > 270) continue; R.rect(x - 1, yb - h - 1, x + w + 1, yb, K); R.rect(x, yb - h, x + w, yb - 1, hh(k, 4, 112) < 0.5 ? hex('#f4ece0') : hex('#e0c8a8')); R.rect(x, yb - h, x + w, yb - h, hex('#b8503a')); }
    for (let x = 200; x < 320; x++) { const yt = rd(64 + (x - 260) ** 2 * 0.0035); for (let y = yt; y < 84; y++) { const pl = (y - yt) % 5 === 0 || ((x + ((y - yt) / 5 | 0) * 3) % 8 === 0); R.pset(x, y, y === yt ? K : pl ? hex('#7a5020') : bay(x, y) < 0.3 ? hex('#c89048') : hex('#b0783a')); } if ((x - 200) % 18 === 0) { R.rect(x - 3, yt - 7, x + 3, yt, K); R.rect(x - 2, yt - 6, x + 2, yt - 1, hex('#c89048')); R.pset(x - 1, yt - 8, K); R.pset(x + 1, yt - 8, K); } }
    for (let x = 200; x < 320; x++) { const yt = rd(64 + (x - 260) ** 2 * 0.0035); R.pset(x, yt + 1, hex('#f0c070')); }
    R.rect(262, 50, 290, 58, K); R.rect(263, 51, 289, 57, hex('#d8dce4')); R.poligono([[260, 50], [276, 42], [292, 50]], K); R.poligono([[262, 49], [276, 44], [290, 49]], hex('#f0c040'));
    // a la izquierda, en el horizonte, la costa de Atenas con su roca
    R.poligono([[0, 84], [0, 78], [14, 76], [26, 72], [34, 70], [44, 72], [56, 78], [72, 84]], hex('#8a7a9a')); R.rect(28, 66, 40, 70, hex('#a898b0')); R.rect(30, 64, 38, 66, hex('#b8a8c0')); });
  nubes(t - P11, [hex('#fff4e0'), hex('#e8c8c0'), hex('#a898b0')], [[31, 30, 30, 62, 2], [32, 170, 28, 48, 4], [33, 90, 46, 36, 6]]);
  // el resplandor rojo de la muralla de oricalco tras la ciudad
  for (let a = 0; a < 60; a++) aclara(220 + hh(a, 1, 111) * 100, 56 + hh(a, 2, 111) * 8, hex('#ff6a3a'), 0.3 + 0.15 * Math.sin(t * 6 + a));
  const at = tramo(t, @athens@ - 0.2, @athens@ + 0.4) * (1 - tramo(t, @athens@ + 1.4, P12)); if (at > 0) destellos(34, 72, 16, t, at, hex('#fff6d0'));
  mar(t, 84, 179, [hex('#e8c8a0'), hex('#8a98b8'), hex('#4a6a9a'), hex('#2a4a7a'), hex('#1a3460')], hex('#fff4d8'));
  bandada(t, 120, 40, -10, 4, hex('#2a2a3e'));
  // la flota: tres barcos lejos, tres a media distancia y la nave del rey delante, todos hacia Atenas (a la izquierda)
  const v = (t - P11);
  for (const [x0, y, s, f] of [[226, 92, 0.22, 0], [262, 95, 0.24, 1], [300, 90, 0.2, 2], [200, 112, 0.42, 3], [262, 118, 0.46, 4], [320, 110, 0.4, 5]]) barco(x0 - v * (6 + s * 18), y, s, t, { dir: -1, vela: [AZUL_AT[0], AZUL_AT[1]], emblema: ORO, fase: f });
  const bx = lerp(214, 156, tramo(t, P11, P12 + 0.3)), [, , cub] = barco(bx, 168, 1.12, t, { dir: -1, vela: [AZUL_AT[0], AZUL_AT[1]], emblema: ORO, casco: hex('#2a2030'), cascoL: hex('#4a3a50'), fase: 6 }, 'atras');
  R.actor(EL.reyAtlanteAF, rd(bx - 40), cub + 3, t, { dir: -1, brazos: t > @arrogant@ - 0.1 && t < @arrogant@ + 1.0, sonrisa: t < @athens@ - 0.3, enfado: t > @conquer@ - 0.4, dedo: t > @athens@ - 0.3 });
  R.actor(EL.reyAtlante2AF, rd(bx - 12), cub + 3, t, { dir: -1, habla: t > @conquer@ && Math.sin(t * 7) > 0, sonrisa: t > @athens@ });
  R.actor(EL.ateniense2AF, rd(bx + 24), cub + 3, t, { dir: -1, sostiene: [rd(bx + 36), cub - 2] }); R.linea(rd(bx + 36), cub - 2, rd(bx + 46), cub + 16, K); R.linea(rd(bx + 37), cub - 2, rd(bx + 47), cub + 16, hex('#b88a50'));
  barco(bx, 168, 1.12, t, { dir: -1, casco: hex('#2a2030'), cascoL: hex('#4a3a50'), fase: 6, franja: hex('#e8b830') }, 'delante');
};

// ── 12 · INSERTO: la tormenta de los dioses; el rayo dorado se alza en la nube y todo queda en vilo ───────────
const N_TORM = [hex('#8a88a8'), hex('#5a5878'), hex('#34324e')];
const rayo = (x0, y0, y1, k, c) => { let x = x0; for (let y = y0; y < y1; y += 6) { const nx = x + rd((hh(k, y, 121) - 0.5) * 14); R.linea(x - 1, y, nx - 1, y + 6, c); R.linea(x, y, nx, y + 6, hex('#ffffff')); R.linea(x + 1, y, nx + 1, y + 6, c); x = nx; } };
const p12 = (t) => {
  const tf = Math.min(t, @speak@ + 0.1);   // en «speak» todo se queda en vilo
  fijo('tormenta', () => degradado(0, 130, [hex('#141228'), hex('#24203e'), hex('#3a3456'), hex('#5a5470')]));
  const jun = tramo(tf, P12, @zeus@);
  for (const [k, xa, xb, y, w] of [[41, -90, 30, 34, 110], [42, 330, 200, 76, 100], [43, -60, 70, 58, 90], [44, 360, 220, 82, 96], [45, 100, 110, 86, 120]]) nube(lerp(xa, xb, jun) + Math.sin(tf * 0.7 + k) * 4, y, w, N_TORM, k);
  // la nube del trono crece en el centro
  const tr = tramo(tf, @zeus@ - 0.8, @speak@); nube(160 - (70 + tr * 50) / 2, 70 - tr * 8, 70 + tr * 50, [hex('#b8b0d0'), hex('#7a7498'), hex('#4a4668')], 46);
  mar(tf, 130, 179, [hex('#3a3a5a'), hex('#2a2a48'), hex('#1a1a34'), hex('#101024')], hex('#c8d0e8'));
  for (let k = 0; k < 40; k++) { const x = rd(hh(k, 1, 131) * 320 + Math.sin(tf * 2 + k) * 4), y = 132 + rd(hh(k, 2, 131) * 46); if (Math.sin(tf * 3 + k * 1.3) > 0.3) { R.pset(x, y, hex('#e8f0ff')); R.pset(x + 1, y, hex('#a8b8d8')); } }
  // la flota, pequeña, cabecea en el mar
  for (let i = 0; i < 5; i++) barco(40 + i * 58 + Math.sin(tf + i) * 3, 150 + (i % 2) * 8 + rd(Math.sin(tf * 2.4 + i) * 1.5), 0.24, tf, { dir: -1, vela: AZUL_AT, fase: i, reflejo: false });
  // la lluvia (se para en el aire en «speak»)
  for (let k = 0; k < 110; k++) { const x = rd((hh(k, 3, 141) * 360 + tf * 40) % 360) - 20, y = rd((hh(k, 4, 141) * 200 + tf * 140) % 200) - 10; if (enAtom(x, y)) continue; R.linea(x, y, x - 2, y + 5, hex('#8a90b8')); }
  // los rayos de «punish»
  for (const [a, x, k] of [[@punish@, 74, 1], [@punish@ + 0.8, 246, 2], [@zeus@ - 0.4, 120, 3]]) { const u = t - a; if (u > 0 && u < 0.22) { rayo(x, 70, 150, k, hex('#c8d8ff')); const B = R.buf; for (let i = 0; i < 57600; i += 2) B[i] = mez(B[i], hex('#e8f0ff'), 0.3 * (1 - u / 0.22)); } }
  // el rayo dorado sube de la nube en «Zeus» y crepita en «about to speak»
  const sube = tramo(t, @zeus@ - 0.2, @zeus@ + 0.5); if (sube > 0) { const by = rd(lerp(88, 36, sube)), bx = 160, cr = t > @zeus@ + 0.5 ? Math.sin(t * 30) : 0;
    for (let a = 0; a < 90; a++) { const p = a / 90 * 6.283, r = 8 + hh(a, 5, 151) * 12; aclara(bx + Math.cos(p) * r, by + 16 + Math.sin(p) * r * 1.6, hex('#ffe070'), 0.35 + 0.1 * cr); }
    const Z = [[bx + 2, by], [bx - 5, by + 14], [bx + 1, by + 14], [bx - 4, by + 32], [bx + 7, by + 12], [bx + 1, by + 12], [bx + 7, by]];
    for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) R.poligono(Z.map(([a, b]) => [a + dx, b + dy]), hex('#6a4a10')); R.poligono(Z, (x, y) => (x < bx ? hex('#fff6b0') : hex('#f0c040')));
    if (t > @zeus@ + 0.5) for (let k = 0; k < 6; k++) { const p = k + rd(t * 12), x = bx + rd(Math.cos(p) * 10), y = by + 14 + rd(Math.sin(p) * 18); R.pset(x, y, hex('#ffffff')); R.pset(x + 1, y, hex('#fff0a0')); } }
};

// ── 13 · INSERTO, GAG 1: la mesa de Platón de noche; moja el cálamo, escribe y se le rompe la punta ───────────
const PARED = [hex('#2a1e22'), hex('#3a2a2a'), hex('#5a3e32'), hex('#7a563e'), hex('#9a6e48')];
const anfora = (x, yb, c1, c2) => { const pr = [[x - 2, yb - 18], [x + 2, yb - 18], [x + 2, yb - 15], [x + 5, yb - 12], [x + 6, yb - 6], [x + 3, yb - 1], [x + 1, yb], [x - 1, yb], [x - 3, yb - 1], [x - 6, yb - 6], [x - 5, yb - 12], [x - 2, yb - 15]];
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) R.poligono(pr.map(([a, b]) => [a + dx, b + dy]), K); R.poligono(pr, (X, Y) => (Y > yb - 11 && Y < yb - 7 ? c2 : X < x - 2 ? mez(c1, hex('#ffffff'), 0.25) : c1)); R.linea(x - 5, yb - 10, x + 5, yb - 10, c2); R.pset(x - 3, yb - 8, c1); R.pset(x + 2, yb - 8, c1);
  R.linea(x - 3, yb - 16, x - 6, yb - 11, K); R.linea(x + 3, yb - 16, x + 6, yb - 11, K); };
const platonFijo = () => {
  // la pared encalada de noche, tibia cerca de la lámpara (x 34, y 104) y en sombra lejos de ella
  for (let y = 0; y < 100; y++) for (let x = 0; x < 320; x++) { const l = Math.max(0, 1 - Math.hypot((x - 40) / 190, (y - 104) / 130)), g = l * 3.6 + (hh(x >> 1, y >> 1, 161) - 0.5) * 0.5; let c = PARED[Math.max(0, Math.min(4, Math.floor(g + bay(x, y) * 0.9)))]; if (y > 82 && y < 98) c = mez(c, hex('#6a2018'), 0.55); if (y === 82 || y === 97) c = K; R.pset(x, y, c); }
  for (let x = 2; x < 318; x += 12) { R.linea(x, 88, x + 4, 88, hex('#c8a060')); R.linea(x + 4, 88, x + 4, 92, hex('#c8a060')); R.linea(x + 4, 92, x + 8, 92, hex('#c8a060')); }
  // la ventana de noche: estrellas, la luna creciente y las ramas del olivo
  R.rect(110, 24, 170, 70, K); R.rect(111, 25, 169, 69, hex('#6a4a2a')); degradado(28, 66, [hex('#0e1430'), hex('#1a2448'), hex('#2a3460')], 114, 166);
  for (let k = 0; k < 22; k++) R.pset(114 + rd(hh(k, 1, 163) * 52), 28 + rd(hh(k, 2, 163) * 30), hh(k, 3, 163) < 0.5 ? hex('#ffffff') : hex('#a8b0d0'));
  R.disco(152, 38, 6, hex('#f8f0c8')); R.disco(155, 36, 6, hex('#1a2448'));
  for (let k = 0; k < 18; k++) { const x = 114 + rd(hh(k, 4, 163) * 52), y = 50 + rd(hh(k, 5, 163) * 16); R.disco(x, y, 2.4, hex('#0a0e18')); } R.linea(114, 64, 140, 54, hex('#0a0e18'));
  R.rect(139, 25, 141, 69, hex('#6a4a2a')); R.rect(111, 46, 169, 47, hex('#6a4a2a')); R.rect(106, 70, 174, 73, K); R.rect(107, 71, 173, 72, hex('#8a6a40'));
  // el manto colgado de un clavo a la izquierda y la repisa con ánforas y un cesto de rollos a la derecha
  R.disco(24, 26, 1.5, K); R.poligono([[16, 28], [32, 28], [36, 74], [30, 70], [24, 76], [18, 70], [12, 74]], K); R.poligono([[17, 29], [31, 29], [34, 72], [30, 68], [24, 73], [18, 68], [14, 72]], (x, y) => ((x + rd(y * 0.15)) % 6 < 2 ? hex('#c8b890') : hex('#e8dcc0'))); R.linea(15, 66, 35, 66, hex('#2a5aa8'));
  R.rect(194, 62, 262, 65, K); R.rect(195, 62, 261, 63, hex('#8a6a40')); for (const x of [198, 256]) { R.rect(x, 65, x + 2, 70, K); }
  anfora(206, 61, hex('#b8603a'), hex('#2a1a14')); anfora(224, 61, hex('#c87040'), hex('#2a1a14'));
  R.rect(236, 50, 258, 61, K); R.rect(237, 51, 257, 60, hex('#a8803a')); for (let x = 238; x < 257; x += 3) R.linea(x, 51, x, 60, hex('#7a5a28')); for (const x of [240, 246, 252]) { R.disco(x, 49, 2.5, K); R.disco(x, 49, 1.6, hex('#e8d8a8')); }
  // la mesa de madera, con tablas, veta y la luz de la lámpara; el canto y el suelo
  for (let y = 100; y < 180; y++) for (let x = 0; x < 320; x++) { if (y < 166) { const l = Math.max(0, 1 - Math.hypot((x - 40) / 220, (y - 108) / 90)), v = Math.sin(x * 0.09 + Math.sin(y * 0.4) * 2), tabla = (y - 100) % 16 === 0; let c = v > 0.85 ? hex('#6a4024') : bay(x, y) < l * 0.9 ? hex('#a8703e') : hex('#8a5a32'); if (tabla) c = hex('#4a2a18'); R.pset(x, y, c); }
    else if (y < 172) R.pset(x, y, y === 166 ? hex('#c89050') : y === 171 ? K : hex('#6a4024')); else R.pset(x, y, bay(x, y) < 0.5 ? hex('#1e1416') : hex('#2a1c1a')); }
  // el rollo abierto con sus cilindros y cinco columnas de renglones (trazos, nunca letras); la sexta, empezada
  R.rect(66, 120, 252, 162, K); for (let y = 121; y < 162; y++) for (let x = 67; x < 252; x++) R.pset(x, y, bay(x, y) < 0.08 ? hex('#d8c898') : hex('#ead9b0'));
  for (const x0 of [60, 252]) { R.rect(x0, 116, x0 + 7, 166, K); R.rect(x0 + 1, 117, x0 + 6, 165, hex('#8a5a30')); R.rect(x0 + 2, 117, x0 + 3, 165, hex('#b88a50')); R.rect(x0 - 1, 114, x0 + 8, 117, K); R.rect(x0 - 1, 165, x0 + 8, 168, K); }
  for (let c = 0; c < 6; c++) for (let r = 0; r < (c === 5 ? 4 : 7); r++) { const x0 = 72 + c * 30, y = 127 + r * 5, n = 23 - (r === 6 ? 9 : 0); for (let i = 0; i < n; i++) R.pset(x0 + i, y + (Math.sin(i * 1.3 + r + c) > 0.5 ? -1 : 0), hex('#2a2018')); }
  // las tablillas de cera apiladas a la derecha
  for (let k = 0; k < 3; k++) { const y = 104 + k * 4; R.rect(268 - k, y, 312 - k, y + 4, K); R.rect(269 - k, y + 1, 311 - k, y + 3, hex('#7a5232')); R.rect(271 - k, y + 1, 309 - k, y + 2, hex('#3a2a1a')); }
};
const tintero = (x, y) => { R.rect(x - 7, y - 10, x + 7, y, K); R.rect(x - 6, y - 9, x + 6, y - 1, hex('#2a5a8a')); R.rect(x - 6, y - 9, x - 4, y - 1, hex('#5a8ac0')); R.rect(x - 4, y - 12, x + 4, y - 10, K); R.rect(x - 3, y - 11, x + 3, y - 11, hex('#141018')); sombra(x, y + 1, 9, 0.3); };
const p13 = (t) => {
  fijo('platon', platonFijo);
  // el olivo de la ventana se mece; las motas de polvo flotan en la luz
  for (let k = 0; k < 8; k++) { const x = 118 + k * 6 + rd(Math.sin(t * 1.3 + k) * 1.5), y = 52 + (k % 3) * 4; R.pset(x, y, hex('#0a0e18')); R.pset(x + 1, y - 1, hex('#0a0e18')); }
  for (let k = 0; k < 14; k++) { const x = 40 + hh(k, 1, 171) * 160 + Math.sin(t * 0.6 + k) * 6, y = 30 + hh(k, 2, 171) * 70 + Math.sin(t * 0.9 + k * 2) * 4; aclara(x, y, hex('#ffe0a0'), 0.5); }
  lamparaAceite(50, 112, t);
  tintero(286, 160);
  // el renglón que escribe: llega a la mitad y se corta con un borrón en «breaks off»
  const esc = tramo(t, @story2@ + 0.35, @breaks@ + 0.05), y5 = 147; for (let i = 0; i < rd(esc * 12); i++) R.pset(222 + i, y5 + (Math.sin(i * 1.3 + 9) > 0.5 ? -1 : 0), hex('#2a2018'));
  if (t > @breaks@) { R.disco(235, y5, 1.6, hex('#1a1410')); R.pset(237, y5 + 2, hex('#1a1410')); }
  // el gato de la casa, sentado en la mesa: mira; en «middle» da un zarpazo a la punta rota que ha caído a su lado
  T.gato(R, 290, 132, t);
  const punta = t > @breaks@ + 0.6, zarpa = t > @middle@ && t < @sentence@ + 0.8 && Math.sin(t * 10) > 0, px = punta ? rd(272 - tramo(t, @middle@, @sentence@ + 0.5) * 8) : 0;
  if (punta) { R.linea(px, 136, px + 3, 134, K); R.pset(px + 1, 135, hex('#c8a070')); R.pset(px + 2, 134, hex('#c8a070')); }
  if (zarpa) { R.rect(px + 6, 130, px + 10, 133, K); R.rect(px + 7, 131, px + 9, 132, hex('#d8a860')); }
  // la mano de Platón: moja, escribe, se le rompe la punta, se queda mirándolo y lo deja en la mesa
  const ks = [[P13, 300, 148], [P13 + 0.15, 290, 152], [P13 + 0.3, 290, 144], [@story2@ + 0.35, 238, 142], [@breaks@, 250, 143], [@breaks@ + 0.2, 252, 134], [@plato2@, 252, 132], [@never@ + 0.2, 232, 162], [@finished@ + 0.1, 232, 162], [@finished@ + 0.8, 300, 200]];
  const [wx, wy0] = ruta(t, ks), wy = wy0 + (t > @breaks@ + 0.3 && t < @plato2@ ? rd(Math.sin(t * 22) * 0.6) : 0), suelta = t > @never@ + 0.2;
  if (suelta) { R.linea(206, 170, 230, 164, K); R.linea(206, 169, 230, 163, hex('#c8a070')); R.pset(206, 170, hex('#8a6a40')); }
  if (wy < 190) { if (!suelta) T.c_gagAF(R, wx - 9, wy, t, { tipo: 'pluma', suelta: true, escala: 2, dir: -1, moja: tramo(t, P13 + 0.15, P13 + 0.4), rota: tramo(t, @breaks@, @breaks@ + 0.7) });
    brazoAbajo(wx, wy, '#f2ecda', -1, 1); }
};

// ── 14 · PAUSA, el estudio: Atom traza en la pizarra la línea del tiempo hacia muy atrás ──────────────────────
const TIZA = hex('#e8f0e0'), TIZA2 = hex('#b8c8b0'), TIZAR = hex('#ff7a6a'), TIZAV = hex('#8ae07a');
// un trazo de tiza por una lista de puntos, dibujado hasta u (0–1), con su doble línea de grano
const tiza = (pts, u, c = TIZA, g = 2) => { const n = pts.length - 1, m = u * n; for (let i = 0; i < n; i++) { if (m <= i) break; const f = Math.min(1, m - i), [x0, y0] = pts[i], [x1, y1] = pts[i + 1], xe = x0 + (x1 - x0) * f, ye = y0 + (y1 - y0) * f;
  for (let a = 0; a < g; a++) R.linea(rd(x0 + a * 0.5), rd(y0 + a), rd(xe + a * 0.5), rd(ye + a), a ? TIZA2 : c); } };
const rolloTiza = (x, y, u) => { tiza([[x - 6, y - 3], [x + 6, y - 3], [x + 6, y + 4], [x - 6, y + 4], [x - 6, y - 3]], u); tiza([[x - 8, y - 4], [x - 8, y + 5]], cl(u * 2 - 1)); tiza([[x + 8, y - 4], [x + 8, y + 5]], cl(u * 2 - 1)); if (u > 0.8) for (let i = -4; i <= 3; i += 2) R.linea(x + i, y - 1, x + i, y + 2, TIZA2); };
const p14 = (t) => {
  T.estudio(R, t, { sin: ['cerebro', 'cesta'], pizarra: () => {
    rolloTiza(186, 62, tramo(t, @numbers@ + 0.3, @tale@));
    const u = tramo(t, @nine2@, @years2@ + 0.5), xe = lerp(178, 122, u);
    if (u > 0) { tiza([[178, 76], [xe, 76]], 1); for (let x = 174; x > xe; x -= 7) R.linea(rd(x), 77, rd(x), 80, TIZA2); }
    if (u >= 1) { tiza([[128, 72], [121, 76], [128, 80]], 1); }
    const q = tramo(t, @years2@ + 0.5, @plato3@ + 0.1); if (q > 0) tiza([[186, 70], [186, 84]], q, TIZAR);
    if (t > @plato3@ + 0.3) R.icono('?', 122, 54, TIZA, hex('#2c4a3a'), 2);
  } });
  T.c_pecera(R, 245, 134, t, { escala: 0.8, hunde: 0.1 });
  const pz = tramo(t, P14, P14 + 0.18) * (1 - tramo(t, P14 + 0.75, P14 + 1.15)); if (pz > 0) T.AT.pausa(R, pz, pz > 0.5);
  const a = tramo(t, P14 + 0.2, @numbers@ + 0.1), b = tramo(t, @nine2@, @years2@ + 0.5), ax = b > 0 ? lerp(204, 142, b) : lerp(300, 204, a);
  const pose = (a > 0 && a < 1) || (b > 0 && b < 1) ? 'camina' : t > @plato3@ - 0.2 ? 'senala' : t > @numbers@ && t < @tale@ + 0.2 ? 'senala' : 'sostiene';
  const dir = t > @plato3@ - 0.2 ? 1 : -1, ra = T.AT.atom(R, ax, 160, t, { dir, pose, cara: t > @plato3@ + 0.4 ? 'sonrisa' : t > @tale@ - 0.2 && t < @tale@ + 0.6 ? 'guino' : 'normal' });
  if (pose === 'sostiene' || pose === 'camina') { const [mx, my] = ra.mano; R.rect(mx - 1, my - 2, mx + 1, my, K); R.pset(mx, my - 1, TIZA); }
  T.estudioDelante(R, t, {});
};

// ── 15 · INSERTO, la pizarra de cerca: una ciudad (tachada), una aldea (sí), una canoa y una balsa ────────────
const pizarraFija = () => {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, ladrillo(x, y, 191));
  R.rect(8, 20, 274, 150, K); R.rect(9, 21, 273, 149, hex('#8a5a30')); R.rect(9, 21, 273, 22, hex('#b88a50')); R.rect(10, 147, 272, 149, hex('#5a3a1a'));
  for (let y = 26; y <= 144; y++) for (let x = 14; x <= 268; x++) { let c = hh(x, y, 192) < 0.08 ? hex('#2c4a3a') : hex('#2a4636'); const sw = Math.sin(x * 0.05 + Math.sin(y * 0.11) * 2 + y * 0.02); if (Math.abs(sw - 0.5) < 0.1 && hh(x >> 1, y, 193) < 0.5) c = hex('#34544a'); R.pset(x, y, c); }
  // la repisa con tizas y el borrador; el zócalo de madera
  R.rect(4, 150, 278, 156, K); R.rect(5, 151, 277, 155, hex('#9a6a3a')); R.rect(5, 151, 277, 151, hex('#c89a60'));
  for (const [x, c] of [[40, '#f4f4ec'], [48, '#f0e060'], [230, '#ff8a7a'], [238, '#f4f4ec']]) { R.rect(x, 147, x + 6, 150, K); R.rect(x + 1, 148, x + 5, 149, hex(c)); }
  R.rect(120, 144, 142, 150, K); R.rect(121, 145, 141, 147, hex('#5a3a2a')); R.rect(121, 148, 141, 149, hex('#d8d0c0'));
  for (let y = 156; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y === 156 ? K : (x % 64 === 0 || y === 177) ? hex('#3a2416') : (x % 64 > 4 && x % 64 < 60 && y > 160 && y < 174) ? (bay(x, y) < 0.3 ? hex('#6a4228') : hex('#7a4e30')) : hex('#5a3820'));
  // lo de la otra vez, borrado a medias: la línea del tiempo arriba con el rollo
  for (let x = 24; x < 250; x++) if (hh(x, 1, 194) < 0.7) R.pset(x, 34, hex('#7a9a88')); R.linea(24, 34, 30, 31, hex('#7a9a88')); R.linea(24, 34, 30, 37, hex('#7a9a88')); R.rect(246, 30, 256, 38, hex('#7a9a88')); R.rect(247, 31, 255, 37, hex('#2a4636'));
};
const CIUDAD = [[[30, 104], [86, 104]], [[34, 104], [34, 82], [42, 82], [42, 104]], [[34, 82], [34, 79], [36, 79], [36, 82]], [[40, 82], [40, 79], [42, 79], [42, 82]], [[54, 104], [54, 74], [66, 74], [66, 104]], [[52, 74], [60, 64], [68, 74]], [[76, 104], [76, 86], [84, 86], [84, 104]], [[78, 86], [78, 83], [82, 83], [82, 86]], [[58, 104], [58, 96], [62, 96], [62, 104]]];
const ALDEA = [[[114, 106], [114, 94], [134, 94], [134, 106]], [[110, 95], [124, 78], [138, 95]], [[122, 106], [122, 99], [126, 99], [126, 106]], [[146, 106], [146, 96], [162, 96], [162, 106]], [[143, 97], [154, 84], [165, 97]], [[154, 82], [151, 76], [156, 72], [152, 66]], [[104, 108], [172, 108]]];
const BARCAS = [[[196, 90], [200, 96], [246, 96], [252, 90]], [[198, 92], [250, 92]], [[212, 90], [216, 82]], [[200, 114], [248, 114]], [[200, 118], [248, 118]], [[200, 122], [248, 122]], [[206, 112], [206, 124]], [[242, 112], [242, 124]]];
const dibuja = (lista, u, c) => { const n = lista.length; for (let i = 0; i < n; i++) { const v = cl(u * n - i); if (v > 0) tiza(lista[i], v, c); } };
const p15 = (t) => {
  fijo('pizarra', pizarraFija);
  // el reloj de la pared de la derecha
  { const cx = 296, cy = 96; R.disco(cx, cy, 11, K); R.disco(cx, cy, 10, hex('#7a5232')); R.disco(cx, cy, 8, hex('#f4ecd8')); for (let k = 0; k < 12; k++) R.pset(rd(cx + Math.cos(k / 12 * 6.283) * 7), rd(cy + Math.sin(k / 12 * 6.283) * 7), K); const a = t * 0.8, b = t * 0.07; R.linea(cx, cy, rd(cx + Math.cos(a) * 6), rd(cy + Math.sin(a) * 6), hex('#c83a2a')); R.linea(cx, cy, rd(cx + Math.cos(b) * 4), rd(cy + Math.sin(b) * 4), K); }
  R.recorte([14, 26, 268, 144]);
  const uc = tramo(t, P15 + 0.05, @city2@ + 0.2), ua = tramo(t, @villages@ - 0.5, @villages@ + 0.2), ub = tramo(t, @boats@ - 0.2, P16 - 0.05);
  dibuja(CIUDAD, uc, TIZA); dibuja(ALDEA, ua, TIZA); dibuja(BARCAS, ub, TIZA);
  const x1 = tramo(t, @world@ - 0.25, @world@), x2 = tramo(t, @world@, @world@ + 0.25); if (x1 > 0) tiza([[26, 66], [90, 108]], x1, TIZAR, 3); if (x2 > 0) tiza([[90, 66], [26, 108]], x2, TIZAR, 3);
  R.recorte(null);
  if (t > @villages@ + 0.25) T.visto(R, 166, 66, 2);
  // Atom, al doble, anda por la repisa con la tiza y dibuja; el polvo de tiza cae
  const ax = t < @world@ + 0.3 ? 98 : t < @villages@ - 0.5 ? lerp(98, 186, tramo(t, @world@ + 0.3, @villages@ - 0.5)) : t < @boats@ - 0.25 ? 186 : lerp(186, 262, tramo(t, @boats@ - 0.25, @boats@ + 0.25));
  const anda = (t > @world@ + 0.3 && t < @villages@ - 0.5) || (t > @boats@ - 0.25 && t < @boats@ + 0.25), dibujando = (t < @city2@ + 0.2) || (t > @villages@ - 0.5 && t < @villages@ + 0.2) || t > @boats@ + 0.25 || (t > @world@ - 0.25 && t < @world@ + 0.25);
  const ra = T.AT.atom(R, ax, 151, t, { s: 2, dir: anda ? 1 : -1, pose: anda ? 'camina' : dibujando ? 'senala' : 'sostiene', cara: t > @world@ - 0.2 && t < @world@ + 0.6 ? 'sorpresa' : t > @villages@ ? 'sonrisa' : 'normal' });
  if (dibujando) for (let k = 0; k < 5; k++) { const u = (t * 1.3 + k / 5) % 1; R.pset(rd(ra.mano[0] + Math.sin(k * 7) * 3), rd(ra.mano[1] + u * 24), u < 0.6 ? TIZA2 : hex('#7a8a7a')); }
};

// ── 16 · INSERTO: la aldea del lago: la canoa, la balsa y el hacha de piedra ──────────────────────────────────
const choza = (x, yb, w) => { const h = rd(w * 0.55); R.rect(x - w / 2 - 1, yb - h, x + w / 2 + 1, yb, K); for (let y = yb - h + 1; y < yb; y++) for (let i = -w / 2; i <= w / 2; i++) R.pset(rd(x + i), y, (rd(i) & 2) ? hex('#8a6a42') : hex('#a07a4a'));
  R.rect(x - 3, yb - 9, x + 3, yb - 1, K); R.rect(x - 2, yb - 8, x + 2, yb - 1, hex('#2a1a10'));
  const tp = [[x - w / 2 - 5, yb - h + 1], [x, yb - h - w * 0.75], [x + w / 2 + 5, yb - h + 1]]; R.poligono(tp.map(([a, b]) => [a, b - 1]), K); R.poligono(tp, (X, Y) => ((X + Y * 2) % 5 === 0 ? hex('#a8883a') : X < x - 2 ? hex('#e8c870') : hex('#d0b058'))); R.linea(rd(x), rd(yb - h - w * 0.75) - 3, rd(x) + 1, rd(yb - h - w * 0.75), hex('#6a4a2a')); };
const aldeaFija = () => {
  degradado(0, 66, [hex('#5a8ad0'), hex('#8ab4e0'), hex('#c8dcec'), hex('#f4eedc')]);
  R.poligono([[0, 70], [30, 58], [70, 62], [110, 52], [160, 60], [210, 50], [260, 58], [300, 56], [320, 60], [320, 78], [0, 78]], (x, y) => (bay(x, y) < 0.5 ? hex('#7a9ab0') : hex('#8aa8b8')));
  R.poligono([[0, 78], [40, 68], [90, 72], [140, 66], [200, 72], [250, 64], [320, 70], [320, 80], [0, 80]], (x, y) => (bay(x, y) < 0.4 ? hex('#4a7a5a') : hex('#5a8a62')));
  degradado(80, 136, [hex('#9ac0d8'), hex('#6a98b8'), hex('#4a7898')]);
  for (let y = 132; y < 180; y++) for (let x = 0; x < 320; x++) { const v = hh(x >> 1, y >> 1, 201); let c = y < 136 + Math.sin(x * 0.07) * 2 ? hex('#c8b890') : bay(x, y) < 0.45 ? hex('#5a8a3a') : hex('#6a9a42'); if (v < 0.05) c = hex('#8a8070'); if (v > 0.93) c = hex('#3a6a2a'); R.pset(x, y, c); }
  // el sendero de tierra de las chozas al agua, con huellas y piedras
  for (let y = 146; y < 180; y++) { const xc = 76 + (y - 146) * 2.2 + Math.sin(y * 0.2) * 3, w = 6 + (y - 146) * 0.25; for (let x = rd(xc - w); x <= rd(xc + w); x++) R.pset(x, y, bay(x, y) < 0.3 ? hex('#a88a5a') : hex('#b89a68')); }
  for (let k = 0; k < 16; k++) { const y = 150 + rd(hh(k, 1, 203) * 28), x = rd(76 + (y - 146) * 2.2 + (hh(k, 2, 203) - 0.5) * 10); R.pset(x, y, hex('#8a6a40')); }
  for (const [x, w] of [[30, 30], [76, 34], [120, 26]]) choza(x, 146, w);
  // las vasijas de barro, el montón de leña, unas redes tendidas en dos palos y una canoa varada en la orilla
  for (const [x, y, c] of [[16, 164, '#a8603a'], [26, 166, '#8a4a2a'], [36, 162, '#b8703e']]) { R.disco(x, y - 4, 5, K); R.disco(x, y - 4, 4, hex(c)); R.rect(x - 2, y - 10, x + 2, y - 8, K); R.rect(x - 1, y - 9, x + 1, y - 9, hex(c)); R.pset(x - 2, y - 6, hex('#e8b080')); sombra(x, y + 1, 5, 0.3); }
  for (let k = 0; k < 6; k++) { const y = 168 - (k % 3) * 3, x0 = 100 + (k > 2 ? 3 : 0); R.rect(x0, y, x0 + 18, y + 2, K); R.rect(x0 + 1, y + 1, x0 + 17, y + 1, k % 2 ? hex('#8a5a30') : hex('#a8703a')); R.disco(x0 + 18, y + 1, 1.5, hex('#d8b080')); }
  R.rect(276, 112, 277, 146, K); R.rect(312, 112, 313, 146, K); for (let y = 114; y < 140; y += 3) for (let x = 278; x < 312; x += 3) { R.pset(x, y, hex('#c8b890')); R.pset(x + 1, y + 1, hex('#a89870')); }
  R.rect(232, 152, 272, 158, K); R.rect(233, 153, 271, 157, hex('#6a4024')); R.rect(233, 153, 271, 153, hex('#9a6a3a')); R.rect(236, 154, 268, 155, hex('#3a2010')); sombra(252, 159, 20, 0.35);
  for (let k = 0; k < 50; k++) { const x = rd(hh(k, 1, 204) * 320), y = 150 + rd(hh(k, 2, 204) * 30); if (Math.abs(x - (76 + (y - 146) * 2.2)) < 10) continue; const c = [hex('#f0e060'), hex('#e87aa0'), hex('#ffffff'), hex('#8a8a90')][k % 4]; R.pset(x, y, c); if (k % 4 === 3) R.pset(x + 1, y, hex('#6a6a70')); }
  for (let k = 0; k < 24; k++) { const x = 150 + rd(hh(k, 3, 204) * 120), y = 136 + rd(hh(k, 4, 204) * 3); if (x > 228 && x < 276) continue; R.linea(x, y, x + 1, y - 8 - rd(hh(k, 5, 204) * 4), hex('#4a6a2a')); R.pset(x + 1, y - 9, hex('#7a5a2a')); }
  // el secadero de pescado y la hoguera con sus piedras
  R.rect(160, 120, 161, 150, K); R.rect(186, 120, 187, 150, K); R.rect(158, 121, 189, 122, hex('#6a4a2a')); for (let k = 0; k < 4; k++) { const x = 165 + k * 6; R.linea(x, 122, x, 126, K); R.rect(x - 1, 126, x + 1, 133, hex('#a8b0b8')); R.pset(x, 127, hex('#e8ecf0')); }
  for (let a = 0; a < 8; a++) R.disco(rd(140 + Math.cos(a / 8 * 6.283) * 7), rd(166 + Math.sin(a / 8 * 6.283) * 3), 1.6, hex('#7a7a80'));
  for (let k = 0; k < 30; k++) { const x = 4 + rd(hh(k, 1, 202) * 310), y = 134 + rd(hh(k, 2, 202) * 6); if (x > 150 && x < 270) continue; R.linea(x, y, x + 1, y - 7 - rd(hh(k, 3, 202) * 5), hex('#5a7a3a')); }
};
const p16 = (t) => {
  fijo('aldea', aldeaFija);
  nubes(t - P16, [hex('#ffffff'), hex('#e0e8f0'), hex('#b0c0d0')], [[51, 20, 30, 54, 3], [52, 180, 26, 40, 5], [53, 240, 16, 46, 2]]);
  for (let k = 0; k < 50; k++) { const y = 82 + rd(hh(k, 1, 211) * 50), x = rd((hh(k, 2, 211) * 340 + t * (3 + hh(k, 3, 211) * 4)) % 340) - 10, w = 3 + rd(hh(k, 4, 211) * 6); for (let i = 0; i < w; i++) R.pset(x + i, y, Math.sin(t * 2 + k) > 0 ? hex('#d8ecf8') : hex('#8ab0c8')); }
  bandada(t, 80, 24, 7, 3, hex('#2a3a4a'));
  // el humo de la hoguera y de las chozas
  for (const [x0, y0] of [[140, 162], [76, 108]]) for (let k = 0; k < 9; k++) { const u = ((t * 0.3 + k / 9) % 1); aclara(x0 + Math.sin(t + k) * 2 + u * 10, y0 - u * 40, hex('#e8e8ec'), 0.55 * (1 - u)); aclara(x0 + 1 + u * 10, y0 - u * 40, hex('#d0d0d8'), 0.4 * (1 - u)); }
  { const f = Math.sin(t * 15); R.pset(140, 163, hex('#ffb040')); R.pset(139, 164, hex('#ff7020')); R.pset(141, 164 - (f > 0 ? 1 : 0), hex('#ffe070')); R.pset(140, 161 + (f > 0 ? 1 : 0), hex('#fff0a0')); }
  // la canoa: un tronco vaciado; el remero rema
  const cx = lerp(150, 262, tramo(t, P16, P17 + 0.4)), ry = 108, rm = Math.sin(t * 4);
  const rc = R.actor(EL.cazadorGB, rd(cx - 4), ry + 2, t, { dir: 1, sostiene: [rd(cx + 10), ry - 10] }); const [pmx, pmy] = rc.mano; R.linea(pmx, pmy - 4, rd(pmx + 3 + rm * 4), ry + 6, K); R.linea(pmx + 1, pmy - 4, rd(pmx + 4 + rm * 4), ry + 6, hex('#a8784a')); R.rect(rd(pmx + 2 + rm * 4), ry + 5, rd(pmx + 5 + rm * 4), ry + 7, hex('#8a5a34'));
  R.rect(rd(cx) - 16, ry - 2, rd(cx) + 20, ry + 2, K); R.rect(rd(cx) - 15, ry - 1, rd(cx) + 19, ry + 1, hex('#7a4a2a')); R.rect(rd(cx) - 15, ry - 1, rd(cx) + 19, ry - 1, hex('#a8703a')); R.rect(rd(cx) - 17, ry - 3, rd(cx) - 14, ry, K); R.rect(rd(cx) + 19, ry - 3, rd(cx) + 22, ry, K);
  for (let i = -14; i < 18; i += 2) aclara(rd(cx) + i, ry + 3, K, 0.3);
  // la balsa: troncos atados; la cazadora empuja con la pértiga
  const bx = lerp(296, 230, tramo(t, P16, P17 + 0.4)), by = 126, rp = R.actor(EL.cazadora2GB, rd(bx - 6), by + 1, t, { dir: -1, sostiene: [rd(bx - 10), by - 12] }), [qx, qy] = rp.mano;
  R.linea(qx, qy - 8, qx - 8 - rd(Math.sin(t * 2) * 2), by + 9, K); R.linea(qx + 1, qy - 8, qx - 7 - rd(Math.sin(t * 2) * 2), by + 9, hex('#c8a070'));
  for (let k = 0; k < 5; k++) { const y = by - 2 + k; R.rect(rd(bx) - 16, y, rd(bx) + 16, y, k % 2 ? hex('#6a4a2a') : hex('#8a6a3a')); } R.rect(rd(bx) - 17, by - 3, rd(bx) - 16, by + 3, K); R.rect(rd(bx) + 16, by - 3, rd(bx) + 17, by + 3, K); R.linea(rd(bx) - 10, by - 3, rd(bx) - 10, by + 3, hex('#3a2a1a')); R.linea(rd(bx) + 10, by - 3, rd(bx) + 10, by + 3, hex('#3a2a1a'));
  // el tallador del hacha de piedra: golpea, y en «bronze» la alza y la mira (aún faltan miles de años)
  const alza = t > @bronze2@ - 0.1 && t < @away@ + 0.4, golpe = !alza && Math.sin(t * 9) > 0.3;
  const rt = R.actor(EL.cazador2GB, 206, 168, t, { dir: -1, sostiene: alza ? [204, 136] : [200, golpe ? 150 : 146], sorpresa: alza && t < @thousands@ + 0.6, triste: t > @away@ });
  { const [hx, hy] = rt.mano; R.linea(hx, hy + 2, hx - 2, hy - 7, K); R.linea(hx + 1, hy + 2, hx - 1, hy - 7, hex('#8a6a40')); R.poligono([[hx - 6, hy - 9], [hx + 1, hy - 10], [hx + 1, hy - 5], [hx - 5, hy - 5]], K); R.poligono([[hx - 5, hy - 9], [hx, hy - 9], [hx, hy - 6], [hx - 4, hy - 6]], hex('#8a8a94')); R.pset(hx - 4, hy - 8, hex('#c8c8d0')); }
  if (alza && t > @thousands@) R.icono('?', 210, 124, hex('#ffd040'), K, 1);
  R.actor(EL.ninoGB, rd(lerp(290, 244, tramo(t, P16 + 0.5, P17))), 172, t, { dir: -1, anda: t < P17, sonrisa: true });
  if (t > @bronze2@ - 0.1 && t < @bronze2@ + 0.2) for (let k = 0; k < 4; k++) R.pset(196 + k * 2, 146 - k, hex('#fff0a0'));
};

// ── 17 · INSERTO: el «Atlántico» de una tina de zinc entre América y África de cartón; la isla no cabe ────────
// pared de ladrillo con juntas que se calman en la esquina de Atom (sin parches)
const ladrillo = (x, y, k) => { const fila = y >> 3, of = (fila % 2) * 8, junta = (y & 7) === 7 || ((x + of) & 15) === 15, calma = Math.max(0, Math.min(1, (Math.hypot(Math.max(0, 296 - x), Math.max(0, y - 22)) - 10) / 40));
  const base = bay(x, y) < 0.25 + hh(x >> 4, fila, k) * 0.3 ? hex('#7a4030') : hex('#8a4e38'); return junta ? mez(base, hex('#4a2a20'), 0.2 + 0.8 * calma) : (calma < 1 && bay(x, y) < 0.5 ? hex('#824634') : base); };
const AMER = [[[58, 60], [76, 54], [98, 56], [104, 64], [94, 74], [86, 82], [80, 80], [70, 74], [60, 68]], [[83, 79], [88, 79], [93, 89], [87, 91]], [[88, 88], [100, 90], [106, 98], [100, 108], [92, 118], [88, 118], [86, 104], [84, 94]]];
const AFRI = [[[186, 50], [200, 46], [214, 48], [218, 56], [208, 62], [196, 64], [188, 60]], [[184, 68], [204, 66], [220, 72], [228, 86], [222, 100], [212, 114], [204, 118], [198, 104], [190, 92], [182, 82]]];
const tinaFija = () => {
  for (let y = 0; y < 98; y++) for (let x = 0; x < 320; x++) R.pset(x, y, ladrillo(x, y, 221));
  // el radiador, el zócalo y el suelo de tablas con la alfombra
  R.rect(24, 52, 72, 96, K); for (let x = 25; x < 72; x++) for (let y = 53; y < 96; y++) R.pset(x, y, (x - 25) % 6 < 1 ? hex('#5a5a62') : (x - 25) % 6 < 2 ? hex('#c8c8d0') : hex('#9a9aa4')); R.rect(22, 50, 74, 53, K); R.rect(23, 51, 73, 52, hex('#b8b8c0'));
  R.rect(0, 96, 319, 101, K); R.rect(0, 97, 319, 100, hex('#5a3a22'));
  for (let y = 101; y < 180; y++) for (let x = 0; x < 320; x++) { const tabla = Math.floor((x - 160) / (24 + (y - 100) * 0.35)), v = hh(tabla, rd(y / 9), 225); let c = bay(x, y) < 0.3 ? hex('#6a4228') : hex('#7a4e2e'); if (Math.abs(((x - 160) / (24 + (y - 100) * 0.35)) - tabla) < 0.04) c = hex('#3a2414'); if (v < 0.1) c = hex('#5a3820');
    if (y > 150 && x > 200) c = ((x >> 3) + (y >> 3)) % 2 ? hex('#8a2a2a') : hex('#a8803a'); if (y === 150 && x > 200 || x === 200 && y > 150) c = hex('#e8c860'); R.pset(x, y, c); }
};
const tina = (t, frente) => { const cx = 148, cy = 120;
  if (!frente) { sombra(cx, 166, 84, 0.45);
    for (let y = cy; y < 164; y++) { const w = rd(92 - (y - cy) * 0.3); R.rect(cx - w - 1, y, cx + w + 1, y, K); for (let x = cx - w; x <= cx + w; x++) { const u = (x - (cx - w)) / (2 * w); R.pset(x, y, (y - cy) % 12 === 6 ? hex('#6a7078') : u < 0.2 ? hex('#d8dce4') : u > 0.8 ? hex('#6a7078') : bay(x, y) < 0.4 ? hex('#a8aeb8') : hex('#b8bec8')); } }
    for (const d of [-1, 1]) { R.rect(cx + d * 96 - 4, 126, cx + d * 96 + 4, 132, K); R.rect(cx + d * 96 - 3, 127, cx + d * 96 + 3, 131, hex('#8a9098')); R.rect(cx + d * 96 - 2, 128, cx + d * 96 + 2, 130, K); }
    // el agua dentro del aro, con ondas
    for (let y = cy - 11; y <= cy + 11; y++) for (let x = cx - 92; x <= cx + 92; x++) { const e = ((x - cx) / 92) ** 2 + ((y - cy) / 11) ** 2; if (e > 1) continue; const w = Math.sin(x * 0.2 + t * 3 + y) > 0.85; R.pset(x, y, e > 0.82 ? hex('#3a5a78') : w ? hex('#b8e0f8') : bay(x, y) < 0.4 ? hex('#3a7ab0') : hex('#4a8ac0')); }
    return; }
  // el aro de delante, por encima de lo que se moja
  for (let a = 0; a < 360; a++) { const p = a / 360 * Math.PI; const x = rd(cx + Math.cos(p) * 93), y = rd(cy + Math.sin(p) * 12); R.pset(x, y, K); R.pset(x, y + 1, hex('#e8ecf0')); R.pset(x, y + 2, hex('#9aa0a8')); }
};
const carton = (pol, c1, c2) => { for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) R.poligono(pol.map(([a, b]) => [a + dx, b + dy]), K); R.poligono(pol, (x, y) => (bay(x, y) < 0.2 ? c2 : c1)); };
const isla = (cx, cy, t, arr) => { const pts = []; for (let a = 0; a < 24; a++) { const p = a / 24 * 6.283, r = 1 + 0.12 * Math.sin(3 * p + 1) + 0.06 * Math.sin(7 * p) + (arr ? 0.05 * Math.sin(p * 11 + t * 20) : 0); pts.push([cx + Math.cos(p) * 30 * r, cy + Math.sin(p) * 20 * r]); }
  R.poligono(pts.map(([a, b]) => [a + 2, b + 3]), hex('#1a1010')); for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) R.poligono(pts.map(([a, b]) => [a + dx, b + dy]), K);
  R.poligono(pts, (x, y) => { const d = Math.hypot((x - cx) / 30, (y - cy) / 20); return d > 0.86 ? hex('#e8b830') : bay(x, y) < 0.12 ? hex('#e8e0d0') : hex('#fbf6ea'); });
  for (const k of [5, 9, 13]) for (let a = 0; a < 36; a++) { const p = a / 36 * 6.283; R.pset(rd(cx + Math.cos(p) * k), rd(cy + Math.sin(p) * k * 0.66), ROJA); } R.disco(cx, cy, 1.5, ROJA); };
const p17 = (t) => {
  fijo('tina', tinaFija);
  // un cuadro de un barco y una lámpara de pared, que tiemblan un poco
  R.rect(200, 22, 250, 60, K); R.rect(202, 24, 248, 58, hex('#c89a50')); degradado(26, 56, [hex('#7ab0e0'), hex('#c8e0f0'), hex('#3a6aa0')], 204, 246); barco(226, 50, 0.3, t, { dir: 1, reflejo: false });
  tina(t, false);
  for (const q of AMER) carton(q, hex('#7aa84a'), hex('#5a8a3a')); for (const q of AFRI) carton(q, hex('#d8a860'), hex('#b8883a'));
  for (const [x, y] of [[86, 118], [205, 118]]) { R.rect(x - 1, y - 6, x + 1, y + 2, K); R.pset(x, y - 3, hex('#a8784a')); }
  // las ondas alrededor de los cartones
  for (const x0 of [86, 205]) for (let k = 0; k < 2; k++) { const r = 6 + ((t * 8 + k * 6) % 12); for (let a = 0; a < 20; a++) { const p = a / 20 * 6.283; const y = rd(120 + Math.sin(p) * r * 0.18); if (y > 118) R.pset(rd(x0 + Math.cos(p) * r), y, hex('#d8f0ff')); } }
  // Atom trae la isla de cartón en alto; en «can't fit» la mete en el hueco entre América y África, no cabe y rebota
  const ent = tramo(t, P17, @larger2@ + 1.0), emp = tramo(t, @cant@ - 0.35, @cant@ + 0.05), reb = tramo(t, @fit@, @fit@ + 0.35);
  const ax = lerp(304, 262, ent) - emp * 10 + reb * 8;
  const ra = T.AT.atom(R, ax, 172, t, { s: 2, dir: -1, pose: ent > 0 && ent < 1 ? 'camina' : 'brazos', cara: t > @fit@ ? 'sorpresa' : 'sonrisa' });
  const ix = ent < 1 || emp <= 0 ? ra.mano[0] - 30 : lerp(ra.mano[0] - 30, 146, emp) + reb * 40, iy = ent < 1 || emp <= 0 ? ra.mano[1] - 14 : lerp(ra.mano[1] - 14, 96, emp) - reb * 14 + (t > @fit@ ? rd(Math.sin(t * 40) * 1.5) * (1 - tramo(t, @fit@ + 0.3, @fit@ + 0.8)) : 0);
  isla(ix, iy, t, emp >= 1 && reb < 1);
  if (t > @cant@ && t < @fit@ + 0.6) for (let k = 0; k < 10; k++) { const u = cl((t - @cant@) / 0.6), a = k / 10 * Math.PI, x = rd(146 + Math.cos(a) * (20 + u * 40)), y = rd(116 - Math.sin(a) * u * 30 + u * u * 20); R.pset(x, y, hex('#d8f0ff')); R.pset(x + 1, y, hex('#7ab8e0')); }
  tina(t, true);
  if (t > @fit@) R.icono('!', rd(ix) - 2, 40, hex('#ffd040'), K, 3);
};

// ── 18 · INSERTO: el corte del fondo del Atlántico, con su dorsal: el sónar barre y no encuentra nada ─────────
const suelo18 = (x) => { if (x < 40) return 94; if (x < 80) return lerp(94, 150, (x - 40) / 40); if (x < 124) return 150 - (x - 80) * 0.1; if (x < 146) return lerp(146, 112, (x - 124) / 22); if (x < 158) return lerp(112, 126, (x - 146) / 12); if (x < 164) return 126; if (x < 176) return lerp(126, 110, (x - 164) / 12); if (x < 200) return lerp(110, 148, (x - 176) / 24); if (x < 252) return 148 + (x - 200) * 0.04; if (x < 290) return lerp(150, 96, (x - 252) / 38); return 96; };
const fondoFijo = () => {
  degradado(0, 46, [hex('#3a3a7a'), hex('#7a5a8a'), hex('#d88a7a'), hex('#f8c890')]);
  for (let x = 0; x < 320; x++) { const s = rd(suelo18(x) + Math.sin(x * 0.7) * 0.8 + hh(x, 1, 231) * 1.5);
    for (let y = 46; y < s; y++) { const u = (y - 46) / 110; R.pset(x, y, u < 0.15 ? (bay(x, y) < u / 0.15 ? hex('#2a6aa0') : hex('#3a8ac0')) : u < 0.45 ? (bay(x, y) < (u - 0.15) / 0.3 ? hex('#1a4a80') : hex('#2a6aa0')) : u < 0.8 ? (bay(x, y) < (u - 0.45) / 0.35 ? hex('#12305a') : hex('#1a4a80')) : hex('#12305a')); }
    for (let y = s; y < 180; y++) { const d = y - s, capa = Math.floor((d + Math.sin(x * 0.05) * 3) / 7); let c = [hex('#8a7a5a'), hex('#a89068'), hex('#6a5a48'), hex('#9a8a6a'), hex('#5a4a40')][capa % 5]; if (d === 0) c = hex('#c8b890'); if (hh(x, y, 232) < 0.05) c = hex('#4a3a30');
      const m = Math.hypot((x - 160) / 26, (y - 170) / 11) + 0.22 * Math.sin(x * 0.31) * Math.cos(y * 0.5); if (m < 1.25 && m >= 1) c = bay(x, y) < (m - 1) * 4 ? c : hex('#7a2a1a'); if (m < 1) c = m < 0.45 ? (bay(x, y) < 0.5 ? hex('#ffd070') : hex('#ff8a2a')) : bay(x, y) < m - 0.2 ? hex('#a8321a') : hex('#e85a20'); if (Math.abs(x - 160 - Math.sin(y * 0.4) * 2) < 1 && y > s && y < 160) c = hex('#ff6a2a'); R.pset(x, y, c); } }
  for (let k = 0; k < 40; k++) { const x = rd(hh(k, 1, 233) * 320), s = rd(suelo18(x)); R.rect(x - 1, s - 2, x + 1, s, K); R.rect(x, s - 1, x, s - 1, hex('#7a7a80')); }
  for (let k = 0; k < 18; k++) { const x = k < 9 ? 4 + k * 4 : 292 + (k - 9) * 3, s = rd(suelo18(x)); R.linea(x, s, x + 1, s - 6, hex('#3a8a4a')); }
};
const p18 = (t) => {
  fijo('fondo', fondoFijo);
  nubes(t - P18, [hex('#fff0d8'), hex('#e8b8a8'), hex('#b88a98')], [[61, 10, 10, 44, 3], [62, 160, 20, 36, 5]]);
  for (let x = 0; x < 320; x++) { const y = 46 + rd(Math.sin(x * 0.2 + t * 3) * 0.8); R.pset(x, y, Math.sin(x * 0.5 + t * 4) > 0.6 ? hex('#ffffff') : hex('#a8d8f0')); }
  // los rayos de luz bajo la superficie
  for (let k = 0; k < 5; k++) { const x0 = 30 + k * 64 + Math.sin(t * 0.5 + k) * 8; for (let y = 48; y < 90; y += 2) aclara(x0 + (y - 48) * 0.4, y, hex('#8ad0f0'), 0.2 * (1 - (y - 48) / 42)); }
  // la ballena y el banco de peces cruzan; medusas; burbujas de la grieta de la dorsal
  { const x = lerp(340, -60, (t - P18) / 6.5), y = 76 + Math.sin(t * 0.8) * 2; R.poligono([[x, y], [x + 8, y - 5], [x + 30, y - 4], [x + 40, y - 1], [x + 44, y - 5], [x + 46, y + 4], [x + 40, y + 2], [x + 28, y + 5], [x + 6, y + 5]], hex('#0e2448')); R.pset(rd(x) + 6, rd(y) - 1, hex('#8ab0d0')); }
  for (let k = 0; k < 14; k++) { const x = rd((k * 9 + t * 18) % 360) - 20, y = 100 + (k % 4) * 3 + rd(Math.sin(t * 2 + k) * 2); if (suelo18(Math.max(0, Math.min(319, x))) > y + 2) { R.pset(x, y, hex('#c8e0f0')); R.pset(x - 1, y, hex('#7aa8c8')); } }
  for (const [x0, y0] of [[220, 64], [60, 70]]) { const y = y0 + Math.sin(t * 1.5 + x0) * 3; R.disco(x0, rd(y), 3, hex('#e8a8d8')); for (let i = -2; i <= 2; i += 2) R.linea(x0 + i, rd(y) + 2, x0 + i + rd(Math.sin(t * 3 + i) * 1), rd(y) + 7, hex('#c888c0')); }
  for (let k = 0; k < 8; k++) { const u = ((t * 0.4 + k / 8) % 1); R.pset(rd(160 + Math.sin(t * 2 + k) * 2), rd(124 - u * 50), hex('#a8d8f0')); }
  // el barco del sónar: los pings bajan hasta el fondo; el haz barre el fondo de un lado a otro y no hay nada
  const sx = rd(lerp(60, 120, (t - P18) / 5)); R.rect(sx - 14, 41, sx + 14, 46, K); R.rect(sx - 13, 42, sx + 13, 45, hex('#f4f4f4')); R.rect(sx - 13, 45, sx + 13, 45, hex('#c83a2a')); R.rect(sx - 4, 34, sx + 6, 41, K); R.rect(sx - 3, 35, sx + 5, 40, hex('#e8e8e8')); R.pset(sx - 1, 37, hex('#5a8ac8')); R.pset(sx + 2, 37, hex('#5a8ac8')); R.linea(sx + 8, 41, sx + 12, 30, K);
  for (let k = 0; k < 3; k++) { const u = ((t - P18) * 0.9 + k / 3) % 1, r = u * 120; for (let a = 0; a < 60; a++) { const p = Math.PI * (0.15 + 0.7 * a / 60), x = rd(sx + Math.cos(p) * r * 1.4), y = rd(47 + Math.sin(p) * r); if (x < 0 || x > 319 || y > suelo18(x) - 1) continue; aclara(x, y, hex('#8af0c8'), 0.55 * (1 - u)); } }
  const bar = tramo(t, P18 + 0.2, @seafloor@ + 0.8), fx = lerp(20, 300, bar), fy = suelo18(fx) - 1;
  for (let i = 0; i <= 40; i++) aclara(lerp(sx, fx, i / 40), lerp(47, fy, i / 40), hex('#8af0c8'), 0.4);
  for (let x = rd(fx) - 6; x <= rd(fx) + 6; x++) { const y = rd(suelo18(x)) - 1; aclara(x, y, hex('#c8fff0'), 0.8 * (1 - Math.abs(x - fx) / 7)); }
  if (t > @trace@) R.icono('?', 226, 116, hex('#ffd040'), K, 2);
};

// ── 19 · la mesa del estudio: la maqueta se hunde un poco más; Atom señala el misterio y saluda ───────────────
const p19 = (t) => {
  T.estudio(R, t, { camara: 'mesa', pizarra: () => {
    tiza([[10, 46], [10, 36], [16, 36], [16, 46]], 1); tiza([[20, 46], [20, 32], [28, 32], [28, 46]], 1); tiza([[6, 46], [34, 46]], 1); tiza([[6, 30], [34, 48]], 1, TIZAR); tiza([[34, 30], [6, 48]], 1, TIZAR);
    tiza([[46, 46], [46, 40], [56, 40], [56, 46]], 1); tiza([[44, 41], [51, 33], [58, 41]], 1); tiza([[42, 47], [62, 47]], 1);
    tiza([[72, 42], [75, 46], [92, 46], [95, 42]], 1); tiza([[73, 44], [94, 44]], 1);
  } });
  const baja = tramo(t, P19 + 0.3, @mystery@ + 0.4);
  T.c_pecera(R, 142, 146, t, { escala: 2, hunde: lerp(0.1, 0.25, baja), glu: baja > 0 && baja < 1 ? 1 : 0 });
  const ent = tramo(t, P19, P19 + 1.0), ax = lerp(266, 202, ent);
  const pose = ent > 0 && ent < 1 ? 'camina' : t > @keep@ - 0.3 ? 'saluda' : t > @unfinished@ - 0.2 && t < @exactly@ ? 'senala' : t > @exactly@ ? 'quieto' : 'piensa';
  T.AT.atom(R, ax, 150, t, { s: 2, dir: t > @exactly@ - 0.2 ? 1 : -1, pose, cara: t > @exactly@ + 0.6 ? (t > @exactly@ + 1.2 && t < @exactly@ + 1.6 ? 'guino' : 'sonrisa') : t > @mystery@ ? 'sorpresa' : 'normal' });
  if (t > @mystery@ - 0.05) R.icono('?', 136, 70 - rd(tramo(t, @mystery@ - 0.05, @mystery@ + 0.3) * 6), hex('#ffd040'), K, 2);
  T.estudioDelante(R, t, { camara: 'mesa' });
};

const efectos = [[1.5, 'pasos'], [@told@ + 0.2, 'papel'], [@atlantis@, 'golpecito'], [@atlantis@ + 0.12, 'brillo'], [@together@, 'brillo'], [P4 + 0.1, 'ola'], [@greeks@, 'pajaros'],
  [@three@ + 0.1, 'brillo'], [@bronze@ - 0.1, 'brillo'], [@flashed@, 'flash'], [@silver@, 'brillo'], [P9 - 0.5, 'puerta'], [@ten@, 'pasos'], [P10 + 0.2, 'pasos'], [@iron@ - 0.5, 'vapor'], [@nooses@, 'whoosh'],
  [P11 + 0.2, 'ola'], [@punish@, 'trueno'], [@zeus@, 'rafaga'], [P13 + 0.15, 'burbujas'], [@breaks@, 'pop'], [@middle@, 'pajaros'],
  [P14, 'tapestop'], [@numbers@ + 0.3, 'lapiz'], [@nine2@, 'lapiz'], [P15 + 0.1, 'lapiz'], [@world@ - 0.2, 'lapiz'], [@villages@ - 0.4, 'lapiz'], [P16 + 0.3, 'chof'], [@bronze2@, 'golpecito'],
  [@cant@, 'boing'], [P18 + 0.3, 'bip'], [@trace@, 'pop'], [P19 + 0.4, 'burbujas'], [@mystery@, 'pop']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13], [P14, p14], [P15, p15], [P16, p16], [P17, p17], [P18, p18], [P19, p19]],
  { cartela: '360', efectos, año: -360 });
'''))
