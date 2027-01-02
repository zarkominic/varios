import re

# Las marcas de la voz inglesa (marcas-ep57.json, af-oricalco): cada instante «@s@» del cuerpo se escribe como
# en('marca', fracción) de la frase en la que cae (gela 1,5–21,878 · imagina 22,278–31,252 · fijate 31,652–62,147).
_F = [('gela', 1.5, 21.878), ('imagina', 22.278, 31.252), ('fijate', 31.652, 62.147)]


def _en(m):
    s = float(m.group(1))
    k, a, b = _F[0]
    for kk, aa, bb in _F:
        if s >= aa - 0.3:
            k, a, b = kk, aa, bb
    return "en('%s', %.4f)" % (k, (s - a) / (b - a))


def _conv(js):
    return re.sub(r'@([0-9.]+)@', _en, js)


E = {}
E['af-oricalco'] = ('El oricalco', '''// AF-ORICALCO (frases 9–11), 2015, cartela «2015». Doce planos:
// 1. el mar frente a Gela (fondo pintado): la barca de buceo con su bandera; dos buzos se dejan caer al agua desde la
//    plataforma de popa, uno detrás de otro («…out of the sea»); gaviotas, un pesquero lejano y el pueblo blanco;
// 2. C1 gela general: los dos buzos bajan con sus linternas hasta el pecio y en «found» uno lo señala;
// 3. C2 gela cerca: la mano aparta la arena y van saliendo los lingotes rojizos («…dozens of ingots»);
// 4. el muelle (fondo pintado): los lingotes en una mesa, el fotógrafo dispara el flash, la reportera tiende el micro
//    y en «Orichalcum of Atlantis» sale el bocadillo con la ciudad de los anillos;
// 5. C3 gela subida: el buzo sube con el lingote, el sol lo hace brillar («still gleaming») y un pez lo sigue;
// 6. la cubierta de la barca (fondo pintado): el lingote mojado sobre la nevera; a todos les sale un «?»;
// 7. J2 estudio 'mesa' (fíjate): GAG 2: Atom acerca el imán al lingote y nada; se lo acerca a la cabeza y se le pega;
//    la pecera, o.hunde 0,4;
// 8. J1 estudio general: en la pizarra, cobre y cinc se funden en el crisol en un lingote dorado («…similar to brass»);
// 9. el ágora (fondo pintado, hacia el 500 a. C.): un comprador paga un montón de monedas por un lingote dorado
//    («golden and expensive»);
// 10. la mesa de Platón (fondo pintado, 360 a. C.): el rollo se desenrolla, la mano escribe y el dibujo del lingote se
//    borra hasta quedar en un contorno de puntos («only a name»);
// 11. la carta antigua del Mediterráneo (fondo pintado): el lingote brilla en Gela; la isla hundida del Atlántico se
//    borra y una X tacha la flecha que venía de ella;
// 12. el taller de fundición (fondo pintado, hacia el 600 a. C.): el fundidor vierte el metal en el molde, el aprendiz
//    sopla el fuelle y por la puerta se ve el barco que espera la carga («…a workshop in the Mediterranean»).''', _conv(r'''
import { equirect, pintar } from '/atomo/plato/escenas/ov-mapas.js';
import { TIERRA } from '/atomo/plato/escenas/geo-ov.js';
// ── herramientas de la escena ──
const ri = Math.round, K = hex('#14101a'), BL = hex('#ffffff');
const hh = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], bay = (x, y) => (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const mez = (a, b, u) => { const r = (a & 255) + ((b & 255) - (a & 255)) * u, g = ((a >>> 8) & 255) + (((b >>> 8) & 255) - ((a >>> 8) & 255)) * u, c = ((a >>> 16) & 255) + (((b >>> 16) & 255) - ((a >>> 16) & 255)) * u; return (0xff000000 | (ri(c) << 16) | (ri(g) << 8) | ri(r)) >>> 0; };
const ton = (pal, v, x, y) => { const n = pal.length - 1; v = Math.max(0, Math.min(n, v)); const i = Math.floor(v); return pal[Math.min(n, i + ((v - i) > bay(x, y) ? 1 : 0))]; };
const PL = (...a) => a.map((c) => hex(c));
const ac = (x, y, c, u) => { x = ri(x); y = ri(y); if (x >= 0 && x < 320 && y >= 0 && y < 180) R.pset(x, y, mez(R.pget(x, y), c, u)); };
const ease = (u) => u * u * (3 - 2 * u);
const CACHE = {};
const fijo = (k, f) => { let b = CACHE[k]; if (!b) { b = CACHE[k] = R.nuevo(); const prev = R.usar(b); f(); R.usar(prev); } R.copiar(b); return b; };
// nubes de tres tonos (sombra, cuerpo, luz)
const nube = (cx, cy, w, T3) => {
  const n = Math.max(3, ri(w / 7)), xs = [], rs = [];
  for (let i = 0; i < n; i++) { xs.push(cx + (i - (n - 1) / 2) * w / n); rs.push(Math.max(2, ri(w / n * (0.75 + 0.45 * Math.abs(Math.sin(i * 2.1 + w))) * (i === 0 || i === n - 1 ? 0.7 : 1)))); }
  for (let i = 0; i < n; i++) R.disco(ri(xs[i]), ri(cy + 2), rs[i], T3[0]);
  for (let i = 0; i < n; i++) R.disco(ri(xs[i]), ri(cy), rs[i], T3[1]);
  for (let i = 1; i < n - 1; i++) R.disco(ri(xs[i] - 1), ri(cy - rs[i] * 0.45), Math.max(1, ri(rs[i] * 0.55)), T3[2]);
};
// tres capas de nubes a tres velocidades (lejos pequeñas y lentas)
const NUB = [PL('#a8c4dc', '#c8dcec', '#e8f2f8'), PL('#b4cce0', '#d8e6f0', '#f6fbff'), PL('#9cb8d4', '#e4eef6', '#ffffff')];
const nubes = (t, ys) => {
  for (let L = 0; L < 3; L++) { const v = [1.2, 2.6, 4.6][L], w = [16, 26, 40][L];
    for (let k = 0; k < 3; k++) { const x = ((k * 151 + L * 67 + t * v) % 440) - 60; nube(x, ys[L] + ((k * 7) % 5), w + k * 4, NUB[L]); } }
};
// gaviotas que cruzan (alas que baten); nunca por la zona de Atom ni la barra del año
const gaviota = (x, y, t, k, c = hex('#f4f4f0')) => {
  const f = Math.sin(t * 9 + k) > 0 ? -1 : 1; x = ri(x); y = ri(y);
  R.linea(x - 4, y + f, x - 1, y, hex('#3a3a44')); R.linea(x + 1, y, x + 4, y + f, hex('#3a3a44')); R.linea(x - 3, y + f, x, y + 1, c); R.linea(x, y + 1, x + 3, y + f, c); R.pset(x, y + 1, c);
};
const gaviotas = (t, y0) => { for (let k = 0; k < 3; k++) { const x = ((k * 131 + t * (14 + k * 5)) % 420) - 50; gaviota(x, y0 + k * 7 + Math.sin(t * 0.8 + k) * 3, t, k); } };
// destellos y rayas de ola sobre un mar (y0–y1)
const brillosMar = (t, y0, y1, n = 60, x0 = 0, x1 = 319) => {
  for (let k = 0; k < n; k++) { const y = ri(y0 + hh(k, 2, 7) * (y1 - y0)), d = (y - y0) / Math.max(1, y1 - y0), x = ri(x0 + ((hh(k, 1, 7) * (x1 - x0) + t * (3 + d * 5)) % (x1 - x0)));
    const s = Math.sin(t * 2.6 + k * 1.7); if (s > 0.55) { ac(x, y, BL, 0.75); if (d > 0.4 && s > 0.8) { ac(x - 1, y, BL, 0.4); ac(x + 1, y, BL, 0.4); } }
    else if (s < -0.3) { const l = 2 + ri(d * 5); for (let i = 0; i < l; i++) ac(x + i, y + 1, hex('#0e3a62'), 0.3); } }
};
// burbujas que suben (círculos de 1–2 px con brillo)
const burbujas = (x, y, t, n = 5, alto = 60, k0 = 0) => {
  for (let k = 0; k < n; k++) { const u = ((t * 0.9 + k / n + hh(k, k0, 3) * 0.3) % 1), by = ri(y - u * alto), bx = ri(x + Math.sin(t * 5 + k * 2) * 1.5 + (k % 2) * 2);
    if (by < 0) continue; const r = u > 0.5 ? 2 : 1; R.disco(bx, by, r, hex('#bfe6f6')); R.pset(bx - (r > 1 ? 1 : 0), by - (r > 1 ? 1 : 0), BL); if (r > 1) R.pset(bx + 1, by + 1, hex('#5a9ac0')); }
};
// la salpicadura al caer al agua (t0: el instante; xs, yw: dónde)
const salpica = (xs, yw, t0, t) => {
  const d = t - t0; if (d < 0 || d > 1.4) return;
  for (let k = 0; k < 14; k++) { const vx = (hh(k, 1, 9) - 0.5) * 50, vy = 40 + hh(k, 2, 9) * 50, px = xs + vx * d, py = yw - (vy * d - 110 * d * d); if (py <= yw + 1) { R.pset(ri(px), ri(py), BL); if (k % 3 === 0) R.pset(ri(px) + 1, ri(py), hex('#cfeaf6')); } }
  const r = 3 + d * 16; for (let a = 0; a < 6.28; a += 0.12) { const x = ri(xs + Math.cos(a) * r), y = ri(yw + Math.sin(a) * r * 0.25); ac(x, y, BL, 0.8 * (1 - d / 1.4)); }
  if (d < 0.6) for (let i = -5; i <= 5; i++) for (let j = 0; j < 3; j++) if (hh(i, j, ri(t * 15)) < 0.6) ac(xs + i, yw - j + 1, BL, 0.9);
};
// la barca de buceo de lado, proa a la izquierda: (ox, oy) = la proa en la línea de flotación; s escala; dy cabeceo.
// devuelve la cubierta (y), la plataforma de popa y el mástil. se pinta en dos veces: casco(…) después de los de cubierta.
const barcaFondo = (ox, oy, s, t, dy) => {
  const X = (x) => ri(ox + x * s), Y = (y) => ri(oy + (y + dy) * s);
  // la cabina: paredes blancas, ventanas, techo, el mástil con el radar y la bandera de buceo (blanca y azul, sin letras)
  R.rect(X(30), Y(-46), X(72), Y(-24), K); R.rect(X(31), Y(-45), X(71), Y(-24), hex('#eef0ee'));
  for (let x = X(31); x <= X(71); x++) for (let y = Y(-45); y <= Y(-24); y++) if (x > X(60)) R.pset(x, y, hex('#cfd4d4'));
  R.rect(X(28), Y(-49), X(76), Y(-46), K); R.rect(X(29), Y(-48), X(75), Y(-47), hex('#3a6aa0'));
  for (const wx of [36, 48, 60]) { R.rect(X(wx), Y(-41), X(wx + 8), Y(-33), K); R.rect(X(wx) + 1, Y(-40), X(wx + 8) - 1, Y(-34), hex('#2a4a6a')); R.pset(X(wx) + 2, Y(-39), hex('#9ad0f0')); R.pset(X(wx) + 3, Y(-39), hex('#9ad0f0')); }
  const mx = X(40); R.rect(mx, Y(-78), mx + Math.max(1, ri(s)), Y(-49), hex('#5a5e66'));
  const ra = Math.sin(t * 3); R.rect(mx - ri(6 * s * Math.abs(ra)), Y(-70), mx + ri(6 * s * Math.abs(ra)), Y(-70) + 1, hex('#3a3e46'));
  // la bandera alfa: el lado del mástil blanco, el de fuera azul con la cola de golondrina, que ondea
  for (let i = 0; i < ri(14 * s); i++) { const w = ri(Math.sin(t * 6 - i * 0.5) * 1.2 * s), y0 = Y(-78) + w, h = ri(8 * s); const azul = i >= ri(7 * s);
    for (let j = 0; j <= h; j++) { if (azul && i > ri(11 * s) && Math.abs(j - h / 2) < (i - 11 * s) * 1.2) continue; R.pset(mx + 1 + i, y0 + j, j === 0 || j === h ? K : azul ? hex('#2a5ab0') : hex('#f4f4f0')); } }
  // la batayola (barandilla) a popa y las botellas amarillas en su soporte
  R.linea(X(78), Y(-30), X(150), Y(-30), hex('#c8ccd4')); for (let x = 80; x <= 150; x += 10) R.linea(X(x), Y(-30), X(x), Y(-20), hex('#9aa0aa'));
  for (let i = 0; i < 4; i++) { const bx = X(86 + i * 7); R.rect(bx, Y(-30), bx + ri(4 * s), Y(-20), K); R.rect(bx + 1, Y(-29), bx + ri(4 * s) - 1, Y(-20), hex('#e8c030')); R.pset(bx + 1, Y(-29), hex('#fff0a0')); R.rect(bx + 1, Y(-32), bx + 2, Y(-30), hex('#3a3a44')); }
};
const barcaCasco = (ox, oy, s, t, dy) => {
  const X = (x) => ri(ox + x * s), Y = (y) => ri(oy + (y + dy) * s);
  const borda = -22, flot = 0;
  // el casco: proa afilada, popa recta; blanco con la franja azul y la regala de madera
  const Q = [[X(-6), Y(borda - 3)], [X(150), Y(borda)], [X(150), Y(flot + 2)], [X(14), Y(flot + 2)]];
  R.poligono(Q.map(([x, y]) => [x - 1, y - 1]), K); R.poligono(Q.map(([x, y]) => [x + 1, y + 1]), K);
  R.poligono(Q, (x, y) => { const v = (y - Y(borda)) / Math.max(1, Y(flot) - Y(borda)); return v < 0.12 ? hex('#8a5a32') : v > 0.32 && v < 0.46 ? hex('#2a5ab0') : v > 0.46 && v < 0.52 ? hex('#1e4488') : ton(PL('#ffffff', '#eef0f0', '#d8dcdc', '#b8c0c4'), v * 3.2 + (x > X(120) ? 0.4 : 0), x, y); });
  for (let x = X(4); x < X(148); x += ri(9 * s)) R.pset(x, Y(borda) + 1, hex('#b8844a'));
  // la plataforma de popa y la escalerilla
  R.rect(X(150), Y(-4), X(164), Y(-2), K); R.rect(X(150), Y(-4), X(163), Y(-3), hex('#b8844a'));
  R.linea(X(160), Y(-4), X(160), Y(8), hex('#c8ccd4')); R.linea(X(163), Y(-4), X(163), Y(8), hex('#c8ccd4')); for (let y = -2; y < 8; y += 3) R.linea(X(160), Y(y), X(163), Y(y), hex('#9aa0aa'));
  // la espuma de la línea de flotación
  for (let x = X(10); x < X(166); x++) { const w = Math.sin(x * 0.4 + t * 5); if (w > 0.2) R.pset(x, Y(flot + 1) + (w > 0.8 ? 1 : 0), hex('#e8f6fb')); }
  return { cubierta: Y(-14), borda: Y(borda), plataforma: [X(150), Y(-4), X(164)], flot: Y(flot) };
};

// ═══ 1 · el mar frente a Gela: la barca de buceo y los buzos que se dejan caer ═══
const HOR1 = 80;
const fondo1 = () => fijo('f1', () => {
  const CS = PL('#4a88c8', '#5c98d2', '#74aadc', '#8ebce4', '#aaceea', '#c6deee', '#dceaf0');
  for (let y = 0; y < HOR1; y++) for (let x = 0; x < 320; x++) R.pset(x, y, ton(CS, y / HOR1 * 6 + (hh(x >> 3, y >> 1, 1) - 0.5) * 0.25, x, y));
  // el sol de la mañana con su halo tramado
  for (let j = -18; j <= 18; j++) for (let i = -18; i <= 18; i++) { const d = Math.hypot(i, j); if (d < 18 && (1 - d / 18) ** 2 > bay(i + 300, j + 300) * 1.3) ac(232 + i, 34 + j, hex('#fff6d0'), 0.5); }
  R.disco(232, 34, 6, hex('#fff2b8')); R.disco(232, 34, 4, hex('#fffbe8'));
  // las colinas lejanas de Sicilia en la bruma y las cercanas, ocres, con matorral
  const yF = (x) => 62 + 5 * Math.sin(x * 0.021) + 3 * Math.sin(x * 0.07 + 1) + Math.max(0, x - 200) * 0.35;
  const yN = (x) => 70 + 4 * Math.sin(x * 0.03 + 2) + 2 * Math.sin(x * 0.11) + Math.max(0, x - 150) * 0.4;
  for (let x = 0; x < 320; x++) { for (let y = ri(yF(x)); y < HOR1; y++) R.pset(x, y, ton(PL('#9aa8b8', '#a8b4c0', '#b4bec8'), 1 + (y - yF(x)) * 0.08 + (hh(x >> 2, y >> 2, 3) - 0.5) * 0.6, x, y));
    for (let y = ri(yN(x)); y < HOR1; y++) { const v = (y - yN(x)) / 10; R.pset(x, y, ton(PL('#d8c08a', '#c8ac74', '#b0945e', '#8e7a4e'), v * 2 + (hh(x >> 1, y, 4) - 0.5) * 1.2, x, y)); if (hh(x, y, 5) < 0.06) R.pset(x, y, hex('#6a7a3a')); } }
  // el pueblo blanco: casas de cal con su lado en sombra, tejados de teja y ventanas; la cúpula de la iglesia
  for (let i = 0; i < 34; i++) { const bx = ri(24 + hh(i, 5, 6) * 128), w = 4 + ri(hh(i, 6, 6) * 6), hgt = 3 + ri(hh(i, 7, 6) * 6), by = ri(yN(bx)) + 3;
    R.rect(bx, by - hgt, bx + w, by, hex('#f2eee4')); R.rect(bx + w - 1, by - hgt, bx + w, by, hex('#c8c0b2'));
    if (hh(i, 8, 6) < 0.5) R.rect(bx, by - hgt - 1, bx + w, by - hgt, hex('#c07850')); if (w > 5) R.pset(bx + 2, by - hgt + 2, hex('#5a6a7a')); }
  const cx = 92, cy = ri(yN(92)) - 6; R.rect(cx - 5, cy, cx + 5, cy + 8, hex('#efe8da')); R.disco(cx, cy, 5, hex('#e8dcc4')); R.disco(cx - 1, cy - 1, 3, hex('#f8f2e6')); R.rect(cx, cy - 8, cx, cy - 5, hex('#8a7a6a'));
  // el espigón con su faro
  R.rect(150, 78, 206, 80, hex('#8a8478')); for (let x = 150; x < 206; x += 3) R.pset(x, 78, hex('#b4ac9c'));
  R.rect(198, 68, 201, 78, hex('#f4f0e8')); R.rect(198, 71, 201, 72, hex('#c83a3a')); R.rect(198, 75, 201, 76, hex('#c83a3a')); R.rect(197, 66, 202, 67, hex('#3a3a44'));
  // el mar: más claro en el horizonte, tramado con las ondas
  const MS = PL('#8cbcd8', '#6aa4cc', '#4a8cbc', '#3a7aae', '#2c6aa0', '#225c90', '#1a4e80', '#164272');
  for (let y = HOR1; y < 180; y++) for (let x = 0; x < 320; x++) { const d = (y - HOR1) / (180 - HOR1), w = Math.sin(x * 0.19 + y * 1.1 + hh(x >> 3, y, 2) * 3) * 0.45;
    R.pset(x, y, ton(MS, 0.4 + d * 6.4 + w, x, y)); }
});
const p1 = (t) => {
  fondo1();
  nubes(t, [62, 54, 47]);
  // un pesquero lejano que cruza el horizonte
  const px = ri(330 - ((t * 5) % 380)); R.rect(px, 76, px + 12, 78, hex('#3a4a5a')); R.rect(px + 3, 72, px + 7, 76, hex('#e8e8e8')); R.rect(px + 5, 68, px + 5, 72, hex('#5a5a5a'));
  gaviotas(t * 1.1, 50);
  brillosMar(t, HOR1 + 2, 179, 70);
  // el reflejo del sol: destellos que tiemblan bajo él, cerca del horizonte
  for (let k = 0; k < 26; k++) { const y = HOR1 + 1 + ri(hh(k, 1, 12) * 26), x = ri(232 + (hh(k, 2, 12) - 0.5) * (8 + (y - HOR1) * 0.8) + Math.sin(t * 3 + k) * 2); if (Math.sin(t * 5 + k * 2.3) > 0.1) { ac(x, y, hex('#fff6d0'), 0.85); ac(x + 1, y, hex('#fff6d0'), 0.5); } }
  // la boya naranja de la zona de buceo, que se mece
  const by = ri(150 + Math.sin(t * 1.7) * 1.5); R.disco(58, by, 4, K); R.disco(58, by, 3, hex('#f07a2a')); R.pset(57, by - 2, hex('#ffc890')); R.linea(58, by - 4, 58, by - 12, hex('#3a3a44'));
  for (let i = 0; i < 7; i++) { const w = ri(Math.sin(t * 6 - i * 0.6)); R.linea(59 + i, by - 12 + w, 59 + i, by - 8 + w, i < 3 ? hex('#f4f4f0') : hex('#2a5ab0')); }
  for (let i = -6; i <= 6; i++) if (Math.sin(t * 3 + i) > 0) ac(58 + i, by + 4, BL, 0.6);
  // la barca: cabina y cubierta; los de cubierta (detrás de la borda); el casco; los de la plataforma
  const dy = Math.sin(t * 1.6) * 1, O = [72, 136];
  barcaFondo(O[0], O[1], 1, t, dy);
  const j1 = tramo(t, @2.9@, @3.45@), w2 = tramo(t, @3.55@, @4.0@), b2 = tramo(t, @4.0@, @4.2@), j2 = tramo(t, @4.35@, @4.85@);
  const cub = ri(122 + dy);
  // el patrón, en la cubierta, señala la popa y les habla
  R.actor(EL.buzo68bAF, 176, cub, t, { dir: 1, habla: t < @3.3@ && Math.sin(t * 7) > 0, dedo: t > @2.3@ && t < @3.6@ });
  // el segundo buzo espera en cubierta y luego baja a la plataforma
  const x2 = ri(lerp(198, 214, w2));
  if (b2 === 0) R.actor(EL.buzoGelaAF, x2, cub, t, { dir: 1, anda: w2 > 0 && w2 < 1, pal: { C: '#d86a2a', c: '#a84e1e', o: '#a84e1e' } });
  const H = barcaCasco(O[0], O[1], 1, t, dy);
  const caer = (x0, ja, k) => { const u = ja, x = ri(x0 + 18 * u), y = ri(H.plataforma[1] + (u < 0.35 ? -10 * Math.sin(u / 0.35 * Math.PI / 2) : -10 + 60 * ((u - 0.35) / 0.65) ** 1.4));
    R.recorte([0, 0, 319, ri(H.flot)]); R.actor(EL.buzoGelaAF, x, y, t, { dir: 1, quieto: true, salto: 0, pal: k ? { C: '#d86a2a', c: '#a84e1e', o: '#a84e1e' } : undefined }); R.recorte(null); };
  // el primer buzo, de pie en la plataforma: hace el «OK» con la mano y se deja caer de espaldas
  if (j1 === 0) R.actor(EL.buzoGelaAF, 222, H.plataforma[1], t, { dir: 1, dedo: t > @1.6@ && t < @2.7@ });
  else if (j1 < 1) caer(222, j1, 0);
  if (b2 > 0 && j2 === 0) R.actor(EL.buzoGelaAF, ri(lerp(214, 222, b2)), ri(lerp(cub, H.plataforma[1], b2)), t, { dir: 1, pal: { C: '#d86a2a', c: '#a84e1e', o: '#a84e1e' } });
  else if (j2 > 0 && j2 < 1) caer(222, j2, 1);
  const tA = @2.9@ + (@3.45@ - @2.9@) * 0.62, tB = @4.35@ + (@4.85@ - @4.35@) * 0.62;
  salpica(254, H.flot, tA, t); salpica(254, H.flot, tB, t);
  if (t > tA + 0.3) burbujas(250, H.flot + 30, t, 4, 26, 1);
  if (t > tB + 0.3) burbujas(258, H.flot + 34, t, 4, 30, 2);
};

// ═══ 2 · C1: los buzos bajan con sus linternas hasta el pecio ═══
const linterna = (mx, my, dir, tx, ty, t) => {
  // el haz: un cono de luz que se abre hacia (tx, ty)
  const a = Math.atan2(ty - my, tx - mx), L = Math.hypot(tx - mx, ty - my) + 10;
  for (let d = 4; d < L; d += 1) { const w = 2 + d * 0.28; for (let s = -w; s <= w; s += 1) { const x = ri(mx + Math.cos(a) * d - Math.sin(a) * s), y = ri(my + Math.sin(a) * d + Math.cos(a) * s), f = (1 - d / L) * (1 - Math.abs(s) / (w + 1));
    if (f * 1.1 > bay(x, y) * 0.9) ac(x, y, hex('#fff4c0'), 0.22 + f * 0.25); } }
  R.rect(mx - 2, my - 2, mx + 2, my + 1, K); R.rect(mx - 1, my - 1, mx + 1, my, hex('#e8c030')); R.pset(mx + dir * 2, my - 1, hex('#fffbe0')); R.pset(mx + dir * 2, my, hex('#fffbe0'));
};
const sombraArena = (x, y, w, u) => { for (let i = -w; i <= w; i++) for (let j = 0; j < 2; j++) if (Math.abs(i) < w - j * 2 && bay(x + i, y + j) < u) ac(x + i, y + j, hex('#0a2a3a'), 0.4); };
const p2 = (t) => {
  T.gela(R, t, { lingotes: 0.12 });
  const uA = ease(tramo(t, @5.3@, @8.5@)), uB = ease(tramo(t, @5.7@, @9.0@)), flo = (k) => ri(Math.sin(t * 1.8 + k) * 1.2);
  const xA = ri(lerp(200, 96, uA)), yA = ri(lerp(52, 156, uA)) + flo(0), xB = ri(lerp(244, 224, uB)), yB = ri(lerp(56, 158, uB)) + flo(2);
  const hallan = t > @9.55@;
  sombraArena(xA + 7, 161, 6, Math.max(0, 1 - (156 - yA) / 50) * 0.8); sombraArena(xB + 7, 162, 6, Math.max(0, 1 - (158 - yB) / 50) * 0.8);
  const rA = R.actor(EL.buzoGelaAF, xA, yA, t, { dir: 1, dedo: hallan && t < @10.7@, sorpresa: hallan, sostiene: hallan ? undefined : [xA + 19, yA - 15] });
  const rB = R.actor(EL.buzoGelaAF, xB, yB, t, { dir: -1, sorpresa: t > @9.8@, sostiene: [xB - 5, yB - 14], pal: { C: '#d86a2a', c: '#a84e1e', o: '#a84e1e' } });
  // los haces barren el pecio y, en «found», se quedan sobre los lingotes enterrados
  const bx = hallan ? 176 : 150 + Math.sin(t * 1.3) * 40, by = hallan ? 162 : 146 + Math.sin(t * 0.9) * 6;
  if (!hallan) linterna(rA.mano[0] + 2, rA.mano[1], 1, bx, by, t);
  linterna(rB.mano[0] - 2, rB.mano[1], -1, hallan ? 182 : 210 + Math.sin(t * 1.1) * 26, hallan ? 160 : 150, t);
  burbujas(xA + 9, yA - 25, t, 4, 40, 3); burbujas(xB + 6, yB - 25, t + 0.5, 4, 40, 4);
  if (hallan) { const p = tramo(t, @9.6@, @9.85@); if (p > 0) R.icono('!', xA + 5, ri(yA - 42 - p * 3), hex('#ffe060'), K, 2); }
  T.gelaDelante(R, t);
};

// ═══ 3 · C2: la mano aparta la arena y salen los lingotes ═══
const p3 = (t) => {
  const s = ease(tramo(t, @11.3@, @15.9@)), barre = s > 0 && s < 1, va = tramo(t, @16.3@, @17.2@);
  const wx = ri(276 + (barre ? Math.sin(t * 6.5) * 11 : 0) + va * 70), wy = ri(152 + (barre ? Math.cos(t * 6.5) * 3 : 0) + va * 10);
  T.gela(R, t, { camara: 'cerca', lingotes: 0.2 + 0.8 * s, mano: [wx - 16, wy + 6] });
  // más lingotes al fondo, que asoman según se va la arena (son decenas)
  for (let k = 0; k < 7; k++) T.c_lingote(R, 128 + k * 14 + (k % 2) * 4, 134 - (k % 3), t, { escala: 1.1, ang: (hh(k, 1, 4) - 0.5) * 0.5, arena: 1 - s * (0.6 + 0.4 * hh(k, 2, 4)), dk: (c) => mez(c, hex('#4a8aa8'), 0.3), fase: k * 0.37 });
  if (wx < 330) T.brazo(R, 340, 136, wx, wy, '#2a5ab0', -1, { puno: '#1e4488' });
  burbujas(300, 60, t, 5, 60, 5);
  T.gelaDelante(R, t, { camara: 'cerca' });
};

// ═══ 4 · el muelle: la prensa y el bocadillo con la ciudad de los anillos ═══
const HOR4 = 66;
const fondo4 = () => fijo('f4', () => {
  const CS = PL('#5090cc', '#62a0d6', '#7cb2de', '#98c4e6', '#b4d4ec', '#cfe2f0');
  for (let y = 0; y < HOR4; y++) for (let x = 0; x < 320; x++) R.pset(x, y, ton(CS, y / HOR4 * 5 + (hh(x >> 3, y >> 1, 21) - 0.5) * 0.3, x, y));
  // el espigón con el faro rojo y blanco, al fondo a la derecha, y la costa en la bruma
  for (let x = 0; x < 320; x++) { const y0 = ri(58 + 3 * Math.sin(x * 0.03) + 2 * Math.sin(x * 0.09)); if (x < 170) for (let y = y0; y < HOR4; y++) R.pset(x, y, ton(PL('#a0acb8', '#b0b8c2'), (y - y0) * 0.2 + hh(x >> 2, y, 22), x, y)); }
  R.rect(180, 62, 300, 66, hex('#8a8478')); for (let x = 180; x < 300; x += 4) { R.pset(x, 62, hex('#b4ac9c')); R.pset(x + 2, 64, hex('#6a665e')); }
  R.rect(268, 46, 274, 62, hex('#f4f0e8')); for (const y of [49, 54, 59]) R.rect(268, y, 274, y + 1, hex('#c83a3a')); R.rect(266, 44, 276, 46, hex('#3a3a44')); R.rect(269, 41, 273, 44, hex('#f8e8a0'));
  const MS = PL('#7ab0d0', '#5a98c4', '#4282b4', '#336ea2', '#285e92');
  for (let y = HOR4; y < 104; y++) for (let x = 0; x < 320; x++) R.pset(x, y, ton(MS, (y - HOR4) / 38 * 4 + Math.sin(x * 0.2 + y * 1.2) * 0.4, x, y));
  // el borde del muelle: sillares grandes con juntas y algas, y el pavimento de losas con manchas y un charco
  for (let y = 104; y < 114; y++) for (let x = 0; x < 320; x++) { const jx = (x + (y > 108 ? 9 : 0)) % 22 === 0, jy = y === 104 || y === 109; R.pset(x, y, jx || jy ? hex('#5a564e') : ton(PL('#b4ac9a', '#a09888', '#8a8274'), (y - 104) * 0.2 + hh(x >> 1, y, 23) * 0.9, x, y)); if (y > 111 && hh(x, y, 24) < 0.2) R.pset(x, y, hex('#3a5a3a')); }
  for (let y = 114; y < 180; y++) for (let x = 0; x < 320; x++) { const fy = (y - 114) / 66, ancho = 26 + fy * 20, row = Math.floor((y - 114) / (8 + fy * 6)), jx = Math.abs(((x + row * 13) % ri(ancho))) < 1, jy = ((y - 114) % ri(8 + fy * 6)) === 0;
    let c = ton(PL('#d8ccb4', '#c8bca4', '#b4a890', '#a09480'), 1 + fy * 1.4 + (hh(x >> 2, y >> 1, 25) - 0.5) * 1.2, x, y); if (jx || jy) c = hex('#8a8070'); if (hh(x >> 3, y >> 2, 26) < 0.06) c = mez(c, hex('#5a5048'), 0.3); R.pset(x, y, c); }
  for (let j = -4; j <= 4; j++) for (let i = -14; i <= 14; i++) if ((i * i) / 196 + (j * j) / 16 < 1) R.pset(262 + i, 170 + j, (i + j) % 5 === 0 ? hex('#c8dcec') : hex('#8aa8c0'));
  // el noray con su cabo, la caja de pescado y el cabo enrollado
  R.rect(22, 108, 34, 122, K); R.rect(23, 109, 33, 121, hex('#3a3e46')); R.rect(21, 106, 35, 109, K); R.rect(22, 107, 34, 108, hex('#5a5e66')); R.pset(25, 112, hex('#6a6e76'));
  for (let k = 0; k < 4; k++) { R.disco(296, 160 - k, 10 - k * 2, K); R.disco(296, 160 - k, 9 - k * 2, k % 2 ? hex('#c8a870') : hex('#b0905a')); }
  R.rect(270, 130, 300, 146, K); R.rect(271, 131, 299, 145, hex('#4a8ac0')); R.rect(271, 131, 299, 133, hex('#7ab0e0')); for (let x = 274; x < 298; x += 5) R.pset(x, 138, hex('#2a5a90'));
});
const bocadillo = (x0, y0, x1, y1, tx, ty, u) => {
  if (u <= 0) return; const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, s = Math.min(1, u * 1.3), X0 = ri(cx - (cx - x0) * s), X1 = ri(cx + (x1 - cx) * s), Y0 = ri(cy - (cy - y0) * s), Y1 = ri(cy + (y1 - cy) * s);
  R.poligono([[ri(cx - 6), Y1 - 1], [ri(cx + 4), Y1 - 1], [tx, ty]], K); R.poligono([[ri(cx - 4), Y1 - 2], [ri(cx + 2), Y1 - 2], [tx, ty - 2]], BL);
  R.rect(X0 + 2, Y0, X1 - 2, Y1, K); R.rect(X0, Y0 + 2, X1, Y1 - 2, K); R.rect(X0 + 2, Y0 + 1, X1 - 2, Y1 - 1, BL); R.rect(X0 + 1, Y0 + 2, X1 - 1, Y1 - 2, BL);
  R.rect(X0 + 2, Y1 - 3, X1 - 2, Y1 - 2, hex('#dde4ea'));
  return s >= 1;
};
// la ciudad de los anillos en pequeño: agua y tierra alternas, la muralla dorada y el templo blanco en el centro
const anillos = (cx, cy, r, t) => {
  const tonos = [hex('#2a6aa8'), hex('#5a9a4a'), hex('#3a8ac8'), hex('#6aaa52'), hex('#4a9ad8')];
  for (let i = 0; i < 5; i++) R.disco(cx, cy, ri(r * (1 - i * 0.17)), tonos[i]);
  for (let a = 0; a < 6.28; a += 0.08) { R.pset(ri(cx + Math.cos(a) * r * 0.83), ri(cy + Math.sin(a) * r * 0.83), hex('#e8b830')); R.pset(ri(cx + Math.cos(a) * r * 0.49), ri(cy + Math.sin(a) * r * 0.49), hex('#d8603a')); }
  R.disco(cx, cy, Math.max(2, ri(r * 0.28)), hex('#ece6d8')); R.rect(cx - 2, cy - 3, cx + 2, cy, hex('#fff0a0')); R.pset(cx, cy - 4, hex('#e8b830'));
  R.linea(cx, cy + ri(r * 0.3), cx, cy + r, hex('#3a8ac8'));
  const g = (t * 1.5) % 6.28; R.pset(ri(cx + Math.cos(g) * r * 0.83), ri(cy + Math.sin(g) * r * 0.83), BL);
};
const p4 = (t) => {
  fondo4();
  nubes(t, [40, 32, 50]);
  brillosMar(t, HOR4 + 1, 103, 40);
  gaviotas(t, 30);
  // la barca de buceo amarrada, más pequeña, a la izquierda, que se mece
  const dy = Math.sin(t * 1.4) * 1.2; barcaFondo(44, 104, 0.62, t, dy); barcaCasco(44, 104, 0.62, t, dy);
  R.linea(28, 108, 66, ri(96 + dy), hex('#c8a870'));
  // una gaviota posada en el noray que mueve la cabeza
  const gx = 28, gy = 105; R.rect(gx - 3, gy - 4, gx + 3, gy, K); R.rect(gx - 2, gy - 3, gx + 2, gy - 1, hex('#f4f4f0')); R.rect(gx - 2, gy - 2, gx, gy - 1, hex('#9aa0aa'));
  const gc = Math.sin(t * 2) > 0 ? 1 : -1; R.rect(gx + gc * 2, gy - 6, gx + gc * 2 + 1, gy - 4, hex('#f4f4f0')); R.pset(gx + gc * 4, gy - 5, hex('#e8a030'));
  // el arqueólogo detrás de la mesa, que habla y señala los lingotes
  R.actor(EL.buzoGelaAF, 150, 135, t, { dir: 1, habla: Math.sin(t * 6) > 0 && t < @19.5@, dedo: t > @18.0@ && t < @19.6@ });
  // la mesa plegable con su mantel azul y los lingotes, que brillan con cada flash
  R.rect(112, 128, 208, 132, K); R.rect(113, 128, 207, 131, hex('#4a7ac4')); R.rect(110, 131, 210, 147, K);
  // el mantel con sus pliegues (luz y sombra alternas) y el dobladillo
  for (let y = 132; y < 147; y++) for (let x = 111; x < 210; x++) { const f = Math.sin((x - 111) * 0.42 + (y - 132) * 0.05); R.pset(x, y, ton(PL('#1e4488', '#2a5aa8', '#3a6ab8', '#5a8ad0'), 1.5 + f * 1.1 - (y - 132) * 0.04, x, y)); }
  for (let x = 111; x < 210; x++) { R.pset(x, 146 + (Math.sin(x * 0.42) > 0.3 ? 1 : 0), K); if (x % 6 === 0) R.pset(x, 144, hex('#e8b830')); }
  // la caja amarilla con más lingotes, en el suelo, y las botellas y la bolsa de buceo a la izquierda
  R.rect(84, 150, 110, 168, K); R.rect(85, 151, 109, 167, hex('#e8c030')); R.rect(85, 151, 109, 153, hex('#fff0a0')); R.rect(85, 164, 109, 167, hex('#b89020')); for (let x = 88; x < 108; x += 5) R.rect(x, 156, x + 2, 161, hex('#b89020'));
  for (let k = 0; k < 3; k++) T.c_lingote(R, 91 + k * 8, 151, t, { escala: 0.8, ang: (k - 1) * 0.3, fase: k, sinSombra: true });
  for (let i = 0; i < 3; i++) { const bx = 8 + i * 9; R.rect(bx, 138, bx + 7, 170, K); R.rect(bx + 1, 139, bx + 6, 170, hex('#e8c030')); R.rect(bx + 1, 139, bx + 2, 170, hex('#fff0a0')); R.rect(bx + 2, 134, bx + 5, 138, hex('#3a3a44')); }
  R.rect(36, 158, 66, 172, K); R.rect(37, 159, 65, 171, hex('#2a2a32')); R.rect(37, 159, 65, 161, hex('#4a4a56')); R.linea(40, 158, 48, 150, K); R.linea(62, 158, 54, 150, K); R.linea(48, 150, 54, 150, K); R.rect(44, 164, 58, 165, hex('#2a5ab0'));
  // la cámara de la tele en su trípode, con la luz roja que parpadea
  R.linea(252, 128, 244, 170, K); R.linea(252, 128, 260, 170, K); R.linea(252, 128, 252, 170, K); R.rect(242, 114, 264, 128, K); R.rect(243, 115, 263, 127, hex('#3a3a44')); R.rect(243, 115, 263, 116, hex('#5a5a66')); R.disco(240, 121, 4, K); R.disco(240, 121, 3, hex('#2a3a5a')); R.pset(239, 120, hex('#8ab8e8'));
  if (Math.sin(t * 4) > 0) { R.pset(261, 117, hex('#ff3a3a')); R.pset(262, 117, hex('#ff3a3a')); }
  R.linea(118, 146, 126, 168, K); R.linea(119, 146, 127, 168, hex('#9aa0aa')); R.linea(202, 146, 194, 168, K); R.linea(201, 146, 193, 168, hex('#9aa0aa'));
  for (let i = -10; i <= 90; i++) if (hh(i, 1, 31) < 0.7) ac(110 + i, 169, hex('#3a3428'), 0.35);
  const fl = [@18.4@, @19.3@, @21.25@], fz = fl.some((f) => t > f && t < f + 0.12);
  for (const [lx, ly, k] of [[134, 129, 0], [158, 130, 1], [182, 129, 2]]) T.c_lingote(R, lx, ly, t, { escala: 1.7, ang: (k - 1) * 0.08, fase: k * 0.4, brillo: fz ? 0.8 : 0 });
  // el fotógrafo levanta la cámara y dispara; la reportera tiende el micro
  const sube = t > @18.1@ && t < @21.8@;
  const rf = R.actor(EL.fotografoSJ, 116, 174, t, { dir: 1, sostiene: sube ? [138, 152] : undefined, sorpresa: false });
  if (sube) { const [cx, cy] = rf.mano; R.rect(cx - 1, cy - 4, cx + 6, cy + 1, K); R.rect(cx, cy - 3, cx + 5, cy, hex('#3a3a44')); R.disco(cx + 6, cy - 1, 2, K); R.pset(cx + 6, cy - 1, hex('#8ab8e8')); R.rect(cx + 1, cy - 6, cx + 3, cy - 4, K); R.pset(cx + 2, cy - 5, hex('#f4f4f0'));
    if (fz) { for (let r = 2; r < 10; r++) for (const [dx, dy2] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) ac(cx + 2 + dx * r, cy - 5 + dy2 * r, BL, 0.9 - r * 0.08); R.disco(cx + 2, cy - 5, 3, BL); } }
  if (fz) for (let y = 100; y < 180; y++) for (let x = 80; x < 240; x += 2) ac(x + (y & 1), y, BL, 0.12);
  R.actor(EL.reporteraSJ, 206, 172, t, { dir: -1, habla: t > @19.6@ && t < @21.6@ && Math.sin(t * 8) > 0 });
  // «the orichalcum of Atlantis»: el bocadillo con la ciudad de los anillos (la leyenda, con su chispa dorada)
  const ub = tramo(t, @20.0@, @20.35@);
  if (bocadillo(196, 52, 256, 104, 214, 146, ub)) { anillos(226, 77, 19, t); for (let k = 0; k < 4; k++) { const a = t * 2 + k * 1.57; if (Math.sin(t * 5 + k) > 0) R.pset(ri(226 + Math.cos(a) * 23), ri(77 + Math.sin(a) * 21), hex('#e8b830')); } }
};

// ═══ 5 · C3: el buzo sube el lingote a la luz; un pez lo sigue ═══
const pez = (x, y, dir, t, k = 0) => {
  x = ri(x); y = ri(y); const c = (i) => ri(x + i * dir), co = Math.sin(t * 14 + k) > 0 ? 1 : 0;
  R.poligono([[c(-4), y], [c(-8), y - 3 - co], [c(-8), y + 3 - co]], K); R.poligono([[c(-4), y], [c(-7), y - 2 - co], [c(-7), y + 2 - co]], hex('#9aa8b4'));
  for (let i = -4; i <= 4; i++) { const h2 = i < -2 || i > 2 ? 1 : 2; R.linea(c(i), y - h2 - 1, c(i), y + h2 + 1, K); R.linea(c(i), y - h2, c(i), y + h2, i === -1 ? hex('#2a2a34') : i > 2 ? hex('#c8d4dc') : hex('#aebcc6')); R.pset(c(i), y - h2, hex('#e8f0f4')); }
  R.pset(c(3), y - 1, K); R.pset(c(5), y, K);
};
const p5 = (t) => {
  const g = T.gela(R, t, { camara: 'subida', luz: 0.55 + 0.45 * tramo(t, @23.2@, @25.6@) });
  const [[x0, y0], [x1, y1]] = g.subida, u = ease(tramo(t, @22.45@, @26.5@)), e = ease(tramo(t, @26.55@, @27.3@));
  let fx = lerp(x0, x1, u), fy = lerp(y0, y1, u); if (e > 0) { fx = lerp(x1, g.emerge[0], e); fy = lerp(y1, g.emerge[1], e); }
  const bri = tramo(t, @24.0@, @25.6@);
  // el pez curioso va detrás del lingote, un poco por debajo
  const v = ease(tramo(t, @22.9@, @27.2@)); pez(lerp(x0 - 30, x1 - 10, v) + Math.sin(t * 3) * 3, lerp(y0 + 4, y1 + 16, v) + Math.sin(t * 2.3) * 2, 1, t);
  const r = R.actor(EL.buzoGelaAF, ri(fx - 7), ri(fy), t, { dir: 1, sostiene: [ri(fx + 14), ri(fy - 22)], sonrisa: bri > 0.6 });
  T.c_lingote(R, r.mano[0] + 3, r.mano[1] + 1, t, { escala: 1.3, ang: -0.25, sinSombra: true, brillo: bri });
  if (e < 0.8) burbujas(fx + 2, fy - 26, t, 5, 30, 6);
  salpica(g.emerge[0] + 6, g.superficie ?? 65, @27.05@, t);
  T.gelaDelante(R, t, { camara: 'subida' });
};

// ═══ 6 · la cubierta: el lingote mojado y un «?» para cada uno ═══
const HOR6 = 66;
const fondo6 = () => fijo('f6', () => {
  const CS = PL('#5898d4', '#6ca8dc', '#86bae4', '#a2cce8', '#c0dcee');
  for (let y = 0; y < HOR6; y++) for (let x = 0; x < 320; x++) R.pset(x, y, ton(CS, y / HOR6 * 4.2 + (hh(x >> 3, y >> 1, 41) - 0.5) * 0.3, x, y));
  const MS = PL('#78aed0', '#5898c2', '#4282b2', '#336ea0');
  for (let y = HOR6; y < 104; y++) for (let x = 0; x < 320; x++) R.pset(x, y, ton(MS, (y - HOR6) / 38 * 3 + Math.sin(x * 0.22 + y * 1.3) * 0.45, x, y));
  // la amurada blanca de la barca con su regala azul, los candeleros y el salvavidas
  for (let y = 100; y < 124; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y < 104 ? (y === 100 ? K : hex('#2a5ab0')) : ton(PL('#ffffff', '#eef0f0', '#dadede', '#c4cacc'), (y - 104) * 0.14 + (hh(x >> 2, y, 42) - 0.5) * 0.5, x, y));
  for (let x = 0; x < 320; x++) { R.pset(x, 101, hex('#5a8ad0')); if (x % 40 === 0) { R.rect(x, 108, x + 2, 122, hex('#c4cacc')); R.pset(x, 108, hex('#9aa0aa')); } if (hh(x, 1, 45) < 0.1) R.pset(x, 118 + ri(hh(x, 2, 45) * 4), hex('#a8b0b4')); }
  for (let x = 6; x < 320; x += 34) { R.rect(x, 78, x + 1, 100, hex('#9aa0aa')); R.pset(x, 78, hex('#e8ecf0')); } R.linea(0, 80, 319, 80, hex('#c8ccd4')); R.linea(0, 89, 319, 89, hex('#aab0b8'));
  R.disco(270, 112, 9, K); R.disco(270, 112, 8, hex('#f07a2a')); R.disco(270, 112, 4, K); R.disco(270, 112, 3, hex('#dadede')); for (const a of [0.8, 2.4, 3.9, 5.5]) { R.pset(ri(270 + Math.cos(a) * 6), ri(112 + Math.sin(a) * 6), hex('#f4f4f0')); R.pset(ri(270 + Math.cos(a) * 7), ri(112 + Math.sin(a) * 7), hex('#f4f4f0')); }
  // las botellas amarillas en su soporte, a la izquierda
  for (let i = 0; i < 4; i++) { const bx = 8 + i * 9; R.rect(bx, 84, bx + 7, 122, K); R.rect(bx + 1, 85, bx + 6, 122, hex('#e8c030')); R.rect(bx + 1, 85, bx + 2, 122, hex('#fff0a0')); R.rect(bx + 5, 85, bx + 6, 122, hex('#b89020')); R.rect(bx + 2, 80, bx + 5, 84, hex('#3a3a44')); R.rect(bx + 1, 94, bx + 6, 95, hex('#3a3a44')); }
  // la cubierta de teca: tablas con juntas negras en perspectiva, mojada a trozos
  for (let y = 124; y < 180; y++) for (let x = 0; x < 320; x++) { const fy = (y - 124) / 56, xx = (x - 160) / (0.7 + fy * 0.6) + 160, jt = Math.abs((xx % 18) - 9) > 8.2;
    let c = ton(PL('#c89a62', '#b8884e', '#a07440', '#8a6234'), 0.6 + fy * 1.6 + (hh(ri(xx / 18), y >> 2, 43) - 0.5) * 1.1 + Math.sin(y * 0.9 + ri(xx / 18)) * 0.25, x, y); if (jt) c = hex('#2a1e16');
    if (hh(x >> 4, y >> 3, 44) < 0.12) c = mez(c, hex('#5a4028'), 0.35); R.pset(x, y, c); }
  // el cabo enrollado y la aleta suelta
  for (let k = 0; k < 4; k++) { R.disco(52, 166 - k, 11 - k * 2, K); R.disco(52, 166 - k, 10 - k * 2, k % 2 ? hex('#e8e0c8') : hex('#c8c0a8')); }
  R.rect(228, 140, 262, 156, K); R.rect(229, 141, 261, 155, hex('#2a2a32')); R.rect(229, 141, 261, 143, hex('#4a4a56')); R.rect(234, 148, 256, 149, hex('#2a5ab0')); R.disco(244, 140, 3, K);
  R.poligono([[268, 168], [300, 160], [306, 166], [272, 174]], K); R.poligono([[269, 168], [299, 161], [304, 166], [272, 172]], hex('#2a2a32')); R.linea(272, 168, 300, 162, hex('#4a4a56'));
});
const p6 = (t) => {
  const roll = ri(Math.sin(t * 1.3) * 1.5);
  fondo6();
  nubes(t, [34, 26, 46]);
  brillosMar(t, HOR6 + 1, 91, 30);
  gaviotas(t + 7, 30);
  // la bandera de buceo en su asta, que ondea
  R.rect(222, 48, 223, 100, hex('#9aa0aa')); for (let i = 0; i < 18; i++) { const w = ri(Math.sin(t * 6 - i * 0.5) * 1.3); for (let j = 0; j <= 11; j++) { if (i > 13 && Math.abs(j - 5.5) < (i - 13) * 1.3) continue; R.pset(224 + i, 50 + j + w, j === 0 || j === 11 ? K : i >= 9 ? hex('#2a5ab0') : hex('#f4f4f0')); } }
  // la fotógrafa, detrás de la nevera; el patrón y el buzo a los lados
  const sube = t > @29.5@ && t < @30.5@, fz = t > @30.0@ && t < @30.12@, real = t > @30.65@;
  const rf = R.actor(EL.fotografaEN, 170, 150, t, { dir: -1, sostiene: sube ? [166, 124] : undefined, sorpresa: real });
  if (sube) { const [cx, cy] = rf.mano; R.rect(cx - 5, cy - 4, cx + 1, cy + 1, K); R.rect(cx - 4, cy - 3, cx, cy, hex('#3a3a44')); R.disco(cx - 6, cy - 1, 2, K); if (fz) { R.disco(cx - 3, cy - 6, 3, BL); for (let r = 3; r < 9; r++) { ac(cx - 3 + r, cy - 6, BL, 0.8); ac(cx - 3 - r, cy - 6, BL, 0.8); ac(cx - 3, cy - 6 - r, BL, 0.8); } } }
  // la nevera azul con la toalla mojada encima
  for (let i = -24; i <= 24; i++) ac(160 + i, 172, K, 0.35);
  R.rect(136, 144, 184, 171, K); R.rect(137, 145, 183, 170, hex('#3a7ac8')); R.rect(137, 145, 183, 149, hex('#6aa4e0')); R.rect(137, 166, 183, 170, hex('#2a5aa0')); R.rect(137, 145, 138, 170, hex('#5a94d8')); R.rect(152, 156, 168, 159, K); R.rect(153, 157, 167, 158, hex('#e8ecf0'));
  R.poligono([[140, 143], [180, 143], [182, 154], [176, 151], [168, 155], [160, 151], [152, 155], [144, 151], [138, 154]], K); R.poligono([[141, 144], [179, 144], [180, 152], [176, 149], [168, 153], [160, 149], [152, 153], [144, 149], [139, 152]], hex('#f2eee6'));
  for (let x = 142; x < 178; x += 4) R.pset(x, 146, hex('#c8c0b0'));
  // el lingote se posa en la toalla (lo deja el buzo) y brilla en «real»
  const pon = ease(tramo(t, @27.8@, @28.4@));
  const rb = R.actor(EL.buzoGelaAF, 108, 174, t, { dir: 1, sostiene: pon < 1 ? [ri(lerp(132, 146, pon)), ri(lerp(150, 146, pon))] : undefined, sorpresa: real });
  const lx = pon < 1 ? rb.mano[0] + 6 : 154, ly = pon < 1 ? rb.mano[1] + 1 : 145;
  T.c_lingote(R, lx, ly, t, { escala: 2.2, ang: 0, sinSombra: pon < 1, brillo: real ? Math.min(1, (t - @30.65@) * 3) * 0.9 : 0 });
  // gotas que caen del lingote y de la toalla
  for (let k = 0; k < 5; k++) { const u = (t * 1.2 + k * 0.23) % 1, x = 142 + k * 9; R.pset(x, ri(154 + u * 16), hex('#bfe6f6')); }
  R.actor(EL.buzo68bAF, 198, 176, t, { dir: -1, habla: t < @28.6@ && Math.sin(t * 7) > 0, sorpresa: real });
  // «everyone wonders»: un «?» para cada uno, uno detrás de otro
  for (const [qx, qy, t0] of [[202, 136, @28.75@], [176, 112, @29.05@], [112, 134, @29.35@]]) { const p = tramo(t, t0, t0 + 0.2); if (p > 0 && !real) R.icono('?', qx, ri(qy - p * 3 + Math.sin(t * 4 + qx) * 0.8), BL, K, 2); }
};

// ═══ 7 · J2, la mesa del estudio: GAG 2, el imán ═══
const p7 = (t) => {
  T.estudio(R, t, { camara: 'mesa', sin: ['cesta'] });
  T.c_pecera(R, 142, 146, t, { escala: 2, hunde: 0.4, glu: 0.2 });
  // el lingote, sobre la mesa
  T.c_lingote(R, 200, 145, t, { escala: 1.7, fase: 0.3 });
  // Atom entra con el imán, lo acerca al lingote (nada), lo sube a su cabeza y se le pega
  const llega = ease(tramo(t, @31.7@, @32.35@)), sube = ease(tramo(t, @33.15@, @33.75@)), pega = t > @33.8@;
  const ax = ri(lerp(282, 226, llega));
  const pose = pega ? 'brazos' : llega < 1 ? 'camina' : 'sostiene';
  const rA = T.AT.atom(R, ax, 150, t, { s: 2, dir: -1, pose, cara: pega ? 'sorpresa' : t > @32.7@ ? 'normal' : 'sonrisa' });
  const cx = rA.centro[0], cy = rA.centro[1];
  if (!pega) {
    const mx = ri(lerp(rA.mano[0] - 2, cx + 8, sube)), my = ri(lerp(rA.mano[1], cy - 16, sube));
    T.c_gagAF(R, mx, my, t, { tipo: 'iman', escala: 2, dir: -1 });
    const nada = tramo(t, @32.6@, @32.85@); if (nada > 0 && sube === 0) R.icono('?', 196, ri(118 - nada * 3), BL, K, 2);
  } else {
    const tiem = ri(Math.sin(t * 40) * (t < @34.4@ ? 1 : 0));
    T.c_gagAF(R, cx + 9 + tiem, cy - 15, t, { tipo: 'iman', escala: 2, dir: -1, pega: 1 });
    if (t < @35.2@) R.icono('!', cx - 22, ri(cy - 34 + Math.sin(t * 8) * 1), hex('#ffd34a'), K, 2);
  }
};

// ═══ 8 · J1, el estudio entero: en la pizarra, cobre y cinc se funden en un lingote dorado ═══
const TIZA = hex('#e8efe8'), TIZAc = hex('#f0a070'), TIZAz = hex('#a8c4dc'), TIZAo = hex('#f8e070');
const trazo = (Q, u, c) => { for (let k = 0; k < Q.length; k++) { const f = Math.min(1, Math.max(0, u * Q.length - k)); if (f <= 0) break; const [a, b, x, y] = Q[k]; R.linea(a, b, ri(a + (x - a) * f), ri(b + (y - b) * f), c); } };
const pizarraAleacion = (t) => {
  const uc = tramo(t, @36.9@, @37.4@), uz = tramo(t, @37.7@, @38.2@), uf = tramo(t, @38.25@, @38.9@), ul = tramo(t, @39.1@, @39.6@);
  // el trozo de cobre (rojizo) y el de cinc (gris azulado), con su «+»
  const pep = (cx, cy, c, u) => { const Q = [[cx - 7, cy + 2, cx - 4, cy - 4], [cx - 4, cy - 4, cx + 3, cy - 5], [cx + 3, cy - 5, cx + 7, cy], [cx + 7, cy, cx + 3, cy + 5], [cx + 3, cy + 5, cx - 7, cy + 2]]; trazo(Q, u, c); if (u >= 1) for (let i = -4; i < 5; i += 2) for (let j = -3; j < 4; j += 2) if (hh(i, j, cx) < 0.5) R.pset(cx + i, cy + j, c); };
  pep(134, 44, TIZAc, uc); pep(182, 44, TIZAz, uz);
  if (uz > 0.5) { R.linea(155, 44, 161, 44, TIZA); R.linea(158, 41, 158, 47, TIZA); }
  // las flechas al crisol, el crisol con el fuego debajo
  if (uf > 0) { trazo([[140, 52, 150, 62], [150, 62, 147, 60]], uf, TIZA); trazo([[176, 52, 166, 62], [166, 62, 169, 60]], uf, TIZA);
    trazo([[146, 64, 149, 74], [149, 74, 167, 74], [167, 74, 170, 64], [170, 64, 146, 64]], uf, TIZA);
    if (uf >= 1) { for (let i = 0; i < 5; i++) { const fx = 150 + i * 4, fl = ri(Math.sin(t * 12 + i) * 1.5); R.linea(fx, 80, fx + 1, 76 + fl, TIZAc); } for (let i = 148; i < 169; i++) if ((i + ri(t * 6)) % 3) R.pset(i, 66, TIZAo); } }
  // la flecha hacia abajo y el lingote dorado, que brilla
  if (ul > 0) { trazo([[158, 80, 158, 82]], ul, TIZA); trazo([[146, 86, 150, 82], [150, 82, 172, 82], [172, 82, 170, 88], [170, 88, 146, 88], [146, 88, 146, 86]], ul, TIZAo);
    if (ul >= 1) { for (let x = 149; x < 170; x++) for (let y = 84; y < 88; y++) if ((x + y) % 2 === 0) R.pset(x, y, TIZAo); const s = Math.sin(t * 6) > 0 ? 3 : 2; R.linea(176 - s, 82, 176 + s, 82, TIZAo); R.linea(176, 82 - s, 176, 82 + s, TIZAo); } }
};
const p8 = (t) => {
  T.estudio(R, t, { sin: ['cerebro', 'cesta'], pizarra: (R2, t2) => pizarraAleacion(t2) });
  T.c_pecera(R, 245, 134, t, { escala: 0.8, hunde: 0.4 });
  // Atom entra y señala en la pizarra lo que se va dibujando
  const llega = ease(tramo(t, @35.5@, @36.6@)), ax = ri(lerp(300, 206, llega));
  const ve = t > @39.4@;
  T.AT.atom(R, ax, 160, t, { dir: -1, pose: llega < 1 ? 'camina' : (Math.floor(t * 1.2) % 3 === 2 && !ve ? 'quieto' : 'senala'), cara: ve ? 'sonrisa' : 'normal', habla: llega >= 1 ? 0.6 : 0 });
  T.estudioDelante(R, t, {});
};

// ═══ 9 · el ágora, hacia el 500 a. C.: un lingote dorado se paga con un montón de monedas ═══
const fondo9 = () => fijo('f9', () => {
  const CS = PL('#4a8ad0', '#5c9ad8', '#74acde', '#8ebee6', '#acd0ec', '#cadfee');
  for (let y = 0; y < 96; y++) for (let x = 0; x < 320; x++) R.pset(x, y, ton(CS, y / 96 * 5 + (hh(x >> 3, y >> 1, 51) - 0.5) * 0.3, x, y));
  // la colina con el templo, los cipreses y los olivos; las casas encaladas con sus tejas
  const yC = (x) => 66 + 10 * Math.cos((x - 70) * 0.018) + 2 * Math.sin(x * 0.1);
  for (let x = 0; x < 320; x++) for (let y = ri(yC(x)); y < 100; y++) R.pset(x, y, ton(PL('#c8b48a', '#b49e74', '#9a865e', '#7e7050'), (y - yC(x)) * 0.12 + (hh(x >> 1, y >> 1, 52) - 0.5) * 1.3, x, y));
  const tx = 70, ty = ri(yC(70)) - 1; R.rect(tx - 22, ty - 3, tx + 22, ty, hex('#cfc6b0')); for (let i = -20; i <= 20; i += 4) { R.rect(tx + i, ty - 14, tx + i + 1, ty - 3, hex('#ece6d8')); R.pset(tx + i + 1, ty - 14, hex('#b8ae9a')); }
  R.rect(tx - 22, ty - 17, tx + 22, ty - 14, hex('#e6dece')); R.poligono([[tx - 23, ty - 17], [tx + 23, ty - 17], [tx, ty - 24]], hex('#efe8da')); R.linea(tx - 23, ty - 17, tx, ty - 24, hex('#b8ae9a'));
  for (const [cx, h2] of [[20, 16], [128, 14], [140, 18]]) { for (let j = 0; j < h2; j++) { const w = ri(3 * Math.sin(j / h2 * Math.PI) + 1); R.rect(cx - w, ri(yC(cx)) - j, cx + w, ri(yC(cx)) - j, j % 3 ? hex('#2a4a2a') : hex('#3a5a32')); } }
  for (let i = 0; i < 40; i++) { const bx = ri(hh(i, 1, 53) * 320), w = 6 + ri(hh(i, 2, 53) * 10), hg = 5 + ri(hh(i, 3, 53) * 6), by = 90 + ri(hh(i, 4, 53) * 10);
    R.rect(bx, by - hg, bx + w, by, hex('#f0eadc')); R.rect(bx + w - 2, by - hg, bx + w, by, hex('#cfc4b0')); R.rect(bx - 1, by - hg - 2, bx + w + 1, by - hg, hex('#b8603a')); for (let k = bx; k < bx + w; k += 2) R.pset(k, by - hg - 2, hex('#d87a4a')); if (w > 9) R.rect(bx + 3, by - hg + 3, bx + 4, by - hg + 5, hex('#4a3a2a')); }
  // el suelo de tierra batida con losas sueltas y guijarros
  for (let y = 100; y < 180; y++) for (let x = 0; x < 320; x++) { let c = ton(PL('#d8c49a', '#c8b086', '#b49a72', '#a08660'), 0.8 + (y - 100) / 80 * 1.6 + (hh(x >> 2, y >> 1, 54) - 0.5) * 1.2, x, y); if (hh(x, y, 55) < 0.02) c = hex('#8a7456'); if (hh(x >> 3, y >> 3, 56) < 0.08 && ((x + y) & 7) === 0) c = hex('#e8dcc0'); R.pset(x, y, c); }
  // el puesto: los postes, el estante del fondo con ánforas y cuencos
  for (const px of [72, 246]) { R.rect(px, 84, px + 4, 150, K); R.rect(px + 1, 84, px + 3, 150, hex('#7a5232')); R.rect(px + 1, 84, px + 1, 150, hex('#9a6c44')); }
  R.rect(80, 100, 240, 144, K); R.rect(81, 101, 239, 143, hex('#6a4a2e')); for (let y = 104; y < 143; y += 6) R.linea(81, y, 239, y, hex('#5a3c24'));
  R.rect(81, 118, 239, 120, hex('#8a6440')); R.rect(81, 132, 239, 134, hex('#8a6440'));
  for (let i = 0; i < 9; i++) { const ax = 88 + i * 17, ay = 117; const col = i % 3 === 0 ? hex('#b8603a') : i % 3 === 1 ? hex('#c87a4a') : hex('#a85a34'); R.disco(ax, ay - 6, 5, K); R.disco(ax, ay - 6, 4, col); R.rect(ax - 1, ay - 13, ax + 1, ay - 10, col); R.rect(ax - 2, ay - 2, ax + 2, ay - 1, col); R.pset(ax - 2, ay - 8, hex('#e8a070')); R.linea(ax - 3, ay - 6, ax + 3, ay - 6, K); }
  for (let i = 0; i < 7; i++) { const ax = 92 + i * 22, ay = 131; R.rect(ax - 6, ay - 4, ax + 6, ay, K); R.rect(ax - 5, ay - 3, ax + 5, ay - 1, i % 2 ? hex('#2a2a2a') : hex('#c87a4a')); R.linea(ax - 4, ay - 2, ax + 4, ay - 2, i % 2 ? hex('#c8603a') : hex('#2a2a2a')); }
});
const p9 = (t) => {
  fondo9();
  nubes(t, [52, 44, 60]);
  gaviotas(t + 3, 54);
  // el toldo a rayas, con el fleco que ondea
  for (let x = 66; x < 256; x++) { const fl = ri(Math.sin(t * 5 + x * 0.25) * 1.2); for (let y = 80; y < 92 + fl; y++) R.pset(x, y, y === 80 ? K : Math.floor((x - 66) / 12) % 2 ? hex('#c83a3a') : hex('#f2e8d0'));
    const fy = 92 + fl + ((x >> 2) % 2); R.pset(x, fy, K); if ((x >> 2) % 2) R.pset(x, fy - 1, hex('#e8b830')); }
  for (let x = 66; x < 256; x++) for (let y = 93; y < 99; y++) if (bay(x, y) < 0.35) ac(x, y, K, 0.3);
  // el mercader, detrás del mostrador, enseña el oro y sonríe al ver las monedas
  const paga = tramo(t, @45.25@, @46.2@), feliz = paga > 0.5;
  R.actor(EL.atenienseAF, 150, 150, t, { dir: -1, habla: t < @44.6@ && Math.sin(t * 6) > 0, sonrisa: feliz, dedo: t > @43.2@ && t < @44.4@ });
  // el mostrador de tablas, con su paño
  R.rect(82, 144, 236, 170, K); for (let y = 145; y < 170; y++) for (let x = 83; x < 236; x++) R.pset(x, y, y < 148 ? hex('#9a6c44') : ton(PL('#8a5e3a', '#7a5232', '#6a4428'), 1 + Math.sin(x * 0.7 + Math.sin(y * 0.3) * 3) * 0.6 + (((x - 83) % 26) < 1 ? 2 : 0), x, y));
  for (let y = 148; y < 163; y++) for (let x = 120; x < 197; x++) R.pset(x, y, ton(PL('#1e4488', '#2a5aa8', '#3a6ab8', '#5a8ad0'), 1.6 + Math.sin((x - 120) * 0.5) * 1.1, x, y));
  for (let x = 120; x < 197; x++) { R.pset(x, 163, K); if (x % 4 === 0) { R.pset(x, 162, hex('#e8b830')); R.pset(x, 164, hex('#e8b830')); } } for (let x = 122; x < 196; x += 8) { R.pset(x, 151, hex('#e8b830')); R.pset(x + 1, 152, hex('#e8b830')); R.pset(x - 1, 152, hex('#e8b830')); }
  for (let i = 0; i < 160; i++) if (hh(i, 3, 57) < 0.7) ac(80 + i, 171, hex('#3a2a1a'), 0.35);
  // el oro: dos lingotes, el cuenco y las pulseras
  T.c_lingote(R, 128, 145, t, { escala: 1.6, fase: 0.1, brillo: t > @45.25@ && t < @46.0@ ? 0.5 : 0 }); T.c_lingote(R, 148, 144, t, { escala: 1.6, ang: 0.1, fase: 0.7 });
  R.poligono([[166, 140], [182, 140], [178, 145], [170, 145]], K); R.poligono([[167, 141], [181, 141], [177, 144], [171, 144]], hex('#e8b830')); R.linea(168, 141, 178, 141, hex('#fff0a0'));
  for (let k = 0; k < 3; k++) { const bx = 194 + k * 9; R.disco(bx, 142, 3, K); R.disco(bx, 142, 2, hex('#e8b830')); R.disco(bx, 142, 1, hex('#6a4428')); R.pset(bx - 1, 140, hex('#fff0a0')); }
  // las ánforas apoyadas en el suelo y la cesta de higos
  for (const [ax, ay, c] of [[22, 168, '#b8603a'], [38, 166, '#c87a4a']]) { R.disco(ax, ay - 8, 7, K); R.disco(ax, ay - 8, 6, hex(c)); R.poligono([[ax - 3, ay - 1], [ax + 3, ay - 1], [ax, ay + 3]], hex(c)); R.rect(ax - 2, ay - 19, ax + 2, ay - 14, hex(c)); R.rect(ax - 3, ay - 20, ax + 3, ay - 19, K); R.pset(ax - 3, ay - 11, hex('#e8a070')); R.linea(ax - 5, ay - 8, ax + 5, ay - 8, hex('#2a1a12')); for (let i = -2; i < 3; i++) ac(ax + i * 2, ay + 4, K, 0.35); }
  R.poligono([[238, 166], [258, 166], [256, 176], [240, 176]], K); R.poligono([[239, 167], [257, 167], [255, 175], [241, 175]], hex('#b88a4a')); for (let x = 240; x < 256; x += 3) R.linea(x, 167, x + 1, 175, hex('#8a6434'));
  for (let k = 0; k < 6; k++) { const fx = 242 + k * 3, fy = 165 - (k % 2) * 2; R.disco(fx, fy, 2, hex('#5a2a4a')); R.pset(fx - 1, fy - 1, hex('#8a4a7a')); }
  // el comprador llega, señala el lingote, saca la bolsa y la vuelca: un montón de monedas
  const llega = ease(tramo(t, @40.4@, @42.1@)), bx = ri(lerp(-18, 52, llega));
  const saca = t > @44.4@ && paga < 0.3;
  const rc = R.actor(EL.ateniense2AF, bx, 174, t, { dir: 1, anda: llega > 0 && llega < 1, dedo: t > @42.4@ && t < @44.2@, sostiene: saca ? [bx + 22, 150] : undefined, sorpresa: false });
  if (saca) { const [mx, my] = rc.mano; R.disco(mx + 3, my + 3, 6, K); R.disco(mx + 3, my + 3, 5, hex('#8a5a32')); R.disco(mx + 2, my + 2, 2, hex('#b07a4a')); R.rect(mx, my - 4, mx + 6, my - 2, hex('#6a4024')); R.linea(mx, my - 2, mx + 6, my - 2, K); }
  if (paga > 0) {
    R.disco(96, 139, 6, K); R.disco(96, 139, 5, hex('#7a5030')); R.disco(95, 138, 2, hex('#9a6a40')); R.rect(93, 132, 99, 134, hex('#5a3a20')); R.linea(93, 134, 99, 134, K);
    const n = ri(paga * 34); for (let k = 0; k < n; k++) { const r = hh(k, 2, 58) * 14 * Math.min(1, paga * 1.4), ang = hh(k, 1, 58) * 3.14, cx = ri(108 + Math.cos(ang) * r * 1.2), cy = ri(144 - Math.max(0, 6 - r * 0.5) * hh(k, 3, 58));
      R.rect(cx - 2, cy - 1, cx + 2, cy + 1, K); R.rect(cx - 1, cy - 1, cx + 1, cy, hex('#f0c840')); R.pset(cx - 1, cy - 1, hex('#fff0a0')); R.pset(cx + 1, cy, hex('#c89a20')); }
  }
  // el gato del puesto, en el suelo, mueve la cola; las palomas picotean
  R.rect(260, 168, 274, 174, K); R.rect(261, 169, 273, 173, hex('#c88a4a')); R.rect(270, 164, 276, 170, K); R.rect(271, 165, 275, 169, hex('#c88a4a')); R.pset(271, 164, K); R.pset(275, 164, K); R.pset(273, 167, K);
  const cola = Math.sin(t * 3); R.linea(260, 170, ri(254 + cola * 2), ri(164 - Math.abs(cola) * 2), hex('#c88a4a'));
  for (let k = 0; k < 3; k++) { const px = 220 + k * 18 + ri(Math.sin(t * 0.7 + k) * 6), py = 176 - k * 2, pk = Math.sin(t * 6 + k * 2) > 0.6 ? 2 : 0; R.rect(px - 3, py - 4, px + 2, py - 1, K); R.rect(px - 2, py - 3, px + 1, py - 2, hex('#8a8e9a')); R.rect(px + 1, py - 6 + pk, px + 3, py - 4 + pk, hex('#6a6e7a')); R.pset(px + 4, py - 5 + pk, hex('#e8a030')); }
};

// ═══ 10 · la mesa de Platón, 360 a. C.: el lingote del rollo se borra (ya solo es un nombre) ═══
const fondo10 = (k) => fijo('f10' + k, () => {
  // la mesa de madera de olivo con vetas y nudos, más clara donde da la lámpara
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const luz = Math.max(0, 1 - Math.hypot(x - 40, y - 150) / 260), veta = Math.sin(y * 0.35 + Math.sin(x * 0.02 + y * 0.05) * 3 + hh(0, y >> 3, 61) * 2);
    let c = ton(PL('#3a2416', '#4e321e', '#644228', '#7a5434', '#906640'), 1 + luz * 2.4 + veta * 0.45 + (hh(x >> 2, y, 62) - 0.5) * 0.5, x, y); if (((y + 3) % 34) === 0) c = hex('#24160c'); R.pset(x, y, c); }
  for (const [nx, ny] of [[70, 20], [250, 160], [210, 30]]) for (let j = -2; j <= 2; j++) for (let i = -4; i <= 4; i++) if (i * i / 16 + j * j / 4 < 1) R.pset(nx + i, ny + j, (i + j) % 2 ? hex('#2a180e') : hex('#4a2e1a'));
  if (k === 'mesa') return;
  // el rollo de papiro: fibras, bordes más oscuros y los dibujos que ya estaban (la ciudad de los anillos, las olas)
  for (let y = 46; y <= 134; y++) for (let x = 34; x <= 286; x++) { const e = Math.min(y - 46, 134 - y, x - 34, 286 - x), fib = (hh(x, y >> 2, 63) < 0.12 ? 0.5 : 0) + (hh(x >> 2, y, 64) < 0.1 ? 0.5 : 0);
    R.pset(x, y, ton(PL('#b89a62', '#ccb07a', '#dcc492', '#e8d4a6', '#f0e0b8'), 3.4 - fib - (e < 3 ? (3 - e) * 0.7 : 0) - (x - 34) / 252 * 0.6, x, y)); }
  for (let x = 36; x < 288; x++) for (let j = 1; j < 4; j++) ac(x + 2, 134 + j, K, 0.35 - j * 0.08);
  const tinta = hex('#2a1e18'), roja = hex('#a8402a');
  for (let i = 0; i < 4; i++) for (let a = 0; a < 6.28; a += 0.05) R.pset(ri(78 + Math.cos(a) * (24 - i * 6)), ri(88 + Math.sin(a) * (24 - i * 6) * 0.75), i % 2 ? roja : tinta);
  R.rect(76, 85, 80, 88, tinta); R.linea(78, 112, 78, 106, tinta);
  for (let r = 0; r < 4; r++) for (let x = 110; x < 130; x++) if ((x % 7) !== 0 && hh(ri(x / 5), r, 68) > 0.2) { R.pset(x, 62 + r * 18, tinta); if (x % 3 === 0) R.pset(x, 61 + r * 18, tinta); }
});
const p10 = (t) => {
  // el rollo se desenrolla hacia la derecha al empezar el plano
  const ab = ease(tramo(t, @47.35@, @48.2@)), rx = ri(lerp(118, 288, ab));
  fondo10('rollo');
  if (rx < 288) { const M = CACHE['f10mesa'] || (fondo10('mesa'), CACHE['f10mesa']); fondo10('rollo'); for (let y = 44; y < 140; y++) for (let x = rx; x < 320; x++) R.pset(x, y, M[y * 320 + x]); }
  const tinta = hex('#2a1e18'), roja = hex('#a8402a');
  // los dos rodillos del rollo, de madera con sus pomos
  const rodillo = (x) => { R.rect(x - 1, 42, x + 8, 138, K); for (let y = 43; y < 138; y++) for (let i = 0; i < 8; i++) R.pset(x + i, y, ton(PL('#a8884e', '#ccb07a', '#e8d4a6', '#f6e8c4'), 3 - Math.abs(i - 2.5) * 0.8, x + i, y)); for (const y of [36, 138]) { R.rect(x + 1, y, x + 6, y + 5, K); R.rect(x + 2, y + 1, x + 5, y + 4, hex('#6a4024')); R.pset(x + 2, y + 1, hex('#9a6a40')); } };
  rodillo(28); rodillo(rx);
  // el dibujo del lingote, en tinta roja, con sus rayos de brillo; se borra en «only a name» y queda un contorno de puntos
  const borra = tramo(t, @51.5@, @53.3@);
  if (rx > 204) for (let x = 146; x <= 196; x++) for (let y = 78; y <= 102; y++) { const top = y < 86, borde = x === 146 || x === 196 || y === 102 || (y === 78 && x > 150 && x < 192) || (top && Math.abs(x - 146 - (86 - y) * 0.5) < 0.6) || (top && Math.abs(x - 196 + (86 - y) * 0.5) < 0.6) || y === 86;
    if (top && (x < 146 + (86 - y) * 0.5 || x > 196 - (86 - y) * 0.5)) continue;
    const dentro = !borde && ((x + y * 2) % 4 === 0); if (!borde && !dentro) continue;
    const se = hh(x, y, 65) < borra * 1.15; if (se && !(borde && (x + y) % 3 === 0)) continue; R.pset(x, y, se ? mez(roja, hex('#e8d4a6'), 0.45) : roja); }
  if (borra < 0.6 && rx > 210) for (const [a, b, c2, d] of [[172, 74, 176, 66], [182, 76, 190, 70], [160, 74, 156, 67]]) R.linea(a, b, c2, d, mez(roja, hex('#e8d4a6'), borra * 1.4));
  // la mano de Platón escribe (olas de tinta, sin letras) y luego se aparta
  const esc = tramo(t, @49.2@, @51.1@), va = ease(tramo(t, @51.1@, @51.9@));
  for (let r = 0; r < 3; r++) { const f = Math.min(1, Math.max(0, esc * 3 - r)); const xe = ri(220 + 48 * f); for (let x = 220; x < xe; x++) if (x < rx - 4 && hh(ri(x / 6) + r * 9, 1, 66) > 0.22 && (x % 7) !== 0) { const y = ri(72 + r * 16 + (hh(ri(x / 6), r, 67) - 0.5) * 1.5); R.pset(x, y, tinta); if (x % 3 === 0) R.pset(x, y - 1, tinta); } }
  if (rx > 280 && va < 1) { const r = Math.min(2, Math.floor(esc * 3)), f = Math.min(1, Math.max(0, esc * 3 - r)), px = ri(220 + 48 * f + va * 60), py = ri(72 + r * 16 + Math.sin(t * 9) * 1.2 - va * 20);
    T.brazo(R, px + 38, py + 28, px + 14, py + 4, '#f2ecda', -1, { puno: '#2a5aa8' });
    T.c_gagAF(R, px, py, t, { tipo: 'pluma', suelta: true, dir: -1, escala: 1.4, moja: 0.6 }); }
  // la lámpara de aceite (llama, halo y humo), el tintero, la tablilla de cera, la rama de olivo y la copa
  const fl = Math.sin(t * 11) + Math.sin(t * 7.3) * 0.5;
  for (let j = -16; j <= 16; j++) for (let i = -16; i <= 16; i++) { const d = Math.hypot(i, j); if (d < 16 && (1 - d / 16) ** 2 * (0.9 + fl * 0.05) > bay(i + 64, j + 64)) ac(36 + i, 146 + j, hex('#ffd890'), 0.35); }
  R.poligono([[18, 160], [52, 160], [60, 154], [46, 150], [22, 152]], K); R.poligono([[19, 159], [51, 159], [57, 155], [46, 152], [23, 153]], hex('#b8603a')); R.linea(22, 154, 46, 153, hex('#d8885a')); R.disco(36, 156, 2, hex('#4a2a1a'));
  R.poligono([[56, 154], [59, 154], [58 + ri(fl), 145]], hex('#ffb040')); R.rect(57, 151, 58, 153, hex('#fff6c0'));
  for (let k = 0; k < 5; k++) { const v = (t * 0.6 + k / 5) % 1; ac(58 + Math.sin(t * 2 + k) * 2 + v * 4, 144 - v * 26, hex('#c8c0b0'), 0.4 * (1 - v)); }
  R.rect(292, 140, 306, 158, K); R.rect(293, 141, 305, 157, hex('#6a5a4a')); R.rect(293, 141, 305, 143, hex('#1a1210')); R.pset(296, 142, hex('#4a6a8a'));
  R.rect(84, 146, 130, 174, K); R.rect(85, 147, 129, 173, hex('#8a6440')); R.rect(88, 150, 126, 170, hex('#2a2a24')); for (let y = 154; y < 168; y += 5) R.linea(91, y, 122, y + (y % 3), hex('#4a4a40')); R.linea(132, 150, 150, 170, hex('#c8b890'));
  for (let k = 0; k < 7; k++) { const lx = 170 + k * 10, ly = 160 + ri(Math.sin(k) * 4); R.linea(lx, ly, lx + 8, ly - 3, hex('#4a5a2a')); R.poligono([[lx + 2, ly - 1], [lx + 6, ly - 6], [lx + 8, ly - 4]], k % 2 ? hex('#7a8a4a') : hex('#5a6a32')); }
  R.disco(254, 158, 9, K); R.disco(254, 158, 8, hex('#1a1210')); R.disco(254, 158, 6, hex('#5a1a2a')); R.rect(247, 151, 261, 152, hex('#b8603a'));
  // arriba, otros rollos atados y el plato de uvas; la luz de la lámpara que tiembla sobre el papiro
  for (let k = 0; k < 3; k++) { const y = 18 + k * 8; R.rect(196 + k * 6, y, 262 - k * 4, y + 6, K); for (let x = 197 + k * 6; x < 262 - k * 4; x++) for (let j = 1; j < 6; j++) R.pset(x, y + j, ton(PL('#b89a62', '#dcc492', '#f0e0b8'), 2.4 - Math.abs(j - 2) * 0.8, x, y + j)); R.rect(226, y, 228, y + 6, hex('#a8402a')); }
  R.disco(44, 32, 12, K); R.disco(44, 32, 11, hex('#c87a4a')); R.disco(44, 32, 8, hex('#b8603a')); for (let k = 0; k < 9; k++) { const gx = 40 + (k % 3) * 4 + (k > 5 ? 2 : 0), gy = 28 + Math.floor(k / 3) * 3; R.disco(gx, gy, 2, hex('#5a2a5a')); R.pset(gx - 1, gy - 1, hex('#9a5a9a')); } R.linea(44, 24, 47, 20, hex('#4a5a2a'));
};

// ═══ 11 · la carta antigua del Mediterráneo: el lingote brilla en Gela; la isla del Atlántico se hunde y se tacha ═══
const V11 = [-24, 38, 25, 51.5], Q11 = equirect([8, 8, 312, 172], V11);
const fondo11 = () => fijo('f11', () => {
  // el marco de madera y el mar de la carta, verde azulado con trazos de ola
  R.rect(0, 0, 319, 179, hex('#4a2e1a')); for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) if (x < 8 || x > 311 || y < 8 || y > 171) R.pset(x, y, ton(PL('#3a2414', '#4e321e', '#644228'), 1 + Math.sin(x * 0.3 + y * 0.05) * 0.5 + (hh(x, y >> 2, 71) - 0.5), x, y));
  for (let y = 8; y <= 171; y++) for (let x = 8; x <= 311; x++) R.pset(x, y, ton(PL('#7aa4a0', '#8ab4ac', '#9ac2b6', '#a8ccbe'), 2 + (hh(x >> 3, y >> 3, 72) - 0.5) * 1.2 - Math.hypot(x - 160, y - 90) / 220, x, y));
  R.recorte([8, 8, 311, 171]);
  for (let k = 0; k < 90; k++) { const x = ri(10 + hh(k, 1, 73) * 296), y = ri(12 + hh(k, 2, 73) * 156); for (let i = 0; i < 5; i++) R.pset(x + i, y + (i === 2 ? -1 : 0), hex('#5a8a88')); }
  // la tierra, color pergamino con el contorno de tinta y un sombreado de trazos junto a la costa
  pintar(R, Q11, TIERRA, (x, y) => ton(PL('#c8b088', '#d8c49c', '#e6d6b0', '#efe2c0'), 2.6 + (hh(x >> 2, y >> 2, 74) - 0.5) * 0.9 - (((x + y) % 7 === 0 && hh(x >> 1, y >> 1, 75) < 0.4) ? 1.5 : 0), x, y), { somera: hex('#a6cfc2'), borde: hex('#4a3420') });
  // montes, en triángulos con su lado en sombra (sin letras)
  for (const [lon, lat] of [[-4, 40], [1, 42.5], [9, 46], [13, 46.5], [22, 42], [24, 39.5], [35, 37.5], [-6, 32], [6, 35.5], [15, 37.8]]) { const [x, y] = Q11([lon, lat]).map(ri); R.poligono([[x - 4, y + 2], [x, y - 3], [x + 4, y + 2]], hex('#8a6a4a')); R.poligono([[x, y - 3], [x + 4, y + 2], [x, y + 2]], hex('#6a4e34')); }
  // las columnas de Hércules, a los dos lados del estrecho
  for (const [lon, lat] of [[-5.4, 36.4], [-5.4, 35.6]]) { const [x, y] = Q11([lon, lat]).map(ri); R.rect(x - 1, y - 6, x + 1, y, hex('#f2ecda')); R.rect(x - 2, y - 7, x + 2, y - 6, hex('#4a3420')); R.rect(x - 2, y + 1, x + 2, y + 1, hex('#4a3420')); }
  // la rosa de los vientos
  const rx = 50, ry = 138; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 - Math.PI / 2, l = k % 2 ? 6 : 12, w = k % 2 ? 1 : 2; R.poligono([[ri(rx - Math.sin(a) * w), ri(ry + Math.cos(a) * w)], [ri(rx + Math.cos(a) * l), ri(ry + Math.sin(a) * l)], [ri(rx + Math.sin(a) * w), ri(ry - Math.cos(a) * w)]], k === 0 ? hex('#a8402a') : hex('#4a3420')); }
  R.disco(rx, ry, 2, hex('#e6d6b0'));
  R.recorte(null);
});
const p11 = (t) => {
  fondo11();
  R.recorte([8, 8, 311, 171]);
  // un barco de vela que navega por el Mediterráneo
  const sx = ri(lerp(120, 200, ((t - @53.9@) / 9) % 1)), sy = ri(Q11([0, 38.5])[1] + Math.sin(t * 2) * 0.6);
  R.poligono([[sx - 6, sy], [sx + 6, sy], [sx + 4, sy + 3], [sx - 4, sy + 3]], hex('#4a3420')); R.linea(sx, sy, sx, sy - 9, hex('#4a3420')); R.poligono([[sx + 1, sy - 9], [sx + 6, sy - 3], [sx + 1, sy - 2]], hex('#f2ecda'));
  for (let i = 0; i < 5; i++) R.pset(sx - 8 - i * 2, sy + 2, hex('#e8f2ee'));
  // la isla de la leyenda, más allá de las columnas, con su borde de sueño; se hunde en «sunken island»
  const [ix, iy] = Q11([-16, 35.5]).map(ri), hu = tramo(t, @57.9@, @58.6@);
  if (hu < 1) { const r = ri(13 * (1 - hu * 0.5)); for (let a = 0; a < 6.28; a += 0.04) { const rr = r + Math.sin(a * 5 + t * 2) * 1.5; if (Math.floor(a * 12 + t * 3) % 2) R.pset(ri(ix + Math.cos(a) * rr), ri(iy + Math.sin(a) * rr * 0.7), hex('#e8b830')); }
    for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if ((i * i + j * j / 0.49) < r * r * 0.7 && bay(ix + i, iy + j) < 0.5 * (1 - hu)) R.pset(ix + i, iy + ri(j * 0.7), (i * i + j * j) < r * r * 0.15 ? hex('#ece6d8') : (Math.hypot(i, j) % 5 < 2.5 ? hex('#5a9a4a') : hex('#3a8ac8'))); }
  for (let k = 0; k < 3; k++) { const rr = ((t * 6 + k * 6) % 18) * hu; if (hu > 0) for (let a = 0; a < 6.28; a += 0.15) ac(ix + Math.cos(a) * rr, iy + Math.sin(a) * rr * 0.5, BL, 0.5 * (1 - rr / 18)); }
  // la flecha de puntos de la isla a Gela, y la X que la tacha
  const [gx, gy] = Q11([14.25, 37.07]).map(ri), fa = tramo(t, @56.0@, @57.2@);
  for (let k = 0; k < 40 * fa; k++) { const u = k / 40, x = ri(lerp(ix + 14, gx - 12, u)), y = ri(lerp(iy, gy, u) - Math.sin(u * Math.PI) * 18); if (k % 2 === 0) { R.pset(x, y, hex('#a8402a')); R.pset(x, y + 1, hex('#a8402a')); } }
  const xt = tramo(t, @58.0@, @58.25@); if (xt > 0) { const [mx, my] = [ri(lerp(ix + 14, gx - 12, 0.5)), ri(lerp(iy, gy, 0.5) - 18)], s = ri(3 + xt * 6); for (let d = -1; d <= 1; d++) { R.linea(mx - s + d, my - s, mx + s + d, my + s, hex('#c8302a')); R.linea(mx + s + d, my - s, mx - s + d, my + s, hex('#c8302a')); } }
  // el lingote de Gela: aparece en «really existed» y brilla
  const ap = tramo(t, @54.5@, @55.0@);
  if (ap > 0) { for (let j = -12; j <= 12; j++) for (let i = -14; i <= 14; i++) { const d = Math.hypot(i, j * 1.2); if (d < 12 && (1 - d / 12) * ap > bay(gx + i, gy + j)) ac(gx + i, gy + j, hex('#fff0a0'), 0.45); }
    T.c_lingote(R, gx, gy + 3, t, { escala: 1.4 * ap, brillo: 0.5 + 0.3 * Math.sin(t * 3) }); R.disco(gx, gy + 5, 1, hex('#a8402a')); }
  R.recorte(null);
};

// ═══ 12 · el taller de fundición, hacia el 600 a. C.: el metal dorado entra en el molde ═══
const fondo12 = () => fijo('f12', () => {
  // la pared de adobe y piedra en penumbra cálida, las vigas, la puerta al puerto (cielo, mar y el barco)
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const luz = Math.max(0, 1 - Math.hypot(x - 70, y - 110) / 210), fila = Math.floor(y / 9), jx = ((x + fila * 11) % 22) === 0, jy = y % 9 === 0;
    let c = ton(PL('#2a1a12', '#3e2818', '#543822', '#6e4a2c', '#8a6038'), 0.7 + luz * 3 + (hh(x >> 2, y >> 1, 81) - 0.5) * 0.8, x, y); if ((jx || jy) && y < 130) c = mez(c, K, 0.45); R.pset(x, y, c); }
  for (let y = 130; y < 180; y++) for (let x = 0; x < 320; x++) { const luz = Math.max(0, 1 - Math.hypot(x - 70, y - 130) / 200); let c = ton(PL('#2a1c12', '#3a2818', '#4e3620', '#624428'), 0.6 + luz * 2.6 + (hh(x >> 1, y, 82) - 0.5) * 1.2, x, y); if (hh(x, y, 83) < 0.03) c = hex('#1a120c'); R.pset(x, y, c); }
  for (const vy of [8, 26]) { R.rect(0, vy, 250, vy + 6, K); R.rect(0, vy + 1, 250, vy + 5, hex('#4a2e1a')); for (let x = 0; x < 250; x += 3) R.pset(x, vy + 2 + (x % 2), hex('#5e3c22')); }
  // la puerta al puerto
  R.rect(228, 52, 300, 140, K);
  R.recorte([230, 54, 298, 138]);
  for (let y = 54; y < 139; y++) for (let x = 230; x < 299; x++) R.pset(x, y, y < 100 ? ton(PL('#7ab0de', '#98c4e6', '#b8d8ee', '#d4e6f0'), (y - 54) / 46 * 3, x, y) : y < 112 ? ton(PL('#4a8ac0', '#3a76aa', '#2e6496'), (y - 100) / 12 * 2 + Math.sin(x * 0.4 + y) * 0.4, x, y) : ton(PL('#b4a488', '#a0907a', '#8a7c66'), (y - 112) / 26 * 2 + hh(x >> 2, y, 84), x, y));
  R.recorte(null);
  R.rect(224, 48, 304, 52, hex('#6a4a2e')); R.rect(224, 52, 228, 140, hex('#6a4a2e')); R.rect(300, 52, 304, 140, hex('#6a4a2e')); R.rect(224, 48, 304, 48, K);
  // las herramientas colgadas: tenazas, martillos, moldes en la repisa
  R.rect(120, 60, 200, 63, K); R.rect(121, 60, 199, 62, hex('#7a5232'));
  for (let i = 0; i < 4; i++) { const mx = 128 + i * 18; R.rect(mx - 6, 54, mx + 6, 59, K); R.rect(mx - 5, 55, mx + 5, 59, hex('#8a6a4a')); R.rect(mx - 3, 56, mx + 3, 57, hex('#3a2818')); }
  for (let i = 0; i < 3; i++) { const hx = 136 + i * 24; R.linea(hx, 66, hx, 86, hex('#5a5a62')); R.rect(hx - 3, 84, hx + 3, 88, hex('#3a3a42')); }
  R.linea(200, 66, 196, 96, hex('#4a4a52')); R.linea(204, 66, 208, 96, hex('#4a4a52'));
  // el horno de barro, con la boca y su arco
  R.poligono([[20, 150], [24, 96], [44, 76], [74, 72], [98, 84], [108, 110], [110, 150]], K);
  R.poligono([[22, 149], [26, 97], [45, 78], [74, 74], [96, 86], [106, 111], [108, 149]], (x, y) => ton(PL('#5a3420', '#7a4a2c', '#9a623a', '#b87a48'), 1.4 + (x - 30) / 80 * 1.6 - (y - 80) / 100 + (hh(x >> 1, y >> 1, 85) - 0.5), x, y));
  R.rect(36, 66, 50, 78, K); R.rect(37, 66, 49, 78, hex('#6a4028'));
  // el molde de piedra en el suelo
  R.rect(164, 152, 210, 166, K); R.rect(165, 153, 209, 165, hex('#6a6a66')); R.rect(169, 156, 205, 162, hex('#2a2422')); R.rect(165, 153, 209, 153, hex('#8a8a84')); for (let x = 166; x < 209; x += 4) R.pset(x, 164, hex('#4a4a46'));
  // el yunque, el cubo de agua, el montón de carbón y los lingotes ya fríos, apilados
  R.rect(126, 152, 132, 170, K); R.rect(127, 153, 131, 170, hex('#4a3a2a')); R.poligono([[116, 146], [144, 146], [140, 152], [120, 152]], K); R.rect(118, 147, 140, 150, hex('#4a4a52')); R.rect(118, 147, 140, 147, hex('#7a7a84'));
  R.rect(8, 160, 36, 176, K); for (let k = 0; k < 40; k++) R.disco(ri(10 + hh(k, 1, 86) * 24), ri(162 + hh(k, 2, 86) * 12), 2, k % 3 ? hex('#1a1614') : hex('#3a3430'));
  R.rect(214, 156, 228, 172, K); R.rect(215, 157, 227, 171, hex('#7a5232')); R.rect(215, 160, 227, 161, hex('#3a3a42')); R.rect(215, 167, 227, 168, hex('#3a3a42')); R.rect(216, 157, 226, 158, hex('#3a6a9a'));
});
const p12 = (t) => {
  fondo12();
  // por la puerta: las nubes, el mar que brilla y el barco que espera la carga, con la vela que se hincha
  R.recorte([230, 54, 298, 138]);
  for (let k = 0; k < 2; k++) nube(((k * 60 + t * 3) % 110) + 220, 66 + k * 10, 20, NUB[1]);
  brillosMar(t, 101, 111, 14, 230, 298);
  const bx = 262, by = 106 + ri(Math.sin(t * 1.4)); R.poligono([[bx - 20, by - 4], [bx + 20, by - 4], [bx + 14, by + 3], [bx - 16, by + 3]], K); R.poligono([[bx - 19, by - 3], [bx + 19, by - 3], [bx + 13, by + 2], [bx - 15, by + 2]], hex('#6a4a2e'));
  R.linea(bx, by - 4, bx, by - 34, hex('#3a2818')); const hin = ri(Math.sin(t * 1.3) * 1.5); R.poligono([[bx - 12, by - 32], [bx + 12, by - 32], [bx + 13 + hin, by - 12], [bx - 11 + hin, by - 12]], hex('#f2e8d0')); for (let x = bx - 11; x < bx + 12; x += 5) R.linea(x, by - 32, x + 1 + hin, by - 12, hex('#c8603a'));
  R.recorte(null);
  // el fuego del horno, que respira con el fuelle; las chispas y el humo
  const sopla = Math.max(0, Math.sin(t * 3.2)), fl = Math.sin(t * 13) + Math.sin(t * 7) * 0.6;
  R.disco(64, 132, 15, K); R.disco(64, 132, 14, hex('#3a1a0a'));
  for (let j = -13; j <= 13; j++) for (let i = -13; i <= 13; i++) { const d = Math.hypot(i, j); if (d < 13 && j > -10) { const v = (1 - d / 13) * (1.4 + sopla * 1.2) + Math.sin(i * 0.8 + t * 9) * 0.3 + fl * 0.1; if (v > 0.2) R.pset(64 + i, 132 + j, ton(PL('#8a2a0a', '#d85a1a', '#ff9a2a', '#ffd070', '#fff6c0'), v * 2.4, 64 + i, 132 + j)); } }
  R.rect(48, 145, 80, 150, K); R.rect(49, 146, 79, 149, hex('#7a4a2c'));
  for (let j = -30; j <= 30; j++) for (let i = -30; i <= 30; i++) { const d = Math.hypot(i, j); if (d < 30 && (1 - d / 30) ** 2 * (0.6 + sopla * 0.4) > bay(i + 64, j + 64)) ac(64 + i, 132 + j, hex('#ffb050'), 0.18); }
  for (let k = 0; k < 10; k++) { const u = (t * 0.8 + k / 10) % 1, x = 64 + Math.sin(k * 2.3 + t) * 8 + u * 14 * Math.sin(k), y = 118 - u * 60; if (u < 0.8) R.pset(ri(x), ri(y), u < 0.4 ? hex('#ffd070') : hex('#ff8a2a')); }
  for (let k = 0; k < 6; k++) { const v = (t * 0.4 + k / 6) % 1; ac(43 + Math.sin(t + k) * 3 + v * 6, 64 - v * 40, hex('#8a8078'), 0.35 * (1 - v)); }
  // el aprendiz con el fuelle de cuero
  const fu = 0.5 + 0.5 * Math.sin(t * 3.2);
  R.actor(EL.atenienseAF, 112, 166, t, { dir: -1, sostiene: [110, ri(150 - fu * 4)] });
  R.poligono([[92, 150], [108, ri(144 - fu * 4)], [110, ri(152 - fu * 2)], [94, 156]], K); R.poligono([[93, 151], [107, ri(145 - fu * 4)], [108, ri(151 - fu * 2)], [95, 155]], hex('#8a5a32')); R.linea(92, 152, 82, 148, hex('#4a4a52'));
  // el fundidor lleva el crisol con las tenazas y vierte el metal dorado en el molde
  const vierte = tramo(t, @59.25@, @60.5@), lleno = tramo(t, @59.6@, @60.7@);
  const rf = R.actor(EL.artesanoAM, 146, 166, t, { dir: 1, sostiene: [168, ri(140 + vierte * 4)], sonrisa: lleno >= 1 });
  const [cx, cy] = rf.mano, inc = vierte > 0 && vierte < 1 ? 0.9 : vierte >= 1 ? 0.2 : 0;
  R.linea(cx - 2, cy, cx + 8, cy + 2, hex('#3a3a42'));
  const kx = cx + 12, ky = cy + 2; R.poligono([[kx - 7, ky - 6], [kx + 7 + ri(inc * 4), ky - 6 - ri(inc * 4)], [kx + 5, ky + 5], [kx - 5, ky + 5]], K); R.poligono([[kx - 6, ky - 5], [kx + 6 + ri(inc * 4), ky - 5 - ri(inc * 4)], [kx + 4, ky + 4], [kx - 4, ky + 4]], hex('#5a4a3a')); R.linea(kx - 5, ky + 2, kx + 4, ky + 2, hex('#7a6a5a'));
  R.rect(kx - 5, ky - 5, kx + 5, ky - 3, hex('#ffd070')); R.rect(kx - 3, ky - 5, kx + 1, ky - 4, hex('#fff6c0')); for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) if (Math.hypot(i, j) < 8 && bay(kx + i, ky + j) < 0.3) ac(kx + i, ky - 6 + j, hex('#ffb050'), 0.3);
  if (vierte > 0 && vierte < 1) for (let y = ky - 2; y < 158; y++) { const x = ri(kx + 6 + (y - ky) * 0.15 + Math.sin(t * 20 + y) * 0.5); R.pset(x, y, hex('#ffe080')); R.pset(x + 1, y, hex('#ff9a2a')); }
  const lw = ri(34 * lleno); if (lw > 0) { R.rect(170, 157, 170 + lw, 161, hex('#ffb040')); R.rect(170, 157, 170 + lw, 158, hex('#fff0a0')); if (Math.sin(t * 5) > 0) R.pset(170 + ri(lw * 0.6), 157, BL); }
  if (lleno > 0) for (let k = 0; k < 5; k++) { const v = (t * 0.7 + k / 5) % 1; ac(176 + k * 6 + Math.sin(t * 2 + k) * 2, 154 - v * 26, hex('#e8e4dc'), 0.45 * (1 - v)); }
  for (let k = 0; k < 6; k++) T.c_lingote(R, 240 + (k % 3) * 15 + (k > 2 ? 7 : 0), 176 - (k > 2 ? 4 : 0), t, { escala: 1, fase: k * 0.3 });
  // a la derecha, un mozo saca un lingote ya frío hacia el barco
  const sale = ease(tramo(t, @58.9@, @62.3@)), mx = ri(lerp(208, 262, sale));
  const rm = R.actor(EL.ateniense2AF, mx, 162, t, { dir: 1, anda: sale > 0 && sale < 1, sostiene: true });
  T.c_lingote(R, rm.mano[0] + 2, rm.mano[1] + 1, t, { escala: 1.2, sinSombra: true, fase: 0.2 });
};

const P2 = @5.05@, P3 = @10.85@, P4 = @17.35@, P5 = @22.2@, P6 = @27.7@, P7 = @31.6@, P8 = @35.45@, P9 = @40.25@, P10 = @47.3@, P11 = @53.95@, P12 = @58.8@;
const efectos = [[@3.3@, 'chof'], [@4.7@, 'chof'], [@5.6@, 'burbujas'], [@9.62@, 'pop'], [@18.4@, 'flash'], [@19.3@, 'flash'], [@20.05@, 'pop'],
  [@22.6@, 'burbujas'], [@25.6@, 'brillo'], [@27.05@, 'chof'], [@28.75@, 'pop'], [@30.0@, 'flash'], [@32.6@, 'golpecito'], [@33.8@, 'boing'],
  [@36.9@, 'lapiz'], [@39.15@, 'lapiz'], [@41.0@, 'pasos'], [@45.4@, 'golpecito'], [@47.5@, 'papel'], [@49.3@, 'lapiz'], [@54.55@, 'brillo'], [@58.0@, 'sello'], [@59.3@, 'vapor']];
const año = (t) => (t < P7 ? 2015 : t < P9 ? 2015 : t < P10 ? -500 : t < P11 ? -360 : -600);
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12]], { cartela: '2015', efectos, año });
'''))
