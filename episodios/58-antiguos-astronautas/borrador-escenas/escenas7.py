E = {}
E['aa-guerra'] = ('El cielo de la guerra', '''// AA-GUERRA (frases 22–24), 1944–1947, cartela «1944». Catorce planos (la frase 24, de 40 s, pide ocho):
// 1. base/general: de noche y con llovizna, el piloto y el radarista salen hacia su P-61 negro (cartela 1944);
// 2. cabina/general: sobre el Rin, el radarista mira el radar; en «balls» salen las tres bolas naranjas y los dos se vuelven;
// 3. briefing/general: el piloto pega tres bolas naranjas en el mapa; en «comic strip» un aviador enseña su tebeo y ríen;
// 4. cuartel/general: Suecia, 1946: suena el teléfono, el mayor lo coge y el otro llena el mapa de fichas («thousands»);
// 5. lago/general: la estela del cohete fantasma cruza el cielo («ghost rockets»); los militares la siguen con prismáticos;
// 6. lago/cerca: otra estela se deshace en chispas en «meteors»; uno apunta en la libreta, el otro se encoge («?»);
// 7. estudio/general: GAG 7: una lucecita naranja persigue a Atom: es el reflejo de su reloj; los cinco dibujos vuelan a la
//    cuerda de la pizarra y la maqueta pasa de cohete a platillo;
// 8. inserto de la fila de dibujos: Atom, en la repisa, señala la hoja de 1561 («battle») y el dirigible («airship»);
// 9. base/cerca: «flying machine»: el piloto sube por la escalerilla y el motor arranca con su humo;
// 10. briefing/cerca: el oficial de inteligencia clava el dibujo de las bolas entre las siluetas de aviones enemigos;
// 11. cuartel/cerca: en el mapa de Escandinavia, la ficha-cohete cruza el Báltico («rockets»), y el misil sale del sur;
// 12. montanas/general: 1947: la avioneta de Arnold sobre el Rainier; en «shining» aparecen los nueve destellos;
// 13. montanas/cerca: Arnold los ve por la ventanilla y en «saucers» se imagina un platillo (bocadillo sin letras);
// 14. cabina/cerca: el P-61 sigue volando con sus tres bolas detrás, y una cuarta lo adelanta hacia la luna.''', r'''
const K = hex;
const P2 = 6.74, P3 = 13.34, P4 = 20.09, P5 = 24.91, P6 = 31.15, P7 = 35.90, P8 = 42.02, P9 = 48.14, P10 = 51.88, P11 = 56.34, P12 = 61.36, P13 = 67.08, P14 = 71.84;
const SEP = (t, a) => t >= a;
// ── utilidades ──
const hh = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const caja = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) R.linea(x0, y, x1, y, c); };
const ico = (n, x, y) => { R.icono(n, x - 1, y, K('#fff6d0'), K('#1a1418'), 1); };
// la bola naranja de los foo fighters (con su halo tramado)
const bola = (x, y, r, t, k = 0) => { const f = 0.8 + 0.2 * Math.sin(t * 9 + k * 2);
  for (let j = -r - 3; j <= r + 3; j++) for (let i = -r - 3; i <= r + 3; i++) { const d = Math.hypot(i, j); const X = Math.round(x + i), Y = Math.round(y + j);
    if (X > 276 && Y < 46) continue;
    if (d <= r * 0.45) R.pset(X, Y, K('#fff6d8')); else if (d <= r * 0.75) R.pset(X, Y, K('#ffd070')); else if (d <= r) R.pset(X, Y, T.C.naranja); else if (d <= r + 3 * f && ((X + Y) & 1)) R.pset(X, Y, K('#c8602a')); } };

// ── LAS CINCO TARJETAS: un sombreador por tarjeta en coordenadas u, v (0–1), para que valgan a 15 px y a 48 px ──
const PAPEL = K('#efe6cc'), PAPELS = K('#c8b890'), TINTA = K('#2a2430');
function tarjeta(kind, x0, y0, w, h, t, viva = 0) {
  const px = (X, Y, c) => R.pset(X, Y, c);
  for (let Y = y0; Y < y0 + h; Y++) for (let X = x0; X < x0 + w; X++) {
    const u = (X - x0 + 0.5) / w, v = (Y - y0 + 0.5) / h, borde = X === x0 || Y === y0 || X === x0 + w - 1 || Y === y0 + h - 1;
    if (borde) { px(X, Y, PAPELS); continue; }
    const marco = X === x0 + 1 || Y === y0 + 1 || X === x0 + w - 2 || Y === y0 + h - 2;
    if (marco && w > 30) { px(X, Y, hh(X, Y, 3) < 0.5 ? PAPEL : K('#e4d8b8')); continue; }
    px(X, Y, carta(kind, u, v, X, Y, t, viva, w));
  }
}
function carta(kind, u, v, X, Y, t, viva, w) {
  const est = (k) => hh(X, Y, k) > 0.985 ? K('#f8f4d8') : null;
  if (kind === 'dirigible') {
    // la pradera de noche, el molino y el dirigible con su foco que barre
    const ax = 0.5 + 0.08 * Math.sin(t * 0.9) * viva, ay = 0.34, dx = (u - ax) / 0.3, dy = (v - ay) / 0.11, e = dx * dx + dy * dy;
    if (e < 1) { if (Math.abs(dx) < 0.12 && dy > -1) return K('#c83a3a'); return dy < -0.3 ? K('#e8ecf4') : dy < 0.4 ? K('#b8bec8') : K('#7a808c'); }
    if (Math.abs(u - ax) < 0.06 && v > ay + 0.1 && v < ay + 0.17) return (Math.floor(u * w) % 2) ? K('#ffd870') : K('#4a3a2a');
    const ang = 0.35 * Math.sin(t * 1.6) * (0.4 + viva), fx = ax + (v - ay - 0.17) * Math.tan(ang);
    if (v > ay + 0.17 && v < 0.82 && Math.abs(u - fx) < (v - ay - 0.17) * 0.35 && ((X + Y) & 1)) return K('#f8e8a0');
    if (v > 0.8) { if (Math.abs(u - 0.82) < 0.012 && v < 0.96) return K('#3a3028'); return hh(X, Y, 7) < 0.2 ? K('#3a4a2a') : K('#2a3a22'); }
    if (v > 0.6 && v < 0.82 && Math.abs(u - 0.82) < 0.015) return K('#4a3a2a');
    if (Math.hypot(u - 0.82, (v - 0.6) * 0.8) < 0.05 && ((X + Y) & 1)) return K('#8a7a5a');
    return est(1) ?? (v < 0.4 ? K('#1c2448') : K('#2a3460'));
  }
  if (kind === 'bola') {
    // el cielo del Rin: tres bolas naranjas siguen a la silueta del caza
    const bx = 0.62 + 0.03 * Math.sin(t * 2) * viva, by = 0.5;
    if (Math.abs(v - by) < 0.05 && Math.abs(u - bx) < 0.18) return K('#121018');
    if (Math.abs(u - bx) < 0.025 && Math.abs(v - by) < 0.16) return K('#121018');
    if (Math.abs(u - bx - 0.14) < 0.03 && Math.abs(v - by) < 0.12) return K('#121018');
    for (const [cu, cv, k] of [[0.16, 0.34, 0], [0.26, 0.62, 1], [0.12, 0.78, 2]]) { const fl = 0.8 + 0.2 * Math.sin(t * 8 + k * 2) * (0.3 + viva), d = Math.hypot((u - cu - 0.02 * Math.sin(t * 3 + k) * viva) * w, (v - cv) * w * 0.75);
      if (d < 2.4 * w / 48 * 2 * fl) return d < 1.2 * w / 48 * 2 ? K('#fff2c0') : T.C.naranja; if (d < 4.4 * w / 48 * 2 && ((X + Y) & 1)) return K('#a8502a'); }
    if (v > 0.86) return hh(X, Y, 5) < 0.3 ? K('#3a4a6a') : K('#24304a');
    return est(2) ?? K('#141c38');
  }
  if (kind === 'cohete') {
    // el lago sueco al anochecer: la estela del cohete fantasma y sus chispas
    const lago = 0.72;
    if (v > lago) { const r = hh(X >> 1, Y, 9); const ref = Math.abs(u - 0.6) < 0.08 && r < 0.6; return ref ? K('#c8d0e8') : r < 0.3 ? K('#2a3a5a') : K('#1a2a44'); }
    if (v > lago - 0.12 + 0.08 * Math.sin(u * 40) * 0.5 && (Math.floor(u * 14) % 3 !== 1 || v > lago - 0.05)) return K('#14201a');
    const a = Math.min(1, ((t * 0.5) % 1.4)) * (viva ? 1 : 0.85), hx = 0.08 + 0.7 * a, hy = 0.18 + 0.32 * a, lu = (u - 0.08) / 0.7, ly = 0.18 + 0.32 * lu;
    if (lu > 0 && u < hx && Math.abs(v - ly) < 0.025 + 0.02 * lu) return lu > 0.85 * a / 1 ? K('#fff6d0') : K('#c8d8f0');
    if (Math.hypot((u - hx) * w, (v - hy) * w * 0.75) < 2) return K('#fff');
    return est(3) ?? (v < 0.3 ? K('#3a2a5a') : v < 0.5 ? K('#5a4a7a') : K('#a8789a'));
  }
  if (kind === 'platillo') {
    // la cordillera de día y el platillo con su cúpula que salta
    const sx = 0.5, sy = 0.32 + 0.04 * Math.abs(Math.sin(t * 3)) * (0.5 + viva), dx = (u - sx) / 0.24, dy = (v - sy) / 0.07;
    if (Math.hypot((u - sx) / 0.08, (v - sy + 0.08) / 0.08) < 1) return K('#a8e0f0');
    if (dx * dx + dy * dy < 1) return dy < 0 ? K('#d8dce4') : (Math.floor(u * w / 2) % 3 === 0 && dy > 0.3) ? K('#ffd870') : K('#8a909c');
    const m1 = 0.55 + Math.abs(u - 0.35) * 1.0, m2 = 0.62 + Math.abs(u - 0.8) * 0.9;
    if (v > Math.min(m1, m2)) { const nieve = v < Math.min(m1, m2) + 0.07 && Math.min(m1, m2) < 0.66; return nieve ? K('#f4f6fa') : v > 0.86 ? K('#3a6a3a') : (X + Y) & 1 ? K('#5a6a8a') : K('#4a5a7a'); }
    if (Math.hypot((u - 0.2 - 0.03 * Math.sin(t * 0.5)) / 0.12, (v - 0.16) / 0.05) < 1) return K('#f4f6fa');
    return v < 0.3 ? K('#6aa4e0') : K('#8ac0ec');
  }
  return PAPEL;
}
// la tarjeta colgada de su pinza: sombra en la pizarra, el papel y la pinza de madera
function tarjetaColgada(kind, cx, ytop, w, h, t, viva) {
  const x0 = Math.round(cx - w / 2), y0 = Math.round(ytop);
  for (let y = y0 + 2; y < y0 + h + 2; y++) R.linea(x0 + 2, y, x0 + w + 1, y, (X, Y) => ((X + Y) & 1 ? K('#1a3024') : null));
  if (kind === 'hoja') { T.c_hoja1561(R, cx, y0 + h, t, { escala: w / 20, colgada: true }); }
  else tarjeta(kind, x0, y0, w, h, t, viva);
  const pw = Math.max(2, Math.round(w / 12)), ph = Math.max(3, Math.round(w / 8));
  caja(cx - pw, y0 - 2, cx + pw, y0 - 2 + ph, K('#3a2414')); caja(cx - pw + 1, y0 - 1, cx + pw - 1, y0 - 3 + ph, K('#c8945a')); R.linea(cx - pw + 1, y0 - 1, cx - pw + 1, y0 - 3 + ph, K('#e8b878'));
}
// la estela reforzada del cohete fantasma: el trazo doble que se apaga hacia atrás, la cabeza blanca con su halo y, al
// deshacerse (cohete > 0,8), un abanico de chispas que caen
function estela(x0, y0, cab, u, t, t0, fin) {
  if (u <= 0 || (!cab && u < 0.82)) return; const [hx, hy] = u < 0.82 ? cab : fin, n = Math.ceil(Math.hypot(hx - x0, hy - y0));
  if (u < 0.82) { for (let i = 0; i <= n; i++) { const q = i / n, X = Math.round(lerp(x0, hx, q)), Y = Math.round(lerp(y0, hy, q)); if (q < 0.25 && (i % 3)) continue; if (q < 0.6 && (X + Y) & 1) continue;
      R.pset(X, Y, q > 0.85 ? K('#fff6d0') : K('#a8c8f0')); if (q > 0.5) R.pset(X, Y + 1, q > 0.8 ? K('#ffe8a0') : K('#6a8ac8')); }
    for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const d = Math.hypot(i, j); if (d < 1.6) R.pset(hx + i, hy + j, K('#ffffff')); else if (d < 2.6) R.pset(hx + i, hy + j, K('#ffe8a0')); else if (d < 4.4 && ((hx + i + hy + j) & 1)) R.pset(hx + i, hy + j, K('#c89a5a')); } }
  else { const dt = Math.max(0, t - t0); for (let k = 0; k < 16; k++) { const a = hh(k, 1, 77) * 6.28, v = 14 + hh(k, 2, 77) * 22, x = Math.round(hx + Math.cos(a) * v * dt), y = Math.round(hy + Math.sin(a) * v * dt * 0.7 + 18 * dt * dt); if (dt > 1.2 || hh(k, 3, Math.floor(t * 10)) < 0.25) continue;
      R.pset(x, y, dt < 0.4 ? K('#fff6d0') : dt < 0.8 ? K('#ffc860') : K('#c86a3a')); if (dt < 0.5) R.pset(x + 1, y, K('#ffe8a0')); } }
}
const KINDS = ['hoja', 'dirigible', 'bola', 'cohete', 'platillo'];

// ── PLANO 1 · base/general: la tripulación sale hacia el P-61 ──
const p1 = (t) => {
  T.guerra(R, t, { encuadre: 'base' });
  const u = tramo(t, 1.5, 5.3), xp = Math.round(lerp(-14, 132, u)), xr = Math.round(lerp(-34, 106, u));
  const r = R.actor(EL.radaristaAA, xr, 168, t, { dir: 1, anda: u > 0 && u < 1, sostiene: true, habla: t > 5.6 && Math.sin(t * 7) > 0 });
  // la cartera del mapa en la mano del radarista
  caja(r.mano[0] - 1, r.mano[1] - 3, r.mano[0] + 7, r.mano[1] + 3, K('#2a1a10')); caja(r.mano[0], r.mano[1] - 2, r.mano[0] + 6, r.mano[1] + 2, K('#7a4a24')); R.linea(r.mano[0], r.mano[1] - 2, r.mano[0] + 6, r.mano[1] - 2, K('#a8743c'));
  R.actor(EL.pilotoAA, xp, 168, t, { dir: 1, anda: u > 0 && u < 1, dedo: t > 5.4 && t < 6.5, sonrisa: t > 5.4 });
  T.guerraDelante(R, t, { encuadre: 'base' });
};
// ── PLANO 2 · cabina/general: las tres bolas naranjas («balls of orange light») ──
const bolasT = 10.24;
const p2 = (t) => {
  const g = T.guerra(R, t, { luces: tramo(t, bolasT - 0.1, 12.2) });
  const vuelve = t > bolasT + 0.2, piloto = t > 10.9;
  R.actor(EL.radaristaAA, 103, 170, t, { dir: vuelve ? -1 : 1, habla: !vuelve && Math.sin(t * 8) > 0.2 && t > 7.4, sorpresa: vuelve && t < 12.4, dedo: t > 12.4 });
  R.actor(EL.pilotoAA, 183, 170, t, { dir: piloto ? -1 : 1, sorpresa: piloto && t < 11.8, dedo: t > 11.4 });
  T.guerraDelante(R, t, {});
  if (t > bolasT + 0.25 && t < bolasT + 1.4) ico('!', 110, 128 - Math.round(tramo(t, bolasT + 0.25, bolasT + 0.5) * 4));
};
// ── PLANO 3 · briefing/general: el piloto pega las bolas en el mapa; el tebeo de los bomberos ──
const comic = 17.4;
const p3 = (t) => {
  T.guerra(R, t, { encuadre: 'briefing' });
  // las tres bolas de papel naranja en el mapa, una a una
  [[150, 52], [164, 64], [146, 74]].forEach(([x, y], k) => { const a = tramo(t, P3 + 0.4 + k * 0.35, P3 + 0.55 + k * 0.35); if (a > 0) { R.disco(x, y, Math.round(1 + 2 * a), K('#3a1a0a')); R.disco(x, y, Math.round(2 * a), T.C.naranja); R.pset(x - 1, y - 1, K('#ffe0a0')); } });
  R.actor(EL.pilotoAA, 89, 138, t, { dir: 1, dedo: t < 15.6, habla: t > 14 && t < 16.4 && Math.sin(t * 7) > 0, sonrisa: t > comic + 0.4 });
  // el oficial en el pasillo: anota y se vuelve hacia el del tebeo
  R.actor(EL.oficialAliado, 150, 172, t, { dir: t > comic ? 1 : -1, habla: t > 14.2 && t < 15.8 && Math.sin(t * 6) > 0, sonrisa: t > comic + 0.6 });
  R.actor(EL.radaristaAA, 52, 170, t, { dir: 1, sonrisa: t > comic + 0.3 });
  R.actor(EL.soldadoGA2, 82, 170, t, { dir: 1, sorpresa: t > 14.0 && t < 15.0, sonrisa: t > comic + 0.5 });
  const lee = R.actor(EL.soldadoGA, 238, 170, t, { dir: -1, sostiene: t > comic - 0.3, sonrisa: t > comic });
  R.actor(EL.pilotoAA, 268, 170, t, { dir: -1, sonrisa: t > comic + 0.4, pal: { H: '#1c1424', h: '#3a3046' } });
  T.guerraDelante(R, t, { encuadre: 'briefing' });
  if (t > comic - 0.3) { // el tebeo abierto: tres viñetas con el bombero de casco rojo y su manguera (sin letras)
    const sube = tramo(t, comic - 0.3, comic + 0.1), mx = lee.mano[0] - 16, my = lee.mano[1] - 10 - Math.round(sube * 4);
    caja(mx - 1, my - 1, mx + 25, my + 11, K('#2a2430')); caja(mx, my, mx + 24, my + 10, K('#f4ecd4'));
    for (let k = 0; k < 3; k++) { const vx = mx + 1 + k * 8; caja(vx, my + 1, vx + 6, my + 9, [K('#f8e070'), K('#9ad0f0'), K('#f8b8a0')][k]);
      R.pset(vx + 2, my + 3, K('#d83a2a')); R.pset(vx + 3, my + 3, K('#d83a2a')); R.pset(vx + 2, my + 4, K('#f6c290')); R.linea(vx + 2, my + 5, vx + 2, my + 8, K('#2a4a8a')); if (k > 0) R.linea(vx + 3, my + 5, vx + 5, my + 4 + k, K('#4a7ac8')); }
  }
};
// ── PLANO 4 · cuartel/general: Suecia, 1946: el teléfono y el mapa que se llena de fichas («thousands») ──
const coge = 20.9, miles = 23.33;
const p4 = (t) => {
  T.guerra(R, t, { encuadre: 'cuartel', suena: t < coge });
  // las fichas rojas de los avisos, cada vez más deprisa
  const n = Math.floor(lerp(0, 8, tramo(t, 21.4, miles)) + lerp(0, 34, tramo(t, miles, 24.7)));
  for (let k = 0; k < n; k++) { const v = hh(k, 1, 51), u = 0.35 + hh(k, 2, 51) * 0.3, y = Math.round(lerp(119, 137, v)), x = Math.round(lerp(lerp(102, 90, v), lerp(222, 234, v), u));
    R.pset(x, y, K('#e83a2a')); R.pset(x + 1, y, K('#a8201a')); R.pset(x, y + 1, K('#7a1a14')); R.pset(x + 1, y + 1, K('#7a1a14')); }
  R.actor(EL.militarSuecoAA, 62, 164, t, { dir: 1, dedo: t > 21.3, sorpresa: t > miles + 0.3 && t < miles + 1.3 });
  const m = R.actor(EL.militarSueco2AA, 256, 164, t, { dir: 1, sostiene: t > coge ? [264 + 9, 142] : false, habla: t > coge + 0.3 && Math.sin(t * 8) > 0 });
  if (t > coge) { const [hx, hy] = m.mano; caja(hx - 1, hy - 5, hx + 1, hy + 1, K('#14100e')); R.pset(hx, hy - 6, K('#3a3430')); R.pset(hx, hy + 2, K('#3a3430')); }
};
// ── PLANO 5 · lago/general: el cohete fantasma («ghost rockets streaking across the sky») ──
const fantasma = 25.15, temen = 28.85;
const p5 = (t) => {
  const cu = tramo(t, fantasma, 28.6), g = T.guerra(R, t, { encuadre: 'lago', cohete: cu }); estela(20, 50, g.cohete, cu, t, fantasma + 0.82 * 3.45, [196, 82]);
  const huye = tramo(t, 29.6, 31.1);
  R.actor(EL.senor30, Math.round(lerp(46, -16, huye)), 162, t, { dir: huye > 0 ? -1 : 1, anda: huye > 0 && huye < 1, sorpresa: t > fantasma + 0.4 && huye === 0 });
  const pr = R.actor(EL.militarSuecoAA, 92, 162, t, { dir: 1, sostiene: [92 + 13, 162 - 26] });
  caja(pr.mano[0] - 2, pr.mano[1] - 3, pr.mano[0] + 3, pr.mano[1], K('#14100e')); R.pset(pr.mano[0] + 3, pr.mano[1] - 2, K('#a8c8e8'));
  R.actor(EL.militarSueco2AA, 124, 162, t, { dir: t > temen ? -1 : 1, dedo: t > fantasma + 0.3 && t < temen, enfado: t > temen, habla: t > temen + 0.3 && Math.sin(t * 7) > 0 });
  T.guerraDelante(R, t, { encuadre: 'lago' });
};
// ── PLANO 6 · lago/cerca: la estela se deshace en chispas («meteors»); «never explained» ──
const meteoro = 32.39, nunca = 34.25;
const p6 = (t) => {
  const cu = tramo(t, 31.25, meteoro + 0.55), g = T.guerra(R, t, { encuadre: 'lago', camara: 'cerca', cohete: cu }); estela(24, 34, g.cohete, cu, t, 31.25 + 0.82 * (meteoro + 0.55 - 31.25), [236, 72]);
  const l = R.actor(EL.militarSuecoAA, 104, 172, t, { dir: 1, sostiene: true, sorpresa: t > meteoro && t < meteoro + 0.9 });
  const [lx, ly] = l.mano; caja(lx - 1, ly - 4, lx + 7, ly + 2, K('#2a2018')); caja(lx, ly - 3, lx + 6, ly + 1, K('#f2ead4'));
  for (let k = 0; k < 2; k++) R.linea(lx + 1, ly - 2 + k * 2, lx + 1 + Math.round(5 * tramo(t, 33 + k * 0.5, 33.4 + k * 0.5)), ly - 2 + k * 2, K('#4a4a5a'));
  const ba = t > nunca, p = R.actor(EL.militarSueco2AA, 196, 172, t, { dir: -1, sostiene: ba ? false : [196 - 1, 172 - 26], brazos: ba && t < nunca + 1.2, triste: ba });
  if (!ba) { caja(p.mano[0] - 3, p.mano[1] - 3, p.mano[0] + 2, p.mano[1], K('#14100e')); R.pset(p.mano[0] - 3, p.mano[1] - 2, K('#a8c8e8')); }
  if (ba) ico('?', 204, 132 - Math.round(tramo(t, nunca, nunca + 0.3) * 4));
  T.guerraDelante(R, t, { encuadre: 'lago', camara: 'cerca' });
};
// ── PLANO 7 · estudio/general: GAG 7 (la lucecita es el reflejo del reloj); los dibujos a la cuerda; la maqueta ──
const para = 37.2, alza = 37.85, rie = 38.35, vuela0 = 38.6, cambio = 40.0, quinientos = 40.5;
const CARDS_P = [118, 135, 152, 169, 186];
const p7 = (t) => {
  T.estudio(R, t, { pizarra: (R2, t2, rr) => {
    // la cuerda de tender de lado a lado de la pizarra y las tarjetas que ya llegaron
    for (let x = 116; x <= 200; x++) R2.pset(x, 41 + Math.round(Math.sin((x - 116) / 84 * Math.PI) * 2), K('#e8dcc0'));
    CARDS_P.forEach((x, k) => { if (t2 >= vuela0 + 0.3 * k + 0.28) { tarjetaColgada(KINDS[k], x + 7, 43 + Math.round(Math.sin((x + 7 - 116) / 84 * Math.PI) * 2), 14, 11, t2, 0);
      if (k === 0 && t2 > quinientos && t2 < quinientos + 1.2 && Math.floor(t2 * 8) % 2) { for (let x2 = x - 1; x2 <= x + 15; x2++) { R2.pset(x2, 42, K('#ffe070')); R2.pset(x2, 56, K('#ffe070')); } for (let y2 = 42; y2 <= 56; y2++) { R2.pset(x - 1, y2, K('#ffe070')); R2.pset(x + 15, y2, K('#ffe070')); } } } });
  } });
  T.c_maqueta(R, 245, 10, t, { escala: 1.5, largo: 72, sombra: 134, forma: 'cohete', forma2: 'platillo', cambio: tramo(t, cambio, cambio + 0.8) });
  // Atom cruza, se para, la lucecita también; levanta la muñeca: es el reloj
  const anda = tramo(t, P7 + 0.1, para), x = Math.round(lerp(78, 140, anda)) + Math.round(tramo(t, 39.6, 40.2) * 14);
  const pose = t > vuela0 ? 'senala' : t > alza ? 'saluda' : anda > 0 && anda < 1 ? 'camina' : 'quieto';
  const dir = t > vuela0 ? -1 : t > para + 0.1 && t < alza ? -1 : 1;
  const a = T.AT.atom(R, x, 160, t, { dir, pose, cara: t > para && t < alza + 0.2 ? 'sorpresa' : t > rie ? 'sonrisa' : undefined });
  const [mx, my] = a.mano;
  const gag = t < vuela0 + 0.1, refl = t < alza ? [Math.round(x - 22 - 6 * Math.sin(t * 5)), 158 - Math.round(Math.abs(Math.sin(t * 6)) * 3)] : [Math.round(mx - 24 + 4 * Math.sin(t * 11)), Math.round(my + 10 + 3 * Math.sin(t * 7))];
  if (gag) bola(refl[0], refl[1], 3, t, 1);
  if (t > alza || gag) T.c_gagAA(R, mx, my, t, { tipo: 'reloj', escala: 0.5, reflejo: gag ? refl : undefined });
  // las tarjetas vuelan de la mano a su sitio en la cuerda
  for (let k = 0; k < 5; k++) { const v = tramo(t, vuela0 + 0.3 * k, vuela0 + 0.3 * k + 0.28); if (v > 0 && v < 1) { const tx = CARDS_P[k] + 7, ty = 49, cx = Math.round(lerp(mx, tx, v)), cy = Math.round(lerp(my, ty, v) - Math.sin(v * Math.PI) * 12);
    for (let s = 1; s < 4; s++) R.pset(Math.round(lerp(mx, tx, Math.max(0, v - s * 0.08))), Math.round(lerp(my, ty, Math.max(0, v - s * 0.08)) - Math.sin(Math.max(0, v - s * 0.08) * Math.PI) * 12), K('#f8f4d8'));
    tarjeta(KINDS[k] === 'hoja' ? 'bola' : KINDS[k], cx - 5, cy - 4, 10, 8, t, 0); } }
  if (t > para && t < alza) ico('!', x + 1, 132);
  T.estudioDelante(R, t, {});
};
// ── PLANO 8 · inserto: la fila de los cinco dibujos en la pizarra; Atom, en la repisa, señala 1561 y 1897 ──
const batalla = 42.6, ochocientos = 44.92, dirigible = 46.8;
const CX = [38, 99, 160, 221, 282];
const cuerdaY = (x) => 50 + Math.round(Math.sin(x / 320 * Math.PI) * 7);
const p8 = (t) => {
  const B = R.buf;
  // la pizarra de cerca: verde con polvo de tiza, borrones y viejos trazos borrados
  for (let y = 0; y < 142; y++) for (let x = 0; x < 320; x++) {
    let c;
    if (y < 5) { const g = hh(x >> 2, y, 12); c = y === 4 ? K('#3a2414') : (g < 0.3 ? K('#7a5230') : g < 0.7 ? K('#8a6038') : K('#9a6e42')); if ((x + y * 3) % 23 === 0) c = K('#6a4628'); }
    else { const n = hh(x >> 1, y >> 1, 21) * 0.6 + hh(x >> 3, y >> 3, 22) * 0.4, borr = Math.sin(x * 0.045 + Math.sin(y * 0.05) * 2) * Math.sin(y * 0.06 + x * 0.01);
      c = n < 0.25 ? K('#243e30') : n < 0.6 ? K('#2c4a3a') : K('#32523f'); if (borr > 0.72 && ((x + y) & 1)) c = K('#4a6a58'); if (hh(x, y, 23) > 0.993) c = K('#7a9a88'); }
    B[y * 320 + x] = c;
  }
  // restos de tiza: un círculo y unas olas medio borradas (sin letras ni números)
  for (let a = 0; a < 6.28; a += 0.05) if (Math.sin(a * 3) > -0.3) R.pset(Math.round(250 + Math.cos(a) * 18), Math.round(122 + Math.sin(a) * 9), K('#5a7a68'));
  for (let x = 14; x < 110; x++) if ((x >> 3) % 2) R.pset(x, 124 + Math.round(Math.sin(x * 0.3) * 2), K('#56766a'));
  // la flecha de tiza del tiempo, de izquierda a derecha por encima de la fila, con una marca sobre cada tarjeta
  for (let x = 14; x < 262; x++) { const y = 30 + Math.round(Math.sin(x * 0.05) * 0.6); if (hh(x, 3, 71) < 0.85) R.pset(x, y, K('#d8e4d8')); if (hh(x, 4, 71) < 0.5) R.pset(x, y + 1, K('#9ab0a0')); }
  for (let k = 0; k < 6; k++) { R.pset(266 - k, 30 - k, K('#d8e4d8')); R.pset(266 - k, 30 + k, K('#d8e4d8')); R.pset(265 - k, 30 - k, K('#9ab0a0')); R.pset(265 - k, 31 + k, K('#9ab0a0')); } for (let x = 262; x <= 266; x++) R.pset(x, 30, K('#d8e4d8'));
  CX.slice(0, 4).forEach((cx) => { for (let y = 26; y <= 34; y++) if (hh(cx, y, 72) < 0.85) R.pset(cx, y, K('#d8e4d8')); });
  // la repisa de roble con tizas, el borrador y el polvo
  for (let y = 136; y < 146; y++) for (let x = 0; x < 320; x++) { const g = hh(x >> 3, y, 31); B[y * 320 + x] = y === 136 ? K('#c8945a') : y > 143 ? K('#3a2414') : g < 0.4 ? K('#8a5a30') : K('#9a6a3a'); if ((x * 7 + y) % 37 === 0) B[y * 320 + x] = K('#6a4422'); }
  for (let x = 0; x < 320; x++) if (hh(x, 1, 33) < 0.35) R.pset(x, 135, K('#c8d8c8'));
  [[36, '#f4f4ec'], [52, '#f8e070'], [200, '#f4a0b8'], [216, '#f4f4ec']].forEach(([x, c]) => { caja(x, 132, x + 9, 134, K('#5a5a50')); caja(x + 1, 132, x + 9, 133, K(c)); });
  caja(150, 128, 176, 135, K('#2a1a10')); caja(151, 129, 175, 131, K('#9a6a3a')); caja(151, 132, 175, 134, K('#4a4a5a')); R.linea(152, 129, 174, 129, K('#c8945a'));
  // el friso de abajo: cuarterones de nogal con su moldura y la sombra de la repisa
  for (let y = 146; y < 180; y++) for (let x = 0; x < 320; x++) { const px = x % 80, mol = px < 3 || px > 76 || y < 150 || y > 176, g = hh(x >> 2, y >> 1, 41);
    B[y * 320 + x] = y < 149 ? K('#1a100a') : mol ? (px < 2 || y === 150 ? K('#8a5a30') : K('#5a3a20')) : g < 0.3 ? K('#6a4428') : g < 0.75 ? K('#7a4e2e') : K('#8a5a34'); if (!mol && Math.sin(x * 0.4 + y * 0.12) > 0.92) B[y * 320 + x] = K('#5a3a20'); }
  // la cuerda de tender con su caída y las cinco tarjetas que se mecen; la que nombra la voz se balancea más
  for (let x = 0; x < 320; x++) { R.pset(x, cuerdaY(x), K('#e8dcc0')); R.pset(x, cuerdaY(x) + 1, K('#8a7a5a')); }
  const viva = [tramo(t, batalla, batalla + 0.3) * (1 - tramo(t, ochocientos, ochocientos + 0.5)), tramo(t, dirigible - 0.3, dirigible), 0, 0, 0];
  CX.forEach((cx, k) => { const sw = Math.round(Math.sin(t * 2.2 + k * 1.3) * (0.4 + viva[k] * 1.6)); tarjetaColgada(KINDS[k], cx + sw, cuerdaY(cx) + 2, 48, 36, t, viva[k]); });
  // destellos del aviso de Dios sobre la hoja de 1561
  if (t > batalla + 0.6 && t < ochocientos) for (let k = 0; k < 5; k++) { const a = (t * 1.5 + k * 1.25) % 6.28, x = Math.round(CX[0] + Math.cos(a) * 30), y = Math.round(cuerdaY(CX[0]) + 20 + Math.sin(a) * 24); if (Math.sin(t * 6 + k) > 0) { R.pset(x, y, K('#fff6c0')); R.pset(x + 1, y, K('#ffe070')); R.pset(x, y + 1, K('#ffe070')); } }
  // Atom, a escala 2, anda por la repisa y señala cada dibujo cuando la voz lo nombra
  const va = tramo(t, ochocientos, ochocientos + 1.2), x = Math.round(lerp(lerp(92, 66, tramo(t, P8, batalla - 0.1)), 128, va));
  const pose = (t > batalla - 0.1 && t < ochocientos) || t > dirigible - 0.2 ? 'senala' : va > 0 && va < 1 ? 'camina' : (t < batalla - 0.1 && t > P8 + 0.1 ? 'camina' : 'quieto');
  T.AT.atom(R, x, 136, t, { s: 2, dir: t < ochocientos ? -1 : 1, pose: pose === 'camina' && t < batalla && t > batalla - 0.2 ? 'quieto' : pose, cara: t > dirigible + 0.3 ? 'sonrisa' : t > batalla + 0.2 && t < batalla + 1.2 ? 'sorpresa' : undefined });
  // el polvo de tiza que flota
  for (let k = 0; k < 10; k++) { const q = (t * 0.07 + k / 10) % 1, x2 = Math.round(20 + hh(k, 3, 61) * 280 + Math.sin(t + k) * 6), y2 = Math.round(132 - q * 80); if (!(x2 > 276 && y2 < 46)) R.pset(x2, y2, K('#9ab0a0')); }
};
// ── PLANO 9 · base/cerca: «flying machine»: el piloto sube por la escalerilla y el motor arranca ──
const maquina = 50.22;
const p9 = (t) => {
  T.guerra(R, t, { encuadre: 'base', camara: 'cerca' });
  const sube = tramo(t, P9 + 0.4, maquina - 0.2), yp = Math.round(lerp(172, 120, sube));
  if (sube < 0.97) R.actor(EL.pilotoAA, 121, yp, t, { dir: 1, anda: sube > 0 && sube < 1, quieto: sube > 0 && sube < 1 });
  R.actor(EL.radaristaAA, 150, 172, t, { dir: t < maquina ? -1 : 1, habla: t < 49.4 && Math.sin(t * 7) > 0, dedo: t > maquina + 0.2, sonrisa: t > maquina });
  R.actor(EL.soldadoGA, 206, 172, t, { dir: -1, dedo: t > maquina + 0.4, sonrisa: t > maquina + 0.4 });
  // el arranque: la hélice que se emborrona y el humo del escape
  if (t > maquina) { const e = tramo(t, maquina, maquina + 0.6);
    for (let a = 0; a < 6.28; a += 0.08) { const r = 22 * e; const x = Math.round(268 + Math.cos(a) * r * 0.35), y = Math.round(101 + Math.sin(a) * r); if (((a * 10) | 0) % 2 && !(x > 276 && y < 46)) R.pset(x, y, K('#c8ccd4')); }
    for (let k = 0; k < 5; k++) { const q = ((t - maquina) * 1.2 + k * 0.2) % 1, x = Math.round(246 - q * 40), y = Math.round(118 - q * 14 + Math.sin(k * 3 + t * 4) * 2), r = Math.round(2 + q * 5); R.disco(x, y, r, (X, Y) => ((X + Y) & 1 ? K('#8a8c94') : K('#b8bcc4'))); } }
  T.guerraDelante(R, t, { encuadre: 'base', camara: 'cerca' });
};
// ── PLANO 10 · briefing/cerca: «enemy weapons»: el dibujo de las bolas entre las siluetas de aviones enemigos ──
const enemigo = 53.52, guerraT = 55.48;
const p10 = (t) => {
  T.guerra(R, t, { encuadre: 'briefing', camara: 'cerca' });
  const clava = tramo(t, enemigo - 0.5, enemigo);
  const o = R.actor(EL.oficialAliado, 280, 172, t, { dir: -1, sostiene: clava < 1 ? [Math.round(lerp(276, 262, clava)), Math.round(lerp(150, 116, clava))] : false, dedo: clava >= 1 && t < guerraT, enfado: t > guerraT, habla: t < enemigo - 0.6 && Math.sin(t * 6) > 0 });
  // la tarjeta del dibujo: en la mano y luego clavada en el tablón con su chincheta roja
  const [tx, ty] = clava < 1 ? [o.mano[0] - 11, o.mano[1] - 16] : [246, 96];
  for (let y = ty + 2; y < ty + 20; y++) R.linea(tx + 2, y, tx + 25, y, (X, Y) => ((X + Y) & 1 ? K('#3a2414') : null));
  tarjeta('bola', tx, ty, 24, 18, t, 1);
  if (clava >= 1) { R.disco(tx + 12, ty + 1, 1.6, K('#e83a2a')); R.pset(tx + 11, ty, K('#ffb0a0'));
    const r = tramo(t, enemigo + 0.2, enemigo + 0.9); if (r > 0) { for (const [ax, ay] of [[236, 64], [276, 66]]) R.linea(tx + 12, ty + 1, Math.round(lerp(tx + 12, ax, r)), Math.round(lerp(ty + 1, ay, r)), K('#c83a3a')); } }
  if (t > enemigo + 0.1 && t < enemigo + 1.4) ico('!', 288, 136);
  if (t > guerraT) { // el sello rojo del informe: el oficial lo marca como arma enemiga
    const s = tramo(t, guerraT, guerraT + 0.2), r = 3 + s * 3; for (let a = 0; a < 6.28; a += 0.12) { R.pset(Math.round(96 + Math.cos(a) * r), Math.round(166 + Math.sin(a) * r * 0.8), K('#c83a3a')); R.pset(Math.round(96 + Math.cos(a) * (r - 1)), Math.round(166 + Math.sin(a) * (r - 1) * 0.8), K('#a82a2a')); }
    R.linea(92, 166, 100, 166, K('#c83a3a')); R.linea(96, 163, 96, 169, K('#c83a3a')); }
};
// ── PLANO 11 · cuartel/cerca: «rockets right after the first missiles» ──
const cohetes = 57.38, misiles = 59.42;
const p11 = (t) => {
  const g = T.guerra(R, t, { encuadre: 'cuartel', camara: 'cerca', suena: t < 57.0 });
  const M = g.mapa;
  // la ficha-cohete que cruza el mapa de este a oeste con su flecha a trazos
  const v = tramo(t, cohetes - 0.3, cohetes + 1.3), x0 = 214, y0 = 150, x1 = 120, y1 = 112, cx = Math.round(lerp(x0, x1, v)), cy = Math.round(lerp(y0, y1, v));
  for (let k = 0; k <= 40 * v; k++) { const u = k / 40; if (k % 4 < 2) R.pset(Math.round(lerp(x0, x1, u)), Math.round(lerp(y0, y1, u)), K('#f8f4e8')); }
  if (v > 0) { for (let j = -6; j <= 6; j++) for (let i = -10; i <= 10; i++) if (Math.hypot(i / 1.6, j) < 6 && ((cx + i + cy + j) & 1) && Math.hypot(i / 1.6, j) > 3.5) R.pset(cx + i, cy + j, K('#fff6c0'));
    caja(cx - 7, cy - 3, cx + 6, cy + 2, K('#1a1418')); caja(cx - 6, cy - 2, cx + 4, cy + 1, K('#f4f4ec')); R.linea(cx - 5, cy - 2, cx + 3, cy - 2, K('#ffffff')); R.linea(cx - 5, cy + 1, cx + 3, cy + 1, K('#b8bcc4'));
    caja(cx - 9, cy - 2, cx - 7, cy + 1, K('#e83a2a')); R.pset(cx - 10, cy - 1, K('#e83a2a')); R.pset(cx - 10, cy, K('#e83a2a')); R.pset(cx + 1, cy - 1, K('#3a7ac8'));
    for (const d of [-1, 1]) { R.linea(cx + 4, cy + d * 3, cx + 8, cy + d * 5, K('#1a1418')); R.linea(cx + 4, cy + d * 2, cx + 7, cy + d * 4, K('#8a8c94')); }
    if (Math.floor(t * 12) % 2) { R.pset(cx + 8, cy - 1, K('#ffc860')); R.pset(cx + 9, cy, K('#ff8a3a')); R.pset(cx + 8, cy + 1, K('#ffc860')); } }
  // el misil de rayas que se pone en el borde de abajo (el sur)
  const mi = tramo(t, misiles - 0.4, misiles);
  if (mi > 0) { const mx = 166, my = Math.round(lerp(196, 164, mi));
    for (let y = my - 18; y <= my + 6; y++) { const w = y < my - 12 ? Math.round((y - my + 19) / 2) : 4; R.linea(mx - w - 1, y, mx + w + 1, y, K('#14100e')); if (y > my - 18) R.linea(mx - w, y, mx + w, y, (X, Y) => (((X > mx) !== (((Y - my + 30) % 8) < 4)) ? K('#f4f4ec') : K('#2a2a30'))); }
    for (const d of [-1, 1]) for (let k = 0; k < 4; k++) R.linea(mx + d * 5, my + 2 + k, mx + d * (8 - k), my + 6, K('#14100e'));
    for (let k = 0; k <= 30 * mi; k++) if (k % 4 < 2) R.pset(mx, my - 22 - k, K('#f8f4e8')); }
  R.actor(EL.militarSueco2AA, 268, 172, t, { dir: -1, dedo: t > cohetes && t < misiles + 0.4, habla: t > misiles + 0.5 && Math.sin(t * 7) > 0, sorpresa: t > misiles && t < misiles + 0.5 });
};
// ── PLANO 12 · montanas/general: 1947, los nueve destellos («shining objects over the mountains») ──
const brillan = 65.56;
const p12 = (t) => { T.guerra(R, t, { encuadre: 'montanas', objetos: tramo(t, brillan - 0.3, P13 + 0.3) }); };
// ── PLANO 13 · montanas/cerca: Arnold los ve; en «saucers», el platillo que tiene en la cabeza ──
const platillos = 69.42;
const p13 = (t) => {
  T.guerra(R, t, { encuadre: 'montanas', camara: 'cerca', objetos: lerp(0.35, 1, tramo(t, P13, 70.5)) });
  R.actor(EL.arnold, 160, 147, t, { dir: -1, sorpresa: t < 68.3, dedo: t > 68.3 && t < platillos, sonrisa: t > platillos + 0.6 });
  T.guerraDelante(R, t, { encuadre: 'montanas', camara: 'cerca' });
  const b = tramo(t, platillos, platillos + 0.35);
  if (b > 0) { // el bocadillo de pensamiento con el platillo, sin letras
    R.pset(180, 126, K('#1a1418')); R.disco(184, 120, 2, K('#1a1418')); R.pset(184, 120, K('#f8f8f4'));
    const rx = Math.round(18 * b), ry = Math.round(11 * b), bx = 200, by = 100;
    for (let j = -ry - 1; j <= ry + 1; j++) for (let i = -rx - 1; i <= rx + 1; i++) { const d = (i * i) / ((rx + 0.5) ** 2) + (j * j) / ((ry + 0.5) ** 2), ond = 1 + 0.08 * Math.sin(Math.atan2(j, i) * 7);
      if (d < ond * 0.82) R.pset(bx + i, by + j, K('#f8f8f4')); else if (d < ond * 1.05) R.pset(bx + i, by + j, K('#1a1418')); }
    if (b >= 1) { const sy = by + 1 + Math.round(Math.sin(t * 4)); for (let i = -9; i <= 9; i++) for (let j = -3; j <= 3; j++) if ((i * i) / 90 + (j * j) / 9 < 1) R.pset(bx + i, sy + j, j < 0 ? K('#d8dce4') : K('#8a909c'));
      R.disco(bx, sy - 3, 3, K('#a8e0f0')); R.pset(bx - 1, sy - 4, K('#f8ffff')); for (let k = -6; k <= 6; k += 4) R.pset(bx + k + (Math.floor(t * 6) % 2), sy + 1, K('#ffd870')); }
  }
};
// ── PLANO 14 · cabina/cerca: el P-61 sigue con sus tres bolas; una cuarta lo adelanta hacia la luna ──
const p14 = (t) => {
  const g = T.guerra(R, t, { camara: 'cerca', luces: 1 });
  const u = tramo(t, 72.6, 75.9);
  if (u > 0 && u < 1) { const x = lerp(30, 250, u), y = lerp(150, 60, u) - Math.sin(u * 3.14) * 18;
    for (let s = 1; s < 6; s++) { const q = Math.max(0, u - s * 0.015), xx = Math.round(lerp(30, 250, q)), yy = Math.round(lerp(150, 60, q) - Math.sin(q * 3.14) * 18); if ((xx + yy + s) & 1) R.pset(xx, yy, K('#c8602a')); }
    bola(x, y, 3, t, 4); }
  for (const [k, [x0, y0, x1]] of (g.cabinas ?? []).entries()) if (t > 72.2 + k * 0.4 && t < 73.6 + k * 0.4) ico(k ? '?' : '!', Math.round((x0 + x1) / 2), y0 - 12);
};
const año = (t) => t < P4 ? 1944 : t < P8 ? 1946 : t < ochocientos ? 1561 : t < P9 ? 1897 : t < P11 ? 1944 : t < P12 ? 1946 : t < P14 ? 1947 : 1944;
const efectos = [[0.3, 'lluvia'], [1.6, 'pasos'], [8.0, 'bip'], [bolasT, 'brillo'], [11.4, 'aviso'], [P3 + 0.4, 'toc'], [comic - 0.2, 'papel'], [comic + 0.6, 'palmada'],
  [P4 + 0.2, 'ring'], [coge, 'cuelga'], [miles, 'toc'], [fantasma + 0.1, 'whoosh'], [27.9, 'brillo'], [29.7, 'pasos'], [meteoro, 'brillo'], [33.0, 'lapiz'], [nunca, 'boing'],
  [P7 + 0.2, 'pasos'], [para + 0.05, 'boing'], [alza, 'tic'], [vuela0, 'papel'], [cambio + 0.3, 'brillo'],
  [batalla, 'golpecito'], [ochocientos + 0.1, 'pasos'], [dirigible, 'golpecito'], [P9 + 0.5, 'toc'], [maquina, 'arranque'], [P10 + 0.3, 'papel'], [enemigo, 'toc'], [guerraT, 'sello'],
  [P11 + 0.2, 'ring'], [cohetes, 'whoosh'], [misiles, 'toc'], [P12 + 0.3, 'motor'], [brillan, 'brillo'], [platillos, 'pop'], [72.7, 'whoosh']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13], [P14, p14]], { cartela: '1944', efectos, año });
''')
