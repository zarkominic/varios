E = {}

E['sj-robot'] = ('El robot y los delfines', '''// SJ-ROBOT (frases 17–20), 27 de noviembre de 2015, cartela «2015». Quince planos; del 4 al 8, LA PAUSA «fíjate»
// (el mundo en gris azulado con el ⏸ y Atom al doble y a color; el estudio, a color). Cada plano corta en la palabra que
// lo abre (las marcas reales de la voz inglesa):
// 1. «Now, picture yourself aboard a Colombian Navy ship…» — la cubierta de popa del buque de la Armada al atardecer: un
//    marinero sale del contenedor-laboratorio con su café y baja a la cubierta; el oficial le habla y se vuelve al mar; el
//    del chaleco tiene la mano en la palanca del chigre; en «November» suben burbujas por la popa y en «2015» asoma el
//    morro amarillo del robot: el oficial señala, la oceanógrafa levanta los brazos.
// 2. «waiting for a torpedo-shaped robot to surface after hours, sweeping the seabed 600 meters down» — la sala de
//    pantallas de noche: el técnico de los auriculares bebe café («waiting»), el oceanógrafo señala la pantalla grande
//    («torpedo-shaped»); en «after hours» el técnico se estira con un bostezo y los vasos vacíos se apilan; en el monitor
//    de abajo a la izquierda se dibuja la traza del robot, que va y viene («sweeping»); en «600» la oceanógrafa señala la
//    cifra, que parpadea.
// 3. «a robot run by American oceanographers hired by a private company» — el robot posado en su soporte, chorreando:
//    el oceanógrafo teclea en el portátil del sonar y en «oceanographers» se vuelve con el pulgar arriba; la oceanógrafa
//    da una palmada en la cola; en «hired» entra el hombre de la empresa con su maletín, lo deja en la cubierta y en
//    «company» se dan la mano.
// 4. ⏸ «And notice this, because hardly any sunlight reaches that deep» — la bajada por el agua (hasta 0,7: no llega al
//    pecio): Atom al doble baja con su linterna; los rayos de sol se apagan («sunlight») y el haz de la linterna se
//    queda corto; la regla de la derecha baja de 0 a 420 m y el solecito de arriba se apaga («deep»).
// 5. ⏸ «so you search with sound, which travels much farther in water» — el estudio: Atom enciende la linterna y la luz
//    muere a dos pasos; la deja y sopla la caracola («sound»): las ondas cruzan el estudio, chocan con la pared y vuelven
//    ámbar («farther»); en la pizarra, a tiza, la luz corta y los anillos que llegan lejos.
// 6. ⏸ «The robot sends pulses to both sides and draws the seabed from their echoes» — la llanura a 600 m: el robot va
//    y viene con sus pulsos a los dos lados («pulses») y las franjas del fondo se dibujan detrás; Atom, de pie abajo a la
//    izquierda, señala los pulsos y luego los ecos.
// 7. ⏸ «and anything sticking up casts a shadow, like a tree at sunset» — el fondo de 200 m: el ROV pasa con su foco y
//    el fondo queda en penumbra fuera de su charco de luz, y la cesta, las rocas y los barriles echan sombras largas que
//    giran con él; Atom planta un arbolito delante de la cesta («tree») y su sombra se alarga hacia él («sunset»).
// 8. ⏸ GAG DEL CORTACÉSPED: «and since each pass covers only a strip, it sweeps back and forth, like mowing a lawn» —
//    a ras del fondo, junto a la sombra de la roca: Atom empuja un cortacésped y deja su franja rayada; en «back and
//    forth» lo rodea y corta otra franja delante, de vuelta; al fondo, el robot hace lo mismo; en «lawn», Atom, orgulloso.
// 9. «Picture after picture brings back rocks and sand» — la pantalla grande: foto tras foto (rocas, arena, la red); el
//    técnico se acerca con su café y se encoge de hombros en «sand»; la oceanógrafa señala.
// 10. GAG DEL PEZ LINTERNA: «until bronze cannons decorated with dolphins appear on the screen» — a 600 m, a oscuras:
//    la linterna de Atom alumbra la boca del cañón («bronze cannons»), parpadea y se apaga; la sacude; llega el pez
//    linterna y su farolito alumbra EL DELFÍN («dolphins», golpe): destello; Atom lo señala, contento.
// 11. «Bronze survives seawater far better than iron» — la cesta de dragado de hierro, oxidada: el grillete de bronce
//    de la cadena brilla («Bronze»); en «iron» se suelta un barrote podrido y cae en una nube de óxido; el cangrejo sale.
// 12. «so those dolphins could be matched to the records of the San José's cannons» — la mesa de la casa a la luz de la
//    vela: el pliego viejo con el dibujo del cañón y su delfín; una mano (jersey) trae la foto del fondo y la deja al
//    lado («matched»); dos círculos rojos rodean los dos delfines, el «=» y en «cannons» la marca de visto.
// 13. «and later gold coins minted in Lima in 1707 backed it up» (barra 2025: el estudio de las monedas es de 2025) —
//    la bandeja del laboratorio: la lupa de brazo baja sobre la moneda de Lima («gold coins»), que se ve grande con su
//    cruz; en «1707» se escribe la cifra en una etiqueta nueva; en «backed» cae el visto verde.
// 14. «A few days later, President Juan Manuel Santos announces it: we found the San José galleon» — la base naval de
//    Cartagena: el presidente (de perfil, traje oscuro) llega al atril; habla; en «found» los flashes y el fotógrafo
//    dispara; el público aplaude en «galleon».
// 15. «And the old question comes back stronger than ever, because the treasure is no longer a legend, but a place» —
//    la carta se abre en corte por primera vez; un «?» sube del galeón partido y crece en «stronger»; en «place» cae y se
//    hace un punto de luz que se queda sobre el galeón.''', r'''
const B = (f) => en('bordo', f), F = (f) => en('fijate', f), D = (f) => en('delfines', f), A = (f) => en('anuncio', f);
const P2 = B(0.357), P3 = B(0.7367), P4 = F(0), P5 = F(0.157), P6 = F(0.3586), P7 = F(0.5684), P8 = F(0.7453), P9 = D(-0.0085), P10 = D(0.1581), P11 = D(0.3608), P12 = D(0.5454), P13 = D(0.7796), P14 = A(-0.0143), P15 = A(0.5108);
const K = hex('#1a1424');
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const bay = (x, y) => (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const hs = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const rgb = (c) => [c & 255, (c >>> 8) & 255, (c >>> 16) & 255];
const mezcla = (c1, c2, f) => { const p = rgb(c1), q = rgb(c2); return (0xff000000 | (Math.round(p[2] + (q[2] - p[2]) * f) << 16) | (Math.round(p[1] + (q[1] - p[1]) * f) << 8) | Math.round(p[0] + (q[0] - p[0]) * f)) >>> 0; };
const osc = (x, y, f, c2 = K) => { x = Math.round(x); y = Math.round(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; const c = R.pget(x, y); if (c) R.pset(x, y, mezcla(c, c2, f)); };
const ease = (u) => u * u * (3 - 2 * u);
const voz = (t) => Math.min(1, (E.energia ? E.energia(t) : 0) * 1.4);
const habla = (t, t0, t1, v = 8) => t > t0 && t < t1 && Math.sin(t * v) > -0.2;
// la sombra de contacto bajo los pies de un chibi (x = su borde izquierdo, como R.actor)
const sombra = (x, suelo, w = 13, f = 0.42) => { const cx = Math.round(x) + 7, m = Math.floor(w / 2); for (let i = -m; i <= m; i++) { osc(cx + i, suelo, f); if (Math.abs(i) < m - 1) osc(cx + i, suelo + 1, f * 0.55); } };
const actor = (def, x, suelo, t, o = {}) => { if (!o.sinSombra) sombra(x, suelo); return R.actor(def, Math.round(x), Math.round(suelo), t, o); };
// Atom de pie con su sombra pegada (x = su centro)
const atom = (x, suelo, t, o = {}) => { const s = o.s ?? 1; if (!o.flota) for (let i = -Math.round(6 * s); i <= Math.round(6 * s); i++) { osc(x + i, suelo + 1, 0.45); if (Math.abs(i) < 4 * s) osc(x + i, suelo + 2, 0.25); } return T.AT.atom(R, Math.round(x), Math.round(suelo), t, o); };
// LA PAUSA: el mundo en gris azulado (u) con el ⏸; las motas doradas de Atom flotan por encima
const pausa = (u) => T.AT.pausa(R, u, true);
const iconoPausa = () => { R.rect(7, 23, 12, 34, K); R.rect(14, 23, 19, 34, K); R.rect(8, 24, 11, 33, hex('#f8e08a')); R.rect(15, 24, 18, 33, hex('#f8e08a')); };
const motas = (t, k0, n = 14, zona = [24, 270, 40, 168]) => { const [ax, bx, ay, by] = zona;
  for (let k = 0; k < n; k++) { const v = 2.5 + hs(k, k0, 9) * 4, x = Math.round(ax + hs(k, k0, 3) * (bx - ax) + Math.sin(t * 0.8 + k * 1.3) * 5),
    y = Math.round(ay + ((hs(k, k0, 5) * (by - ay) - t * v) % (by - ay) + (by - ay)) % (by - ay)), tw = Math.sin(t * 2.6 + k * 1.9);
    if (tw > -0.2) { R.pset(x, y, tw > 0.7 ? hex('#fff8d0') : hex('#e0c070')); if (tw > 0.92) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R.pset(x + dx, y + dy, hex('#e0c070')); } } };
// un destello de cuatro puntas
const chispa = (x, y, n, c = hex('#fff4c0')) => { x = Math.round(x); y = Math.round(y); R.pset(x, y, hex('#ffffff')); for (let i = 1; i <= n; i++) { const cc = i === n ? mezcla(c, K, 0.25) : c; R.pset(x + i, y, cc); R.pset(x - i, y, cc); R.pset(x, y + i, cc); R.pset(x, y - i, cc); } };
// burbujas que suben (n, desde x0–x1 en y0, altura h)
const burbujas = (t, k0, x0, x1, y0, h, n = 6, v = 0.7) => { for (let k = 0; k < n; k++) { const u = (t * v + hs(k, k0, 1)) % 1, x = Math.round(x0 + hs(k, k0, 2) * (x1 - x0) + Math.sin(t * 3 + k) * 1.5), y = Math.round(y0 - u * h);
  if (u > 0.85) continue; const r = hs(k, k0, 3) > 0.6 ? 1 : 0; if (r) { R.pset(x - 1, y, hex('#cfefff')); R.pset(x + 1, y, hex('#7ab8d8')); R.pset(x, y - 1, hex('#ffffff')); R.pset(x, y + 1, hex('#7ab8d8')); } else R.pset(x, y, hex('#e8f8ff')); } };
// una taza de café en la mano (hx, hy), con su vapor
const taza = (t, m, c = hex('#e8e4dc'), humo = true) => { if (!m) return; const [x, y] = m.map(Math.round); R.rect(x - 2, y - 4, x + 2, y, K); R.rect(x - 1, y - 3, x + 1, y - 1, c); R.pset(x - 1, y - 3, hex('#4a2e1e')); R.pset(x + 3, y - 3, K); R.pset(x + 3, y - 2, K);
  if (humo) for (let k = 0; k < 3; k++) { const u = (t * 0.9 + k / 3) % 1; if (u < 0.8) R.pset(x + Math.round(Math.sin(t * 3 + k * 2) * 1.2), y - 6 - Math.round(u * 6), hex('#d8dce8')); } };
// un maletín pequeño de piel (x, y = el asa)
const maletin = (x, y) => { x = Math.round(x); y = Math.round(y); R.rect(x - 1, y - 1, x + 1, y, K); R.rect(x - 5, y + 1, x + 5, y + 8, K); R.rect(x - 4, y + 2, x + 4, y + 7, hex('#6a3a20')); R.rect(x - 4, y + 2, x + 4, y + 2, hex('#9a5a30')); R.rect(x - 4, y + 4, x + 4, y + 4, hex('#4a2814')); R.pset(x - 2, y + 5, hex('#e0b440')); R.pset(x + 2, y + 5, hex('#e0b440')); };

// ── 1 · la cubierta al atardecer: esperan; en «2015» asoma el morro amarillo ──
const p1 = (t) => {
  const asoma = B(0.278), sube = ease(tramo(t, B(0.268), P2 + 0.2));
  T.buque(R, t, { encuadre: 'cubierta', luz: 'atardecer', robot: sube > 0 ? lerp(0.17, 0.32, sube) : 0 });
  // las burbujas que suben por la popa antes de que asome (de «November» a «2015»)
  const bb = tramo(t, B(0.17), B(0.3));
  if (bb > 0 && bb < 1) burbujas(t, 11, 150, 196, 116, 10, 10, 1.4);
  // el marinero sale del contenedor con su café y baja a la cubierta
  const w = tramo(t, 1.45, 3.1), mx = lerp(32, 64, ease(w)), ms = lerp(141, 160, ease(w));
  const sorbo = t > 3.5 && t < 4.5;
  const rM = actor(EL.marinoSJ, mx, ms, t, { dir: 1, anda: w > 0 && w < 1, sostiene: sorbo ? [mx + 12, ms - 17] : [mx + 15, ms - 10], sorpresa: t > asoma && t < asoma + 0.9, sonrisa: t > asoma + 0.9 });
  taza(t, rM.mano);
  // el oficial le habla y se vuelve al mar; en «2015» señala el morro
  const ofDir = t < 3.6 ? -1 : 1;
  actor(EL.oficialArmadaSJ, 96, 152, t, { dir: ofDir, habla: habla(t, 1.9, 3.5), dedo: t > asoma - 0.05 && t < asoma + 1.3, sorpresa: t > asoma && t < asoma + 0.5, sonrisa: t > asoma + 0.5 });
  // el del chaleco, con la mano en la palanca del chigre (tira en «November»)
  const tira = tramo(t, B(0.2), B(0.24));
  const px = 248, pa = lerp(-0.5, 0.5, tira);   // la palanca: de la caja (248, 150) a la empuñadura
  R.rect(244, 141, 252, 154, K); R.rect(245, 142, 251, 153, hex('#5a6470')); R.rect(245, 142, 251, 142, hex('#8a94a0')); R.pset(246, 145, tira > 0.5 ? hex('#5aff7a') : hex('#ff5a4a')); osc(244, 155, 0.4); osc(252, 155, 0.4); for (let i = 244; i <= 252; i++) osc(i, 155, 0.35);
  const ex = Math.round(px + Math.sin(pa) * 9), ey = Math.round(141 - Math.cos(pa) * 9);
  R.linea(px, 141, ex, ey, K); R.linea(px + 1, 141, ex + 1, ey, hex('#c8ccd4'));
  actor(EL.marino2SJ, 226, 156, t, { dir: 1, sostiene: [ex - 1, ey + 1], sorpresa: t > asoma && t < asoma + 0.7 });
  R.rect(ex - 1, ey - 2, ex + 2, ey, hex('#e8402a')); R.pset(ex - 1, ey - 2, K);
  // la oceanógrafa espera con su tableta; en «2015» levanta los brazos
  const hurra = t > asoma + 0.15 && t < asoma + 1.4;
  const rO = actor(EL.oceanografaSJ, 262, 160, t, { dir: -1, brazos: hurra, sostiene: hurra ? undefined : [258, 152], sonrisa: t > asoma });
  if (!hurra) { const [hx, hy] = rO.mano; R.rect(hx - 4, hy - 6, hx + 1, hy + 1, K); R.rect(hx - 3, hy - 5, hx, hy, hex('#2a3a5a')); R.pset(hx - 2, hy - 4, hex('#7ae0ff')); R.pset(hx - 1, hy - 3, hex('#4ab8d8')); }
  T.buqueDelante(R, t, { encuadre: 'cubierta', luz: 'atardecer' });
};

// ── 2 · la sala de pantallas de noche: esperan horas; la traza del robot va y viene; «600» ──
const traza = (t, u) => {
  // el monitor de abajo a la izquierda [30, 66, 96, 98]: el mapa del barrido, pasada a pasada, y el robot (punto amarillo)
  const x0 = 33, x1 = 93, y0 = 69, y1 = 95;
  R.recorte([31, 67, 95, 97]);
  R.poligono([[31, 67], [96, 67], [96, 98], [31, 98]], hex('#0a1626'));
  for (let x = x0; x <= x1; x += 6) for (let y = y0; y <= y1; y += 2) R.pset(x, y, hex('#16304a'));
  for (let y = y0; y <= y1; y += 6) for (let x = x0; x <= x1; x += 2) R.pset(x, y, hex('#16304a'));
  const n = 5, total = u * n; let px = x0, py = y0 + 2;
  for (let k = 0; k < n; k++) { const f = Math.max(0, Math.min(1, total - k)); if (f <= 0) break; const y = y0 + 2 + k * 5, a = k % 2 ? x1 - 2 : x0 + 2, b = k % 2 ? x0 + 2 : x1 - 2, xe = Math.round(lerp(a, b, f));
    // la franja barrida (clara) bajo la traza
    R.poligono([[Math.min(a, xe), y - 2], [Math.max(a, xe), y - 2], [Math.max(a, xe), y + 2], [Math.min(a, xe), y + 2]], hex(k % 2 ? '#1e4a5a' : '#245a6a'));
    R.linea(a, y, xe, y, hex('#7af0ff')); if (f >= 1 && k < n - 1) R.linea(b, y, b, y + 5, hex('#7af0ff'));
    px = xe; py = y; }
  // el robot: un torpedo amarillo de 5 px que parpadea en la punta de la traza
  const d = Math.floor(total) % 2 ? -1 : 1; R.rect(px - 2, py - 1, px + 2, py + 1, K); R.rect(px - 1, py, px + 1, py, hex('#ffd34a')); R.pset(px + 2 * d, py, hex('#fff6c0'));
  if (Math.sin(t * 9) > 0) { R.pset(px, py - 3, hex('#7af0ff')); R.pset(px, py + 3, hex('#7af0ff')); }
  R.recorte(null);
};
const p2 = (t) => {
  T.buque(R, t, { encuadre: 'pantallas', luz: 'noche' });
  traza(t, tramo(t, P2 + 0.2, B(0.70)));
  const D2 = 147, sorbo = t > B(0.365) && t < B(0.44), estira = t > B(0.507) && t < B(0.565);
  // el técnico de los auriculares: bebe café, y en «after hours» se estira con un bostezo
  const rT = actor(EL.tecnicoSJ, 50, D2, t, { dir: 1, sinSombra: true, sostiene: sorbo ? [62, D2 - 17] : undefined, brazos: estira, sorpresa: estira, triste: t > B(0.565) && t < B(0.63) });
  if (sorbo) taza(t, rT.mano, hex('#e8e4dc'), false);
  // el oceanógrafo: explica, señala la pantalla grande en «torpedo-shaped robot»
  actor(EL.oceanografoSJ, 150, D2, t, { dir: t > B(0.39) && t < B(0.48) ? 1 : -1, sinSombra: true, dedo: t > B(0.40) && t < B(0.48), habla: habla(t, B(0.39), B(0.47)) });
  // la oceanógrafa: mira su monitor; en «600» señala la cifra
  const seis = B(0.636);
  actor(EL.oceanografaSJ, 232, D2, t, { dir: 1, sinSombra: true, dedo: t > seis - 0.1 && t < seis + 1.1, sorpresa: t > seis && t < seis + 0.4, habla: habla(t, seis + 0.3, seis + 1.2) });
  T.buqueDelante(R, t, { encuadre: 'pantallas', luz: 'noche' });
  // los vasos de café vacíos que se apilan junto al técnico (pasan las horas)
  const n = 1 + Math.floor(4 * tramo(t, B(0.50), B(0.56)));
  for (let k = 0; k < n; k++) { const x = 22 + k * 6, y = 139; R.rect(x - 2, y - 6, x + 2, y, K); R.rect(x - 1, y - 5, x + 1, y - 1, hex('#f2eee6')); R.rect(x - 1, y - 3, x + 1, y - 3, hex('#c8402a')); osc(x + 3, y, 0.4); }
  // la cifra 600 del monitor de arriba a la derecha parpadea con su recuadro
  if (t > seis && t < seis + 1.6 && Math.floor((t - seis) * 6) % 2 === 0) { const c = hex('#ffd34a'); R.linea(224, 29, 254, 29, c); R.linea(224, 41, 254, 41, c); R.linea(224, 29, 224, 41, c); R.linea(254, 29, 254, 41, c); }
};

// ── 3 · el robot posado y chorreando; los oceanógrafos; el hombre de la empresa ──
const p3 = (t) => {
  T.buque(R, t, { encuadre: 'cubierta', camara: 'cerca', luz: 'atardecer', gotea: true, caida: 30 });
  const S = 162, vuelve = t > B(0.83), llega = tramo(t, B(0.872), B(0.93)), saluda = t > B(0.945);
  // el oceanógrafo teclea en el portátil del sonar; en «oceanographers» se vuelve con el pulgar arriba
  actor(EL.oceanografoSJ, 52, S, t, { dir: vuelve ? 1 : -1, sostiene: vuelve ? undefined : [44 + (Math.sin(t * 22) > 0 ? 1 : 0), 131], dedo: vuelve && t < B(0.95), sonrisa: vuelve });
  // la oceanógrafa da una palmada en la cola del robot y se vuelve hacia el que llega
  const palma = t > B(0.745) && t < B(0.82), gira = t > B(0.89);
  actor(EL.oceanografaSJ, 226, S, t, { dir: gira ? 1 : -1, sostiene: palma ? [217, 126 + (Math.sin(t * 14) > 0.5 ? 1 : 0)] : saluda ? [243, S - 10] : undefined, sonrisa: gira, habla: habla(t, B(0.89), B(0.94)) });
  // el hombre de la empresa entra con su maletín, lo deja y le da la mano
  const ex = lerp(336, 252, ease(llega)), deja = t > B(0.935);
  const rE = actor(EL.ejecutivo2, ex, S, t, { dir: -1, anda: llega > 0 && llega < 1, sostiene: saluda ? [246, S - 10] : deja ? undefined : [ex - 1, S - 8], sonrisa: true });
  if (!deja) maletin(rE.mano[0], rE.mano[1]); else { maletin(267, S - 9); for (let i = 261; i <= 273; i++) osc(i, S, 0.4); }
  if (saluda && Math.floor(t * 8) % 2) R.pset(245, S - 13, hex('#ffffff'));
};

// ── 4 · ⏸ la bajada: el sol no llega; la linterna alumbra cada vez menos ──
const p4 = (t) => {
  const u = ease(tramo(t, P4 + 0.1, P5 - 0.15)), baj = 0.7 * u, sol = 1 - tramo(t, F(0.075), F(0.14));
  T.pecio(R, t, { encuadre: 'corte', camara: 'bajada', bajada: baj });
  pausa(0.45 * Math.min(1, (t - P4) / 0.4));
  // los rayos de sol que bajan en diagonal, anchos y temblones, y se apagan con la hondura (no pisan el año ni a Atom)
  if (sol > 0) for (let k = 0; k < 5; k++) { const x0 = 6 + k * 62 + Math.sin(t * 0.4 + k * 1.7) * 8, wb = 10 + (k % 2) * 7;
    for (let y = 0; y < 180; y++) { const f = sol * (1 - y / 200) * (0.34 + 0.12 * Math.sin(t * 1.1 + k * 2)); if (f <= 0.03) continue; const xx = x0 + y * 0.42;
      for (let w = 0; w < wb; w++) { const X = Math.round(xx + w); if ((y < 22 && X < 176) || (X > 276 && y < 46)) continue; const e = 1 - Math.abs(w - wb / 2) / (wb / 2 + 1); osc(X, y, f * e * 0.75, hex('#f4fcd8')); } } }
  // en lo hondo, sin sol, solo brillan los peces linterna que pasan
  const pl = tramo(u, 0.55, 0.85);
  if (pl > 0) for (let k = 0; k < 5; k++) { const x = Math.round(330 - ((t * (14 + k * 5) + k * 70) % 380)), y = Math.round(70 + k * 19 + Math.sin(t * 2 + k) * 3);
    R.rect(x - 3, y - 1, x + 3, y + 1, hex('#0a1420')); R.pset(x + 4, y, hex('#0a1420')); R.pset(x - 4, y - 1, hex('#0a1420')); R.pset(x - 4, y + 1, hex('#0a1420'));
    if (pl > 0.3) for (const [dx, dy] of [[-2, 1], [0, 1], [2, 1], [3, -1]]) R.pset(x + dx, y + dy, (Math.floor(t * 4 + k + dx) % 3) ? hex('#7af0e0') : hex('#e8fff8')); }
  motas(t, 4, 12);
  // la regla de la hondura a la derecha (0 → 420 m: no llega a 600) y el solecito que se apaga
  const gx = 304, gy0 = 68, gy1 = 168, dep = 600 * baj, my = Math.round(gy0 + (dep / 600) * (gy1 - gy0));
  R.rect(gx - 1, gy0, gx + 1, gy1, K); R.rect(gx, gy0, gx, gy1, hex('#9ad0f0'));
  for (let m = 0; m <= 600; m += 100) { const y = Math.round(gy0 + m / 600 * (gy1 - gy0)); R.rect(gx - 4, y, gx - 2, y, hex('#9ad0f0')); }
  R.numero('600', gx - 30, gy1 + 4, { rampa: [hex('#ff8a6a'), hex('#ff5a4a'), hex('#c83a2a')] }); R.rect(gx - 4, gy1, gx + 2, gy1, hex('#ff5a4a'));
  R.poligono([[gx + 3, my], [gx + 8, my - 3], [gx + 8, my + 3]], hex('#ffd34a')); R.linea(gx + 3, my, gx + 8, my - 3, K);
  if (dep > 5) R.numero(String(Math.round(dep / 10) * 10), gx - 20, my + 3, { centro: true });
  const sc = mezcla(hex('#ffe060'), hex('#5a6a7a'), 1 - sol), sx = 304, sy = 57;
  R.disco(sx, sy, 4, K); R.disco(sx, sy, 3, sc); if (sol > 0.05) for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + t * 0.3, l = 3 + 4 * sol; R.linea(Math.round(sx + Math.cos(a) * 5), Math.round(sy + Math.sin(a) * 5), Math.round(sx + Math.cos(a) * (5 + l)), Math.round(sy + Math.sin(a) * (5 + l)), sc); }
  // Atom al doble baja (flota, se mece) con su linterna, que alumbra cada vez menos
  const ax = 140 + Math.sin(t * 1.1) * 4, ay = 120 + Math.sin(t * 1.7) * 3;
  burbujas(t, 4, ax - 6, ax + 6, ay - 34, 40, 5, 0.9);
  const r = atom(ax, ay, t, { s: 2, dir: 1, pose: 'sostiene', flota: true, cara: t > F(0.13) ? 'sorpresa' : 'normal', habla: voz(t) * 0.5 });
  T.c_gag(R, r.mano[0], r.mano[1], t, { que: 'linterna', escala: 2, dir: 1, ang: -0.35, luz: lerp(1, 0.4, u), alcance: lerp(34, 10, u), agua: true });
};

// ── 5 · ⏸ el estudio: la luz muere a dos pasos; el sonido llega lejos y vuelve ──
const p5 = (t) => {
  const clic = P5 + 0.1, sopla = F(0.197), lejos = F(0.262), vuelta = F(0.285);
  const pizarra = (R, t, [x0, y0, x1, y1]) => {
    // a tiza: la línea del agua; a la izquierda la linterna con su luz corta; a la derecha los anillos que llegan lejos
    const tiza = hex('#e8ece0'), am = hex('#f0d870');
    for (let x = x0 + 4; x < x1 - 4; x++) if ((x & 1) === 0) R.pset(x, y0 + 12 + Math.round(Math.sin(x * 0.4) * 1.5), tiza);
    R.linea(x0 + 8, y0 + 34, x0 + 14, y0 + 34, tiza); R.linea(x0 + 8, y0 + 37, x0 + 14, y0 + 37, tiza); R.linea(x0 + 14, y0 + 33, x0 + 16, y0 + 33, tiza); R.linea(x0 + 14, y0 + 38, x0 + 16, y0 + 38, tiza);
    for (let k = 0; k < 6; k++) R.pset(x0 + 18 + k, y0 + 35 - Math.round(k * 0.5), am), R.pset(x0 + 18 + k, y0 + 36 + Math.round(k * 0.5), am);
    R.linea(x0 + 26, y0 + 30, x0 + 30, y0 + 41, hex('#e86a5a')); R.linea(x0 + 30, y0 + 30, x0 + 26, y0 + 41, hex('#e86a5a'));
    const v = tramo(t, sopla, F(0.30)); const cx = x0 + 40, cy = y0 + 36;
    R.disco(cx, cy, 2, tiza);
    for (let k = 0; k < 5; k++) { const rr = 4 + k * 9 * v + (t * 6 % 9) * v; if (rr > 4) for (let a = -1.2; a <= 1.2; a += 0.06) { const X = Math.round(cx + Math.cos(a) * rr), Y = Math.round(cy + Math.sin(a) * rr * 0.7); if (X < x1 - 3) R.pset(X, Y, tiza); } }
  };
  T.estudio(R, t, { pizarra });
  // las ondas de la caracola cruzan el estudio hasta la pared de la derecha y vuelven en ámbar
  const ax = 84, S = 160;
  const enMano = t < sopla - 0.28 ? 'linterna' : 'caracola', boca = t > sopla - 0.12 && t < lejos;
  const r = atom(ax, S, t, { s: 2, dir: 1, pose: t > lejos && t < vuelta + 0.9 ? 'senala' : 'sostiene', cara: boca ? 'sorpresa' : t > lejos ? 'sonrisa' : t > clic + 0.3 && t < sopla - 0.3 ? 'triste' : 'normal', habla: boca ? 0 : voz(t) });
  if (enMano === 'linterna') T.c_gag(R, r.mano[0], r.mano[1], t, { que: 'linterna', escala: 2, dir: 1, ang: -0.15, luz: t > clic ? 1 : 0, alcance: 14 });
  else {
    // la linterna, en el suelo, todavía encendida (su luz corta en las tablas)
    T.c_gag(R, 112, 158, t, { que: 'linterna', escala: 2, dir: 1, ang: 0, luz: 0.8, alcance: 12 });
    if (t < lejos) T.c_gag(R, boca ? r.centro[0] + 15 : r.mano[0] + 2, boca ? r.centro[1] + 5 : r.mano[1] + 1, t, { que: 'caracola', escala: 1.2, dir: 1 });
    else T.c_gag(R, r.mano1[0] - 2, r.mano1[1] + 1, t, { que: 'caracola', escala: 1.2, dir: -1 });
  }
  // las ondas: arcos de 2 px (blanco por dentro, cian por fuera) que cruzan el estudio hasta la pared; vuelven en ámbar
  const arco = (cx, cy, rr, a0, a1, c1, c2, xmin, xmax) => { for (let a = a0; a <= a1; a += 0.6 / rr) { const ca = Math.cos(a), sa = Math.sin(a);
    for (const [dr, c] of [[0, c1], [1, c2], [-1, c2]]) { const X = Math.round(cx + ca * (rr + dr)), Y = Math.round(cy + sa * (rr + dr) * 0.75); if (X < xmin || X > xmax || Y < 40 || Y > 176 || (X > 272 && Y < 50)) continue; R.pset(X, Y, c); } } };
  const v = tramo(t, sopla, lejos + 0.3), bx = ax + 26, by = 130;
  if (v > 0) for (let k = 0; k < 4; k++) { const rr = v * 250 - k * 26; if (rr < 6 || rr > 236) continue; arco(bx, by, rr, -0.62, 0.62, hex('#ffffff'), mezcla(hex('#7ae8ff'), hex('#2a7a9a'), rr / 300), bx, 298); }
  const w = tramo(t, vuelta - 0.25, P6 - 0.1);
  if (w > 0 && w < 1) for (let k = 0; k < 3; k++) { const rr = 20 + w * 190 - k * 24; if (rr < 8) continue; arco(298, by, rr, Math.PI - 0.6, Math.PI + 0.6, hex('#fff0c0'), hex('#ffb03a'), bx + 6, 298); }
  // el destello donde la onda choca con la pared
  if (t > lejos - 0.15 && t < lejos + 0.5) chispa(300, by, 3 + Math.round(Math.sin(t * 20) * 1.5), hex('#9af0ff'));
  T.estudioDelante(R, t, {});
  iconoPausa(); motas(t, 5, 10);
};

// ── 6 · ⏸ la llanura a 600 m: el robot barre con sus pulsos; las franjas se dibujan detrás ──
const p6 = (t) => {
  const f = 0.15 + 0.75 * tramo(t, P6 + 0.1, P7 - 0.1), pulsos = F(0.413), ecos = F(0.53);
  const g = T.fondoMar(R, t, { encuadre: 'franjas', franjas: f, robot: true, sonar: true, luz: 'foco' });
  T.fondoMarDelante(R, t, { encuadre: 'franjas' });
  pausa(0.3);
  vidaHonda(t, 1, 34, 3);
  // los pulsos a color: abanicos cian que salen del robot a los dos lados, en perspectiva; desde «echoes», los ecos ámbar vuelven
  const [rx, ry] = g.robot, sc = Math.max(0.35, 0.3 + (ry - 94) / 40);
  const fan = (rr, s0, c, paso) => { for (let a = -0.55; a <= 0.55; a += paso) { const X = Math.round(rx + s0 * Math.cos(a) * rr), Y = Math.round(ry + 3 + Math.sin(a) * rr * 0.3); if (X < 0 || X > 319 || Y < 26) continue; R.pset(X, Y, c); } };
  if (t > pulsos - 0.7) for (let k = 0; k < 3; k++) { const ph = ((t * 1.2) + k / 3) % 1, rr = (8 + ph * 110) * sc; const c = mezcla(hex('#bff8ff'), hex('#2a6a8a'), ph * 0.8);
    for (const s0 of [-1, 1]) { fan(rr, s0, c, 0.02); fan(rr + 1, s0, mezcla(c, hex('#0a2030'), 0.4), 0.03); } }
  if (t > ecos - 0.3) for (let k = 0; k < 2; k++) { const ph = 1 - ((t * 1.2 + k / 2 + 0.17) % 1), rr = (8 + ph * 100) * sc;
    for (const s0 of [-1, 1]) fan(rr, s0, hex('#ffc04a'), 0.035); }
  motas(t, 6, 10);
  // Atom, de pie abajo a la izquierda: señala los pulsos y luego los ecos
  atom(52, 172, t, { s: 2, dir: 1, pose: (t > pulsos - 0.2 && t < pulsos + 1.2) || (t > ecos - 0.2 && t < ecos + 1.0) ? 'senala' : 'quieto', cara: t > ecos ? 'sonrisa' : 'normal', habla: voz(t) });
};

// ── 7 · ⏸ el fondo de 200 m: el foco del ROV pasa y cada cosa que sobresale echa una sombra larga ──
const sombraLarga = (bx, by, w, h, lx, ly, f = 0.6, max = 110, grueso = 0) => {
  const dx = bx - lx, alto = Math.max(16, by - ly), L = Math.min(max, h * Math.abs(dx) / alto * 1.6), d = dx >= 0 ? 1 : -1, T0 = grueso || Math.max(2, w * 0.28);
  if (L < 3) return;
  for (let i = Math.round(w * 0.3); i <= L; i++) { const q = i / L, th = T0 * (1 - q * 0.65), x = Math.round(bx + d * i), yc = by - 1 - i * 0.03;
    for (let j = -Math.ceil(th); j <= Math.ceil(th); j++) { const y = Math.round(yc + j), borde = Math.abs(j) > th - 0.6, a = f * (1 - q * 0.5); if (!borde) osc(x, y, a); else if (bay(x, y) < 0.5) osc(x, y, a * 0.6); } }
};
// la vida de lo hondo: una medusa que late con la campana encendida y peces linterna con sus puntos de luz
const vidaHonda = (t, k0, y0, n = 3) => {
  const jx = Math.round(30 + ((t * 5 + k0 * 97) % 230)), jy = Math.round(y0 + 6 + Math.sin(t * 0.9 + k0) * 5), lat = 0.5 + 0.5 * Math.sin(t * 3 + k0);
  for (let i = -5; i <= 5; i++) for (let j = -4; j <= 1; j++) { const e = (i * i) / 25 + (j * j) / 16; if (e > 1) continue; R.pset(jx + i, jy + j - Math.round(lat), mezcla(hex('#4a2a6a'), hex('#f0b0ff'), (0.35 + 0.5 * lat) * (1 - e * 0.6))); }
  R.pset(jx - 2, jy - 3 - Math.round(lat), hex('#ffffff'));
  for (let k = -2; k <= 2; k++) for (let j = 0; j < 9; j++) R.pset(Math.round(jx + k * 2 + Math.sin(t * 4 + j * 0.7 + k) * 1.2), jy + 2 + j, (j + k) % 3 ? hex('#7a5a9a') : hex('#d8a0f0'));
  for (let k = 0; k < n; k++) { const x = Math.round(330 - ((t * (10 + k * 4) + k * 110 + k0 * 40) % 380)), y = Math.round(y0 + 18 + k * 11 + Math.sin(t * 2 + k) * 2);
    R.rect(x - 3, y - 1, x + 3, y + 1, hex('#0a1420')); R.pset(x + 4, y, hex('#0a1420')); R.pset(x - 4, y - 1, hex('#0a1420')); R.pset(x - 4, y + 1, hex('#0a1420')); R.pset(x + 2, y - 1, hex('#e8fff8'));
    for (const dx of [-2, 0, 2]) R.pset(x + dx, y + 1, (Math.floor(t * 4 + k + dx) % 3) ? hex('#7af0e0') : hex('#e8fff8')); }
};
const arbolito = (x, y, k, t) => { if (k <= 0) return; const s = k; x = Math.round(x); y = Math.round(y);
  R.rect(x - 1, y - Math.round(10 * s), x + 1, y, K); R.rect(x, y - Math.round(10 * s), x, y - 1, hex('#8a5a30'));
  const cy = y - Math.round(13 * s), sw = Math.sin(t * 2) * 0.6;
  for (const [dx, dy, r, c] of [[0, 1, 6, '#1e5a2a'], [-3, 2, 4, '#2a7a3a'], [3, 2, 4, '#2a7a3a'], [sw - 1, -2, 4, '#4aa04a'], [1, -4, 2.5, '#7ac85a']]) { R.disco(Math.round(x + dx * s), Math.round(cy + dy * s), (r + 0.8) * s, K); }
  for (const [dx, dy, r, c] of [[0, 1, 6, '#1e5a2a'], [-3, 2, 4, '#2a7a3a'], [3, 2, 4, '#2a7a3a'], [sw - 1, -2, 4, '#4aa04a'], [1, -4, 2.5, '#7ac85a']]) R.disco(Math.round(x + dx * s), Math.round(cy + dy * s), r * s, hex(c));
  R.pset(x - 2, cy - 2, hex('#e8402a')); R.pset(x + 3, cy + 1, hex('#e8402a')); };
const p7 = (t) => {
  const v = 0.86 * tramo(t, P7 - 0.3, P8), arbol = F(0.691), tarde = F(0.704);
  const g = T.fondoMar(R, t, { encuadre: 'somero', rov: v });
  const [lx, ly] = g.rov;
  // las sombras largas de lo que sobresale, opuestas al foco
  T.fondoMarDelante(R, t, { encuadre: 'somero' });
  pausa(0.35);
  // fuera del charco de luz del ROV, el fondo se queda en penumbra (así se leen la luz que pasa y las sombras)
  for (let y = 112; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot((x - lx) / 1.7, (y - 150) * 1.2), f = Math.min(0.45, Math.max(0, (d - 50) / 150) * 0.45); if (f > 0.02) osc(x, y, f, hex('#06101c')); }
  for (const [bx, by, w, h, gr] of [[30, 160, 16, 12, 0], [274, 156, 18, 14, 0], [122, 134, 14, 10, 0], [96, 148, 8, 10, 0], [232, 138, 8, 10, 0], [172, 156, 40, 24, 6]]) sombraLarga(bx, by, w, h, lx, ly, 0.8, 120, gr);
  motas(t, 7, 10);
  // Atom trae el arbolito, lo planta en «tree» y su sombra se alarga en «sunset»
  const planta = t > arbol, ax = 100, S = 158, tx = 132;
  if (planta) { const k = Math.min(1, (t - arbol) / 0.25) * 1.4; sombraLarga(tx, S + 1, 10, 22 * k, lx, ly - 30, 0.9, 130, 3); arbolito(tx, S, k, t); for (let i = -5; i <= 5; i++) osc(tx + i, S + 1, 0.4); }
  const r = atom(ax, S, t, { s: 2, dir: 1, pose: !planta ? 'sostiene' : t > tarde && t < tarde + 1.2 ? 'senala' : 'quieto', cara: t > tarde ? 'sonrisa' : 'normal', habla: voz(t) });
  if (!planta) arbolito(r.mano[0] + 3, r.mano[1] + 6, 1, t);
};

// ── 8 · ⏸ GAG DEL CORTACÉSPED: franja a franja, ida y vuelta ──
const franja = (x0, x1, y0, y1) => { const a = Math.round(Math.min(x0, x1)), b = Math.round(Math.max(x0, x1));
  if (b <= a) return;
  for (let y = y0; y <= y1; y++) for (let x = a; x <= b; x++) { const c = R.pget(x, y); if (!c) continue; const raya = ((x + (y >> 1)) % 4) === 0, ond = Math.sin(x * 0.5 + y) > 0.6; R.pset(x, y, mezcla(c, hex(raya ? '#e8eef4' : ond ? '#b8c2cc' : '#a8b2bc'), raya ? 0.7 : 0.55)); }
  R.linea(a, y0 - 1, b, y0 - 1, hex('#5a6470')); R.linea(a, y1 + 1, b, y1 + 1, hex('#3a424c')); };
const p8 = (t) => {
  const ida0 = P8 + 0.2, ida1 = F(0.86), vuelta0 = F(0.875), vuelta1 = F(0.94), lawn = F(0.968);
  const u1 = tramo(t, ida0, ida1), u2 = tramo(t, vuelta0, vuelta1);
  const wx1 = lerp(150, 284, u1), wx2 = lerp(252, 140, u2), gira = tramo(t, ida1 + 0.02, vuelta0);
  const g = T.fondoMar(R, t, { encuadre: 'franjas', camara: 'cerca', sombra: 1 });
  // al fondo, el robot hace lo mismo: una pasada a la derecha y otra de vuelta
  const rv = tramo(t, ida0, vuelta1), rxb = rv < 0.5 ? lerp(40, 290, rv * 2) : lerp(290, 40, (rv - 0.5) * 2), ryb = rv < 0.5 ? 98 : 106;
  T.fondoMarDelante(R, t, { encuadre: 'franjas', camara: 'cerca' });
  pausa(0.3);
  vidaHonda(t, 2, 30, 2);
  // las dos franjas del cortacésped, claras y rayadas como un césped: la de la ida y, en la vuelta, otra delante
  if (u1 > 0) franja(132, wx1 - 12, 154, 163);
  if (u2 > 0) franja(wx2 + 12, 262, 167, 176);
  T.c_robot(R, rxb, ryb, t, { escala: 0.3, dir: rv < 0.5 ? 1 : -1, luz: 'agua' });
  if (Math.sin(t * 6) > 0) for (const s of [-1, 1]) for (let a = -0.4; a <= 0.4; a += 0.08) R.pset(Math.round(rxb + s * Math.cos(a) * 18), Math.round(ryb + 3 + Math.sin(a) * 5), hex('#7ae8ff'));
  motas(t, 8, 8);
  // Atom empuja el cortacésped (la rueda en y 166, Atom detrás en y 158)
  // en la vuelta, Atom rodea el cortacésped (de detrás a delante) y lo empuja hacia la izquierda
  const vuelve = t > ida1 + 0.02, dir = vuelve ? -1 : 1, wx = vuelve ? wx2 : wx1, anda = (u1 > 0 && u1 < 1) || (u2 > 0 && u2 < 1) || (gira > 0 && gira < 1);
  const wy = vuelve ? 177 : 166;
  const ax = vuelve ? (gira < 1 ? lerp(252.5, 283.5, ease(gira)) : wx + 31.5) : wx - 31.5, ay = vuelve ? lerp(158, 169, ease(gira)) : 158;
  const fin = t > vuelta1;
  atom(ax, ay, t, { s: 2, dir, pose: fin ? (t > lawn ? 'brazos' : 'quieto') : anda ? 'camina' : 'sostiene', cara: fin ? 'sonrisa' : t > ida1 && t < vuelta0 + 0.2 ? 'sorpresa' : 'normal', habla: voz(t) * 0.5 });
  T.c_gag(R, wx, wy, t, { que: 'cortacesped', escala: 1, dir, anda });
  // la arena que salta del molinete
  if (anda) for (let k = 0; k < 4; k++) { const u = (t * 3 + k / 4) % 1; R.pset(Math.round(wx - dir * (4 + u * 10)), Math.round(wy - 4 - Math.sin(u * Math.PI) * 6), hex('#c8d0d8')); }
  if (t > lawn) for (let k = 0; k < 3; k++) chispa(150 + k * 50 + Math.sin(t * 3 + k) * 3, 170 - k % 2 * 10, 1 + (Math.floor(t * 6 + k) % 2), hex('#e8f8ff'));
};

// ── 9 · la pantalla grande: foto tras foto, rocas y arena ──
const p9 = (t) => {
  const foto = 0.75 * tramo(t, P9 + 0.1, P10 - 0.05), arena = D(0.104);
  T.buque(R, t, { encuadre: 'pantallas', camara: 'cerca', foto });
  // el técnico se acerca con su café y se encoge de hombros en «sand»
  const w = tramo(t, P9 + 0.1, D(0.06)), tx = lerp(-16, 14, ease(w));
  const enc = t > arena && t < arena + 0.9;
  const rT = actor(EL.tecnicoSJ, tx, 176, t, { dir: 1, anda: w > 0 && w < 1, brazos: enc, triste: enc, sostiene: enc ? undefined : [tx + 14, 168] });
  if (!enc) taza(t, rT.mano);
  // la oceanógrafa, a la derecha, señala la foto
  actor(EL.oceanografaSJ, 288, 176, t, { dir: -1, dedo: t > D(0.07) && t < D(0.12), habla: habla(t, D(0.02), D(0.1)) });
  T.buqueDelante(R, t, { encuadre: 'pantallas', camara: 'cerca' });
};

// ── 10 · GAG DEL PEZ LINTERNA: se apaga la linterna; el pez alumbra el delfín ──
const p10 = (t) => {
  const canones = D(0.17), apaga = D(0.205), sacude = D(0.22), delfin = D(0.25), ya = D(0.27);
  const parpadea = t > apaga - 0.35 && t < apaga, encendida = t < apaga;
  const llega = tramo(t, D(0.19), delfin - 0.15), fx = lerp(338, 262, ease(llega)), fy = 128 + Math.sin(t * 1.6) * 2;
  const lure = [fx - 13, fy - 14];
  const brilla = t > delfin ? 1.15 + 0.15 * Math.max(0, 1 - (t - delfin) * 2) : 0.8;
  const L = [];
  if (llega > 0) L.push([lure[0], lure[1], t > delfin - 0.1 ? 78 : 48, brilla * 1.15]);
  const ax = 46, S = 150;
  if (encendida && (!parpadea || Math.sin(t * 40) > 0)) { L.push([96, 134, 34, 1.1]); L.push([134, 128, 26, 0.6]); }
  L.push([ax, S - 14, 24, 0.6]);
  T.pecio(R, t, { camara: 'cerca', luz: 'oscuro', luces: L });
  // Atom: alumbra la boca del cañón; la linterna parpadea y se apaga; la sacude; señala el delfín
  const sac = t > sacude && t < delfin - 0.1, sx = sac ? Math.round(Math.sin(t * 30) * 2) : 0;
  const pose = t > ya ? 'senala' : 'sostiene';
  const r = atom(ax, S, t, { s: 1.5, dir: t > delfin - 0.3 && t < ya ? 1 : 1, pose, cara: t > delfin ? 'sorpresa' : sac ? 'triste' : 'normal', habla: 0 });
  if (pose === 'sostiene') T.c_gag(R, r.mano[0] + sx, r.mano[1] + (sac ? Math.round(Math.cos(t * 30)) : 0), t, { que: 'linterna', escala: 1.5, dir: 1, ang: -0.35, luz: encendida ? 1 : 0, parpadea, alcance: 30 });
  else T.c_gag(R, ax - 10, S - 1, t, { que: 'linterna', escala: 1.5, dir: -1, ang: 0, luz: 0, alcance: 10 });
  // el pez linterna, que llega y le alumbra el delfín
  T.c_pezLinterna(R, fx, fy, t, { dir: -1, escala: 1, luz: Math.min(1, brilla), nada: llega > 0 && llega < 1 ? 1 : 0.2 });
  // el golpe: destello en el delfín
  if (t > delfin && t < delfin + 0.9) { const k = (t - delfin) / 0.9; chispa(227, 117, Math.round(2 + 5 * (1 - k)), hex('#fff4c0')); const rr = 6 + k * 16; for (let a = 0; a < Math.PI * 2; a += 0.1) R.pset(Math.round(227 + Math.cos(a) * rr), Math.round(119 + Math.sin(a) * rr * 0.7), hex('#bffff0')); }
  T.pecioDelante(R, t, { camara: 'cerca', luz: 'oscuro' });
};

// ── 11 · la cesta de hierro se deshace; el bronce aguanta ──
const p11 = (t) => {
  const bronce = D(0.389), hierro = D(0.514);
  T.fondoMar(R, t, { encuadre: 'somero', camara: 'cerca' });
  // el grillete de bronce de la cadena: limpio y dorado entre los eslabones oxidados, con su brillo en «Bronze»
  const gx = 262, gy = 148, BR = [hex('#fff0b0'), hex('#f0c860'), hex('#c8923a'), hex('#8a5a24')];
  for (let a = Math.PI * 0.95; a <= Math.PI * 2.05; a += 0.04) { for (const [dr, c] of [[7, K], [6, BR[2]], [5, BR[1]], [4, BR[2]], [3, K]]) R.pset(Math.round(gx + Math.cos(a) * dr), Math.round(gy + Math.sin(a) * dr * 1.1), c); }
  for (const sx of [-1, 1]) { R.rect(gx + sx * 6 - 1, gy, gx + sx * 6 + 1, gy + 9, K); R.rect(gx + sx * 6, gy, gx + sx * 6, gy + 8, BR[1]); }
  R.rect(gx - 9, gy + 8, gx + 9, gy + 11, K); R.rect(gx - 8, gy + 9, gx + 8, gy + 10, BR[2]); R.rect(gx - 8, gy + 9, gx + 8, gy + 9, BR[0]); R.disco(gx - 9, gy + 9, 2, BR[1]); R.disco(gx + 9, gy + 9, 2, BR[3]);
  R.pset(gx - 4, gy - 5, BR[0]); R.pset(gx - 3, gy - 6, BR[0]); R.pset(gx - 5, gy - 3, BR[0]);
  for (let i = -9; i <= 9; i++) osc(gx + i, gy + 13, 0.4);
  if (Math.sin(t * 2.3) > 0.85) chispa(gx + 5, gy - 4, 1, BR[0]);
  if (t > bronce && t < bronce + 1.4) { const k = (t - bronce) / 1.4; chispa(gx - 6 + Math.round(k * 12), gy - 5 + Math.round(k * 2), 2 + Math.round(3 * Math.sin(k * Math.PI)), hex('#fff4c0')); }
  // en «iron» se suelta un barrote podrido de la cesta y cae en una nube de óxido
  const cae = tramo(t, hierro - 0.15, hierro + 0.4), bx0 = 122, by0 = 146;
  const byc = Math.round(by0 + cae * cae * 16), ang = cae * 0.5, x2 = Math.round(bx0 + Math.cos(ang) * 30), y2 = Math.round(byc + Math.sin(ang) * 6);
  if (cae > 0) { for (const d of [-2, 2]) R.linea(bx0, byc + d, x2, y2 + d, K); for (const d of [-1, 0, 1]) R.linea(bx0, byc + d, x2, y2 + d, d < 0 ? hex('#c87a3a') : hex('#8a4a24'));
    for (let k = 0; k < 7; k++) R.pset(Math.round(bx0 + (x2 - bx0) * k / 7), Math.round(byc + (y2 - byc) * k / 7) - 1, hex('#e89a5a')); }
  // la nube de óxido al caer
  if (cae >= 1) { const q = tramo(t, hierro + 0.4, hierro + 2.2); if (q < 1) for (let k = 0; k < 28; k++) { const a = hs(k, 3) * Math.PI, d = 3 + q * 26 * (0.4 + hs(k, 4)); const X = Math.round(bx0 + 15 + Math.cos(a) * d * 1.5), Y = Math.round(165 - Math.sin(a) * d * 0.8 - q * 6);
    if (bay(X, Y) < 1 - q) { R.pset(X, Y, k % 3 ? hex('#a85a2a') : hex('#d88a4a')); if (k % 4 === 0) R.pset(X + 1, Y, hex('#8a4a24')); } } }
  // copos de óxido que se desprenden todo el rato
  for (let k = 0; k < 6; k++) { const u = (t * 0.25 + hs(k, 7)) % 1; R.pset(Math.round(110 + hs(k, 8) * 110 + Math.sin(t + k) * 2), Math.round(90 + u * 70), hex('#b8683a')); }
  T.fondoMarDelante(R, t, { encuadre: 'somero', camara: 'cerca' });
};

// ── 12 · la casa a la luz de la vela: el pliego del cañón y la foto del fondo, frente a frente ──
const p12 = (t) => {
  const trae = tramo(t, P12 + 0.25, D(0.615)), suelta = tramo(t, D(0.625), D(0.66)), registros = D(0.648), canones = D(0.721);
  T.cadiz(R, t, { encuadre: 'casa', camara: 'cerca', carta: 1, luz: 'tarde' });
  // la sombra del visillo que mece el aire, en el borde del hueco de luz del balcón (la pared de arriba)
  for (let y = 2; y < 60; y++) { const xe = 172 + y * 0.4 + Math.sin(t * 1.3 + y * 0.09) * 5; for (let x = Math.round(xe); x < xe + 10; x++) if (bay(x, y) < 0.55) osc(x, y, 0.1, hex('#5a3a24')); }
  // el pliego viejo con el dibujo a tinta del cañón y su delfín (en el cascabel)
  const px0 = 92, py0 = 112, px1 = 168, py1 = 152, tin = hex('#3a2a1e'), pap = hex('#e8d8b0'), papS = hex('#c0a878');
  R.poligono([[px0 + 3, py0 + 1], [px1, py0], [px1 + 3, py1], [px0, py1 + 1]], K);
  R.poligono([[px0 + 4, py0 + 2], [px1 - 1, py0 + 1], [px1 + 2, py1 - 1], [px0 + 1, py1]], pap);
  for (let y = py0 + 2; y < py1; y++) for (let x = px0 + 2; x < px1 + 2; x++) if (hs(x >> 1, y >> 1, 5) > 0.86) osc(x, y, 0.12, papS);
  R.linea(px0 + 40, py0 + 2, px0 + 40, py1, papS);
  // el cañón a tinta, de perfil (boca a la izquierda, cascabel con el delfín a la derecha)
  const cy = 128; R.poligono([[px0 + 10, cy - 3], [px0 + 52, cy - 5], [px0 + 52, cy + 5], [px0 + 10, cy + 3]], hex('#d8c498')); for (const d of [0, 1]) { R.linea(px0 + 10, cy - 3 - d, px0 + 52, cy - 5 - d, tin); R.linea(px0 + 10, cy + 3 + d, px0 + 52, cy + 5 + d, tin); } R.linea(px0 + 10, cy - 3, px0 + 10, cy + 3, tin); R.linea(px0 + 9, cy - 4, px0 + 9, cy + 4, tin);
  for (const xx of [px0 + 18, px0 + 32, px0 + 46]) R.linea(xx, cy - 4, xx, cy + 4, tin);
  R.linea(px0 + 52, cy - 5, px0 + 56, cy - 3, tin); R.linea(px0 + 52, cy + 5, px0 + 56, cy + 3, tin); R.linea(px0 + 56, cy - 3, px0 + 56, cy + 3, tin);
  // el delfín arqueado sobre el lomo, junto al cascabel
  const dx = px0 + 40, dy = cy - 7; for (const d of [0, 1]) { R.linea(dx - 7, dy + 2 + d, dx - 3, dy - 3 + d, tin); R.linea(dx - 3, dy - 3 + d, dx + 2, dy - 4 + d, tin); R.linea(dx + 2, dy - 4 + d, dx + 6, dy - 1 + d, tin); R.linea(dx + 6, dy - 1 + d, dx + 7, dy + 2 + d, tin); } R.pset(dx - 1, dy - 4, tin); R.pset(dx - 1, dy - 5, tin); R.pset(dx + 7, dy + 3, tin); R.pset(dx + 8, dy + 2, tin);
  // renglones a trazos (sin letras) y la firma
  for (let k = 0; k < 3; k++) for (let x = px0 + 10; x < px1 - 8; x += 3) if (hs(x, k, 2) > 0.3) R.pset(x, py1 - 12 + k * 3, hex('#7a6a54'));
  // la foto del fondo que trae la mano (jersey azul), y se queda junto al pliego
  const fx = Math.round(lerp(262, 186, ease(trae))), fy = Math.round(lerp(148, 120, ease(trae)));
  R.rect(fx - 1, fy - 1, fx + 41, fy + 31, K); R.rect(fx, fy, fx + 40, fy + 30, hex('#f4f2ee'));
  R.rect(fx + 3, fy + 3, fx + 37, fy + 25, hex('#12303a'));
  for (let y = fy + 3; y <= fy + 25; y++) for (let x = fx + 3; x <= fx + 37; x++) if (hs(x, y, 9) > 0.75) R.pset(x, y, hex('#1e4a52'));
  // en la foto: el cañón verde de pátina y el delfín
  R.poligono([[fx + 6, fy + 16], [fx + 30, fy + 13], [fx + 31, fy + 19], [fx + 6, fy + 20]], hex('#4a8a7a')); R.linea(fx + 6, fy + 16, fx + 30, fy + 13, hex('#7ac0a8'));
  const ddx = fx + 24, ddy = fy + 10; R.linea(ddx - 4, ddy + 1, ddx - 2, ddy - 2, hex('#c8b070')); R.linea(ddx - 2, ddy - 2, ddx + 2, ddy - 3, hex('#c8b070')); R.linea(ddx + 2, ddy - 3, ddx + 5, ddy, hex('#c8b070')); R.pset(ddx, ddy - 3, hex('#f8e0a0'));
  for (let x = fx + 3; x <= fx + 37; x++) if (hs(x, 1, 4) > 0.5) R.pset(x, fy + 23 + Math.round(hs(x, 2, 4) * 2), hex('#5a6470'));
  R.pset(fx + 36, fy + 4, hex('#ffffff')); R.pset(fx + 35, fy + 5, hex('#ffffff'));
  for (let i = fx; i <= fx + 41; i++) osc(i, fy + 32, 0.35);
  // la mano (manga de jersey azul) entra por abajo a la derecha, deja la foto y se va
  const ida = 1 - suelta, wx = Math.round(lerp(fx + 44, 330, 1 - ida)), wy = Math.round(lerp(fy + 18, 196, 1 - ida));
  if (ida > 0) T.brazo(R, wx + 34, wy + 40, wx, wy, '#2a3a5a', -1, { codo: [wx + 24, wy + 26] });
  // los círculos rojos alrededor de los dos delfines, el «=» y el visto en «cannons»
  const c1 = tramo(t, registros, registros + 0.5), c2 = tramo(t, registros + 0.4, registros + 0.9), roj = hex('#c8302a');
  const circ = (cx, cy, r, u) => { for (let a = 0; a < u * Math.PI * 2; a += 0.05) R.pset(Math.round(cx + Math.cos(a - 1.2) * r), Math.round(cy + Math.sin(a - 1.2) * r * 0.75), roj); };
  if (c1 > 0) circ(dx + 1, dy - 1, 9, c1);
  if (c2 > 0) circ(ddx + 1, ddy - 1, 8, c2);
  if (t > registros + 0.9) { R.rect(px1 + 4, 117, px1 + 12, 118, roj); R.rect(px1 + 4, 121, px1 + 12, 122, roj); }
  if (t > canones) T.visto(R, px1 - 2, 96, 2);
  // una polilla que ronda la llama de la vela
  const pa = t * 2.3, mxp = Math.round(232 + Math.cos(pa) * 12 + Math.sin(pa * 2.7) * 3), myp = Math.round(80 + Math.sin(pa) * 6);
  R.pset(mxp, myp, hex('#8a7a64')); R.pset(mxp + (Math.floor(t * 14) % 2 ? 1 : -1), myp - 1, hex('#c8b89a')); R.pset(mxp - (Math.floor(t * 14) % 2 ? 1 : -1), myp - 1, hex('#c8b89a'));
};

// ── 13 · la moneda de oro de Lima de 1707 bajo la lupa (barra 2025) ──
const p13 = (t) => {
  const oro = D(0.794), lima = D(0.86), anio = D(0.892), respalda = D(0.944);
  const v = ease(tramo(t, P13 + 0.15, oro + 0.3)), lx = Math.round(lerp(236, 176, v)), ly = Math.round(lerp(60, 96, v));
  T.cartagenaHoy(R, t, { encuadre: 'lab', camara: 'cerca', lupa: [lx, ly], lupaDelante: true });
  T.cartagenaHoyDelante(R, t, { encuadre: 'lab', camara: 'cerca', lupa: [lx, ly], lupaDelante: true });
  // la etiqueta nueva con la cifra 1707, que se escribe en «1707», y el visto en «backed»
  const ex = 120, ey = 70;
  R.rect(ex - 1, ey - 1, ex + 37, ey + 13, K); R.rect(ex, ey, ex + 36, ey + 12, hex('#fbf8ee')); R.rect(ex, ey, ex + 3, ey + 12, hex('#e0b440')); for (let i = ex; i <= ex + 37; i++) osc(i, ey + 14, 0.3);
  R.linea(ex + 37, ey + 6, 156, 88, hex('#8a8a84'));
  const w = tramo(t, anio - 0.1, anio + 0.7);
  if (w > 0) R.numero('1707', ex + 6, ey + 10, { n: Math.round(w * 32), rampa: [hex('#3a3a5a'), hex('#2a2a48'), hex('#1a1a30')] });
  if (t > respalda) T.visto(R, ex + 26, ey - 10, 2);
  if (t > lima && t < lima + 0.8) chispa(lx - 6, ly - 8, 3, hex('#fff4c0'));
};

// ── 14 · la base naval de Cartagena: el anuncio ──
const p14 = (t) => {
  const anda = tramo(t, A(0.0), A(0.12)), habla0 = A(0.21), found = A(0.327), galeon = A(0.43);
  const fl = t > found ? Math.min(1, 0.4 + (t - found) * 2) * (t < found + 1.6 ? 1 : 0.3) : 0;
  const flashPos = [[218, 138], [50, 134], [100, 133], [280, 121], [304, 121]];
  T.cartagenaHoy(R, t, { encuadre: 'anuncio', luz: 'dia', flashes: fl, flashPos });
  // el marinero de guardia a la izquierda, firme; aplaude en «galleon»
  actor(EL.marinoSJ, 52, 154, t, { dir: 1, brazos: t > galeon && t < galeon + 1.4 && Math.floor(t * 6) % 2 === 0, sonrisa: t > galeon });
  // el presidente llega al atril (de perfil), habla, y en «found» levanta la mano
  const sx = lerp(92, 140, ease(anda));
  actor(EL.santosSJ, sx, 152, t, { dir: 1, anda: anda > 0 && anda < 1, habla: t > habla0 && t < A(0.47) && voz(t) > 0.2, dedo: t > found - 0.05 && t < found + 0.9, sonrisa: t > galeon });
  // el oficial, en la tarima detrás, a la derecha del atril
  actor(EL.oficialArmadaSJ, 196, 150, t, { dir: -1, sonrisa: t > galeon, brazos: t > galeon + 0.2 && t < galeon + 1.2 && Math.floor(t * 6) % 2 === 1 });
  // la prensa detrás de la primera fila: el fotógrafo dispara en «found»; la reportera tiende el micrófono
  const rF = actor(EL.fotografoSJ, 226, 160, t, { dir: -1, sostiene: [222, 141] });
  R.rect(rF.mano[0] - 5, rF.mano[1] - 4, rF.mano[0] + 1, rF.mano[1] + 1, K); R.rect(rF.mano[0] - 4, rF.mano[1] - 3, rF.mano[0], rF.mano[1], hex('#3a3e48')); R.pset(rF.mano[0] - 5, rF.mano[1] - 2, hex('#9ad0f0'));
  actor(EL.reporteraSJ, 252, 160, t, { dir: -1, sostiene: [244, 142], habla: false });
  T.cartagenaHoyDelante(R, t, { encuadre: 'anuncio', luz: 'dia', flashes: fl, flashPos });
};

// ── 15 · la carta se abre en corte por primera vez; el «?» se hace un punto de luz en el galeón ──
const p15 = (t) => {
  const abre = ease(tramo(t, P15 + 0.1, A(0.70))), q0 = A(0.574), fuerte = A(0.678), leyenda = A(0.904), sitio = A(0.962);
  const g = T.carta(R, t, { encuadre: 'corte', abre });
  T.cartaDelante(R, t, { encuadre: 'corte', abre });
  const [gx, gy] = g.galeon ?? [240, 165];
  // el «?» que sube del galeón y crece; en «place» cae y se enciende
  if (t > q0 && t < sitio) { const sube = ease(tramo(t, q0, q0 + 0.8)), esc = t > fuerte ? 3 : 2, cae = ease(tramo(t, sitio - 0.5, sitio)), y = Math.round(lerp(gy - 8, 96, sube) + cae * (gy - 104) + Math.sin(t * 3) * 2);
    R.icono('?', gx - 3 * esc, y, hex('#ffd34a'), K, esc); }
  if (t > sitio) { const k = t - sitio, pul = 0.5 + 0.5 * Math.sin(t * 5);
    if (k < 0.5) R.disco(gx, gy, Math.round(12 * (1 - k * 2)) + 2, hex('#fff6c0'));
    for (let j = 0; j < 2; j++) { const rr = ((k * 18 + j * 9) % 18) + 3; for (let a = 0; a < Math.PI * 2; a += 0.12) R.pset(Math.round(gx + Math.cos(a) * rr), Math.round(gy + Math.sin(a) * rr * 0.6), hex('#ffd34a')); }
    R.disco(gx, gy, 3, K); R.disco(gx, gy, 2, hex('#ffd34a')); R.pset(gx, gy, hex('#ffffff')); if (pul > 0.5) chispa(gx, gy - 1, 3, hex('#fff6c0')); }
};

const efectos = [
  [1.55, 'ola'], [B(0.17), 'burbujas'], [B(0.278), 'chof'],
  [B(0.37), 'golpecito'], [B(0.51), 'tic'], [B(0.636), 'bip'],
  [B(0.75), 'golpecito'], [B(0.872), 'pasos'],
  [P4 + 0.05, 'tapestop'], [F(0.03), 'burbujas'],
  [P5 + 0.15, 'interruptor'], [F(0.197), 'zumbido'], [F(0.285), 'bip'],
  [F(0.413), 'bip'], [F(0.537), 'bip'],
  [F(0.691), 'pop'],
  [P8 + 0.2, 'maquina', { dur: 2.2, ritmo: 7 }], [F(0.875), 'maquina', { dur: 1.6, ritmo: 7 }],
  [D(0.03), 'bip'], [D(0.09), 'bip'],
  [D(0.205), 'interruptor'], [D(0.25), 'brillo'],
  [D(0.389), 'brillo'], [D(0.514), 'toc'],
  [D(0.6), 'papel'], [D(0.648), 'lapiz'], [D(0.721), 'sello'],
  [D(0.892), 'lapiz'], [D(0.944), 'sello'],
  [A(0.0), 'pasos'], [A(0.327), 'flash'], [A(0.43), 'publico', { dur: 1.5 }],
  [P15 + 0.15, 'papel'], [A(0.962), 'brillo'],
];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13], [P14, p14], [P15, p15]],
  { cartela: '2015', efectos, año: (t) => (t >= P13 && t < P14 ? 2025 : 2015) });
''')
