E = {}

E['aa-cierre'] = ('El cierre', '''// AA-CIERRE (frases 25–28), sin cartela. Trece planos; el hilo: lo sembrado en el gancho (el hotel de Davos, el cielo
// de su libro, la pregunta) y, en la respuesta, cada lugar con su lectura de verdad y, encima, como un reflejo con borde
// de sueño que se desvanece, LA NAVE QUE VIMOS NOSOTROS (un platillo de luz azul, solo nuestro).
// 1. «Remember the hotel manager»: la oficina del hotel ya vacía, la máquina enfundada; el camarero entra y quita el
//    polvo al corcho de los dibujos («kept writing»).  (1968)
// 2. «opened a theme park»: el parque de la cúpula y la pirámide de cristal; von Däniken, mayor, enseña la pirámide a
//    unos visitantes; en «died» se despide con la mano y se va despacio hacia la pirámide; la niña le dice adiós.
//    (2003 → 2026 en «2026»)
// 3. «his book is still selling»: la librería nevada al anochecer; un cliente sale con el libro azul y lo levanta en
//    «selling»; los del escaparate se vuelven y sonríen; pasa el coche.  (2026)
// 4. «why we see aliens»: el hotel de noche; dos huéspedes salen, él señala al cielo en «aliens» y se abre el cielo de
//    su libro (la rueda, la losa-cohete, el colibrí).  (2026)
// 5. «a prophet saw the throne of God»: el río Quebar a ras del agua; la nave-reflejo tapa la visión y se deshace; queda
//    la nube de fuego y en «throne» se abre el trono; Ezequiel alza los brazos.  (593 a. C.)
// 6. «a Maya king his journey to the underworld»: la cripta en 683; la nave-reflejo sobre la losa se borra y la losa se
//    lee de verdad (el árbol de jade, el quetzal, las fauces); un maya deja la ofrenda y otro alza la antorcha.
// 7. «the Nazca their paths ... we saw spaceships ... our dream»: la pampa al atardecer, hoy; Atom llega por la línea,
//    el camino de los nazcas; en «spaceships» aparece la nave-reflejo (el año salta a 1968) y en «dream» se deshace.
// 8. «takes the credit away ... really did it»: el taller del escultor de noche; la burbuja con la nave baja y tapa la
//    losa; el escultor se enfada; en «really did it» la burbuja revienta y él vuelve a tallar.  (683)
// 9. «a Maya sculptor carved the lid»: la losa de cerca; las manos con el cincel y el mazo golpean en «carved».
// 10. «people with cords and stakes drew the lines»: a ras de suelo, al atardecer; uno sostiene la estaca con la cuerda
//    tensa hasta la del fondo, otro barre el frente de la raya, otro lleva piedras al caballón; acaban en «drew».  (300)
// 11. «far more amazing than any astronaut»: la aldea nazca; el que trazó descansa sentado en una piedra, con sus
//    estacas y su cuerda al lado, mirando el desierto; la niña le trae agua; en «amazing» sonríe y señala los cerros.
// 12. «now let me ask you ... all this evidence»: la ventana de la oficina desde la nieve; dentro, el camarero deja el
//    libro junto a la máquina enfundada en «evidence».  (2026)
// 13. «which piece ... I'll read you in the comments»: el estudio, cámara 'mesa': la maqueta es ya un arbolito maya; en
//    la pizarra, las pruebas y un «?»; Atom llega por la mesa, mira a cámara y guiña en «comments».''', r'''
const a = (f) => en('acuerdas', f), b = (f) => en('respuesta', f), c = (f) => en('merito', f), d = (f) => en('pregunta', f);
const ease = (u) => u * u * (3 - 2 * u);
// los cortes, en la palabra (tiempos de la voz inglesa)
const P2 = a(0.3143), P3 = a(0.6972), P4 = b(0), P5 = b(0.2377), P6 = b(0.5175), P7 = b(0.7034), P8 = c(0), P9 = c(0.3445), P10 = c(0.5403), P11 = c(0.7467), P12 = c(1), P13 = d(0.4582);
// los instantes que mandan
const writing = a(0.2099), park = a(0.3524), died = a(0.4899), y2026 = a(0.6031), selling = a(0.9593);
const aliens = b(0.0869), ownTime = b(0.3947), prophet = b(0.4578), throne = b(0.4982), maya = b(0.5604), under = b(0.6385), spaceships = b(0.806), dream = b(0.9726);
const credit = c(0.1839), really = c(0.2637), carved = c(0.3956), cords = c(0.585), drew = c(0.6424), think = c(0.8031), amazing = c(0.9095), astronaut = c(0.9627);
const evidence = d(0.3245), which = d(0.4582), convinced = d(0.5973), comments = d(0.8974);
const mez = (p, q, u) => { const r = (p & 255) + ((q & 255) - (p & 255)) * u, g = ((p >>> 8) & 255) + (((q >>> 8) & 255) - ((p >>> 8) & 255)) * u, bl = ((p >>> 16) & 255) + (((q >>> 16) & 255) - ((p >>> 16) & 255)) * u; return (0xff000000 | (Math.round(bl) << 16) | (Math.round(g) << 8) | Math.round(r)) >>> 0; };
const K = hex('#14121a'), AZ = hex('#3a7aff'), AZL = hex('#9ad0ff'), AZB = hex('#e8f6ff'), AZM = hex('#2050c0');
const libre = (x, y) => x >= 0 && x < 320 && y >= 0 && y < 180 && !(x < 172 && y < 21) && !(x >= 276 && y <= 46);
const mezP = (x, y, q, u) => { if (libre(x, y)) R.pset(x, y, mez(R.pget(x, y), q, u)); };
// LA NAVE QUE VIMOS NOSOTROS, como un reflejo con borde de sueño: una bolsa de luz azul con el borde que ondula y motas,
// y dentro el platillo de luz con su cúpula, las luces en ronda y el haz; al = cuánto se ve (0–1). Respeta el año y Atom.
const naveSueno = (cx, cy, s, al, t) => {
  if (al <= 0.02) return;
  const rx = 34 * s, ry = 21 * s, f6 = Math.floor(t * 6);
  for (let y = Math.floor(cy - ry - 3); y <= cy + ry + 3; y++) for (let x = Math.floor(cx - rx - 3); x <= cx + rx + 3; x++) {
    if (!libre(x, y)) continue;
    const dx = (x - cx) / rx, dy = (y - cy) / ry, dd = Math.hypot(dx, dy), an = Math.atan2(dy, dx), bo = 1 + Math.sin(an * 7 + t * 1.6) * 0.05 + Math.sin(an * 3 - t * 1.1) * 0.06;
    if (dd > bo + 0.06) continue;
    if (dd > bo - 0.07) { if ((x + y + f6) % 3) mezP(x, y, AZL, 0.8 * al); }
    else mezP(x, y, (x * 3 + y * 5) % 9 === 0 ? AZL : AZ, (0.22 + 0.2 * dd) * al);
  }
  for (let k = 0; k < 12; k++) { const an = k * 0.52 + t * 0.3, r = 0.55 + 0.35 * Math.sin(k * 1.7 + t * 0.8); const x = Math.round(cx + Math.cos(an) * rx * r), y = Math.round(cy + Math.sin(an) * ry * r - ((t * 4 + k * 3) % 6)); mezP(x, y, AZB, 0.9 * al); }
  const sx = Math.round(cx), sy = Math.round(cy - 2 * s + Math.sin(t * 2) * 1.5);
  // el haz de debajo, que late
  for (let y = sy + Math.round(3 * s); y <= sy + Math.round(15 * s); y++) { const w = 3 * s + (y - sy) * 0.55; for (let x = Math.round(sx - w); x <= sx + w; x++) if ((x + y + f6) & 1) mezP(x, y, AZB, (0.28 + 0.12 * Math.sin(t * 5)) * al); }
  // la cúpula de cristal
  const rc = 7 * s; for (let y = Math.round(sy - rc - 2 * s); y <= sy; y++) for (let x = Math.round(sx - rc); x <= sx + rc; x++) { const q = Math.hypot((x - sx) / rc, (y - sy + 2 * s) / rc); if (q <= 1) mezP(x, y, q > 0.86 ? AZM : (x < sx - rc * 0.3 && y < sy - rc * 0.6) ? AZB : AZL, 0.85 * al); }
  // el casco: plato de metal con su luz arriba y su sombra abajo
  const ra = 22 * s, rb = 5 * s;
  for (let y = Math.round(sy - rb); y <= sy + rb; y++) for (let x = Math.round(sx - ra); x <= sx + ra; x++) { const q = ((x - sx) / ra) ** 2 + ((y - sy) / rb) ** 2; if (q > 1) continue;
    mezP(x, y, q > 0.8 ? AZM : y < sy - 1 ? hex('#dce8f8') : y < sy + 1 ? hex('#a8c0e0') : hex('#6a84b8'), 0.88 * al); }
  // las luces en ronda del borde
  for (let k = 0; k < 7; k++) { const u = (k + 0.5) / 7, x = Math.round(sx - ra * 0.86 + u * ra * 1.72), on = (Math.floor(t * 6) + k) % 3 === 0; mezP(x, sy + 1, on ? hex('#fff6b0') : AZB, al); mezP(x + 1, sy + 1, on ? hex('#ffd060') : AZL, al * 0.8); }
};
// la luz cálida de una antorcha o una lámpara (mezcla radial)
const luz = (cx, cy, r, col, k) => { for (let y = Math.max(0, Math.round(cy - r)); y <= Math.min(179, cy + r); y++) for (let x = Math.max(0, Math.round(cx - r)); x <= Math.min(319, cx + r); x++) { const q = 1 - Math.hypot(x - cx, y - cy) / r; if (q > 0 && ((x + y) & 1 || q > 0.4)) R.pset(x, y, mez(R.pget(x, y), col, q * q * k)); } };
// la antorcha que alguien sostiene: el palo baja de la mano y la llama tiembla encima
const antorcha = (mx, my, t) => { R.linea(mx, my - 2, mx + 1, my + 8, hex('#3a2414')); R.linea(mx + 1, my - 2, mx + 2, my + 8, hex('#6a4424')); R.rect(mx - 1, my - 5, mx + 3, my - 3, hex('#4a3020'));
  const f = Math.sin(t * 17) > 0 ? 1 : 0; R.disco(mx + 1, my - 8, 3, hex('#d0401a')); R.disco(mx + 1 + f, my - 9, 2, hex('#ff9a3a')); R.pset(mx + 1, my - 13 - f, hex('#ffb43a')); R.pset(mx + 1, my - 9, hex('#fff0b0')); R.pset(mx, my - 10, hex('#ffe08a')); };
// la piel de la mano canónica, morena (los mayas): repinta los dos tonos de la mano en su caja
const PIEL = hex('#f6c290') >>> 0, PIELS = hex('#d48a5a') >>> 0, MOR = hex('#9a6038'), MORS = hex('#6a3a20');
const morena = (x0, y0, x1, y1) => { for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const q = R.pget(x, y) >>> 0; if (q === PIEL) R.pset(x, y, MOR); else if (q === PIELS) R.pset(x, y, MORS); } };

// ── 1 · la oficina vacía: el camarero entra y quita el polvo al corcho ──
const p1 = (t) => {
  const o = { encuadre: 'oficina', tapada: true }; const g = T.hotel(R, t, o);
  const u = ease(tramo(t, 0.35, 2.5)), x = Math.round(lerp(-18, 112, u)), quita = t > writing - 0.3 && t < a(0.29);
  const r = R.actor(EL.camareroAA, x, 158, t, { dir: 1, anda: u > 0 && u < 1, sostiene: u >= 1 ? [x + 22 + Math.round(quita ? Math.sin(t * 14) * 6 : 0), quita ? 112 + Math.round(Math.cos(t * 14) * 3) : 136] : true, sonrisa: t > a(0.27) });
  // el plumero en la mano: el mango y el penacho de plumas
  const [mx, my] = r.mano; R.linea(mx, my, mx + 3, my - 9, hex('#6a4424')); for (let k = 0; k < 9; k++) { const an = -1.9 + k * 0.42, rr = 3 + (k % 2); R.linea(mx + 3, my - 9, Math.round(mx + 3 + Math.cos(an) * rr), Math.round(my - 11 + Math.sin(an) * rr), k % 3 ? hex('#8a7a6a') : hex('#c8b8a0')); }
  // el polvo que suelta el corcho mientras lo limpia
  if (t > writing - 0.3) for (let k = 0; k < 14; k++) { const v = ((t - writing + 0.3) * 0.5 + k / 14) % 1, px = Math.round(mx + 6 + Math.sin(k * 2.3 + t) * 10 - v * 12), py = Math.round(my - 6 + (k % 5) * 3 - v * 10); if (v < 0.9 && libre(px, py)) R.pset(px, py, mez(R.pget(px, py), hex('#f0e8d0'), 0.7 * (1 - v))); }
  T.hotelDelante(R, t, o);
};
// las palomas de la plaza: picotean y, cuando él pasa, echan a volar
const palomas = (t, va) => { [[196, 172, 0], [212, 175, 1.3], [228, 171, 2.1], [250, 174, 0.7]].forEach(([x0, y0, f]) => {
  const vu = Math.max(0, Math.min(1, (va - (x0 - 160) / 160) * 3)), x = Math.round(x0 + vu * 40), y = Math.round(y0 - vu * 60), pico = vu === 0 && Math.sin(t * 5 + f) > 0.5 ? 1 : 0;
  if (vu === 0) for (let i = -2; i <= 3; i++) R.pset(x0 + i, y0 + 2, mez(R.pget(x0 + i, y0 + 2), K, 0.3));
  R.rect(x - 2, y - 2, x + 2, y, hex('#8a8e9a')); R.rect(x - 2, y - 2, x + 1, y - 2, hex('#b8bcc8')); R.pset(x + 3, y - 3 + pico, hex('#6a6e7a')); R.pset(x + 4, y - 3 + pico, hex('#e8a040')); R.pset(x + 3, y - 4 + pico, hex('#4a7a6a'));
  if (vu > 0) { const al = Math.sin(t * 30 + f) > 0; R.linea(x - 3, y - 2, x - 5, al ? y - 5 : y + 1, hex('#a8acb8')); R.linea(x + 2, y - 2, x + 4, al ? y - 5 : y + 1, hex('#a8acb8')); } else { R.pset(x - 1, y + 1, hex('#e8a040')); R.pset(x + 1, y + 1, hex('#e8a040')); } }); };
// ── 2 · el parque de la cúpula y la pirámide: von Däniken, mayor, la enseña y se despide ──
const p2 = (t) => {
  T.hotel(R, t, { encuadre: 'parque' });
  const llega = ease(tramo(t, P2 + 0.1, park + 0.6)), va = tramo(t, died + 0.5, P3 - 0.1), dx = Math.round(lerp(150, 296, va));
  palomas(t, va);
  [[EL.turista, 48], [EL.chica, 68], [EL.nina, 88]].forEach(([dd, x0], k) => {
    const x = Math.round(lerp(x0 - 70, x0, llega)); R.actor(dd, x, 166, t, { dir: 1, anda: llega > 0 && llega < 1, sorpresa: k === 0 && t > park + 0.7 && t < died, sonrisa: t > died - 0.5 && k !== 2, dedo: k === 2 && t > died + 0.5 && t < y2026 + 0.8 }); });
  // él: señala la pirámide en «theme park», les habla y, en «died», les dice adiós y se va despacio hacia la pirámide
  R.actor(EL.daniken70AA, dx, 166, t, { dir: va > 0 ? 1 : t > park + 1.2 ? -1 : 1, dedo: (t > park - 0.2 && t < park + 1.2) || (t > died - 0.2 && t < died + 0.5), habla: t > park + 1.2 && t < died - 0.2 && Math.sin(t * 8) > 0, anda: va > 0 && va < 1, sonrisa: true });
};
// ── 3 · la librería en la nieve: un cliente sale con el libro y lo levanta ──
const p3 = (t) => {
  const o = { encuadre: 'libreria' }; T.hotel(R, t, o);
  // los dos del escaparate, que se vuelven al oír la puerta
  const vuelve = t > P3 + 1.6; R.actor(EL.senora30, 92, 166, t, { dir: vuelve ? 1 : -1, sonrisa: vuelve }); R.actor(EL.oficinista, 116, 166, t, { dir: vuelve ? 1 : -1, habla: !vuelve && Math.sin(t * 7) > 0.2, sonrisa: vuelve });
  // el cliente sale por la puerta (recortado al hueco mientras está dentro) y anda hasta el escaparate
  const s = ease(tramo(t, P3 + 0.5, a(0.86))), x = Math.round(lerp(212, 160, s)), su = Math.round(lerp(160, 166, Math.min(1, s * 3)));
  const sube = t > selling - 0.15; if (s < 0.25) R.recorte([206, 102, 232, 165]);
  const r = R.actor(EL.sudadera, x, su, t, { dir: -1, anda: s > 0 && s < 1, sostiene: sube ? [x - 3, su - 26] : [x - 1, su - 14], sonrisa: sube });
  T.c_libro(R, r.mano[0] - 2, r.mano[1] + 6, t, { escala: 0.8 });
  R.recorte(null);
  T.hotelDelante(R, t, o);
};
// ── 4 · el hotel de noche: dos huéspedes salen; él señala y se abre el cielo de su libro ──
const p4 = (t) => {
  const sueno = ease(tramo(t, aliens - 0.5, b(0.17))); const o = { encuadre: 'exterior', sueno }; T.hotel(R, t, o);
  const u1 = ease(tramo(t, P4 + 0.2, aliens - 0.1)), u2 = ease(tramo(t, P4 + 0.8, aliens + 0.5));
  R.actor(EL.chica, Math.round(lerp(176, 222, u1)), Math.round(lerp(160, 168, Math.min(1, u1 * 2.5))), t, { dir: u1 < 1 ? 1 : -1, anda: u1 > 0 && u1 < 1, sorpresa: t > aliens + 0.2 && t < aliens + 1.6, sonrisa: t > aliens + 1.6 });
  R.actor(EL.chico, Math.round(lerp(176, 198, u2)), Math.round(lerp(160, 168, Math.min(1, u2 * 2.5))), t, { dir: u2 < 1 ? 1 : -1, anda: u2 > 0 && u2 < 1, dedo: t > aliens && t < P5 - 0.6, habla: t > aliens + 1.8 && Math.sin(t * 7) > 0.3 });
  T.hotelDelante(R, t, o);
};
// ── 5 · el río Quebar: la nave-reflejo se deshace y queda la visión; en «throne», el trono; Ezequiel alza los brazos ──
const p5 = (t) => {
  const o = { encuadre: 'rio', camara: 'cerca', vision: lerp(0.35, 1, ease(tramo(t, P5 + 0.7, prophet))), trono: ease(tramo(t, throne - 0.3, P6 - 0.2)) }; const g = T.quebar(R, t, o);
  naveSueno(124, 46, 1.15, (1 - ease(tramo(t, ownTime - 0.3, prophet + 0.3))), t);
  const u = ease(tramo(t, P5 + 0.3, b(0.33))), x = Math.round(lerp(300, 246, u));
  R.actor(EL.ezequielAA, x, 172, t, { dir: -1, anda: u > 0 && u < 1, brazos: t > throne, sorpresa: t > throne - 0.2, manos: false });
  T.quebarDelante(R, t, o);
};
// ── 6 · la cripta en 683: la nave-reflejo se borra de la losa; la losa se lee de verdad; la ofrenda y la antorcha ──
const p6 = (t) => {
  const real = ease(tramo(t, maya - 0.1, under + 0.3)); const o = { encuadre: 'cripta', linterna: null, real }; T.palenque(R, t, o);
  // la luz de la antorcha en la cámara
  const sube = ease(tramo(t, maya, under)), ax = 252, r2 = R.actor(EL.escultorMayaAA, ax, 162, t, { dir: -1, sostiene: [ax + 2, Math.round(lerp(134, 124, sube))], sonrisa: real > 0.6, pal: { B: hex('#d8c49a'), b: hex('#b8a478') } });
  luz(r2.mano[0], r2.mano[1] - 9, 70, hex('#ffb060'), 0.32); antorcha(r2.mano[0], r2.mano[1], t);
  // el que trae la ofrenda: entra, la deja junto al sarcófago y se queda mirando
  const u = ease(tramo(t, P6 + 0.15, maya + 0.4)), x = Math.round(lerp(-16, 60, u)), deja = t > maya + 0.7;
  const r1 = R.actor(EL.escultorMayaAA, x, 162, t, { dir: 1, anda: u > 0 && u < 1, sostiene: deja ? null : [x + 16, 148], sonrisa: deja });
  const vx = deja ? 86 : r1.mano[0] + 1, vy = deja ? 162 : r1.mano[1] + 5;
  R.disco(vx, vy - 4, 4, K); R.disco(vx, vy - 4, 3, hex('#b0603a')); R.rect(vx - 2, vy - 9, vx + 2, vy - 8, hex('#8a4a2a')); R.pset(vx - 1, vy - 5, hex('#e8a070')); R.rect(vx - 3, vy - 3, vx + 3, vy - 3, hex('#e8d8b0'));
  if (deja) for (let i = -4; i <= 4; i++) mezP(vx + i, vy + 1, K, 0.35);
  naveSueno(160, 106, 1.45, 1 - ease(tramo(t, P6 + 0.2, maya + 0.6)), t);
  T.palenqueDelante(R, t, o);
};
// ── 7 · la pampa al atardecer: Atom sigue la línea, el camino de los nazcas; en «spaceships», nuestra nave; en «dream»,
// se deshace y él sonríe ──
const p7 = (t) => {
  const o = { encuadre: 'suelo', escoba: false }; const g = T.nazca(R, t, o);
  naveSueno(186, 60, 1.2, ease(tramo(t, spaceships - 0.1, spaceships + 0.6)) * (1 - ease(tramo(t, dream - 0.4, P8 - 0.3))), t);
  const u = ease(tramo(t, P7 + 0.1, b(0.76))), x = Math.round(lerp(36, 150, u));
  T.AT.atom(R, x, 158, t, { dir: u < 1 ? 1 : t > spaceships && t < dream - 0.4 ? 1 : -1, pose: u > 0 && u < 1 ? 'camina' : t > spaceships + 0.1 && t < dream - 0.6 ? 'senala' : t > dream - 0.4 ? 'piensa' : 'quieto',
    cara: t > spaceships && t < dream - 0.5 ? 'sorpresa' : t > dream - 0.3 ? 'sonrisa' : 'normal' });
  T.nazcaDelante(R, t, o);
};
// ── 8 · el taller del escultor: la burbuja con la nave tapa su losa; en «really did it» revienta ──
const p8 = (t) => {
  const o = { encuadre: 'taller', tallado: lerp(0.62, 0.78, tramo(t, P8, P9)) }; T.palenque(R, t, o);
  const baja = ease(tramo(t, P8 + 0.4, credit - 0.6)), revienta = tramo(t, really, really + 0.35), enf = t > credit - 0.2 && t < really;
  // el pintor de los pigmentos: muele en el banco y, cuando revienta la burbuja, lleva el almagre a la losa
  const pv = ease(tramo(t, really + 0.3, P9 - 0.6)), px = Math.round(lerp(28, 98, pv));
  const rp = R.actor(EL.escultorMayaAA, px, 160, t, { dir: 1, anda: pv > 0 && pv < 1, sostiene: pv > 0 ? [px + 17, 142] : [46, 140 + Math.round(Math.sin(t * 5) * 2)], pal: { B: hex('#d8c49a'), b: hex('#b8a478') }, sorpresa: enf, sonrisa: pv > 0, habla: !enf && pv === 0 && Math.sin(t * 4) > 0.6 });
  if (pv > 0) { const [qx, qy] = rp.mano; R.disco(qx + 1, qy + 3, 3, K); R.disco(qx + 1, qy + 3, 2, hex('#c8402a')); R.linea(qx + 1, qy - 4, qx + 3, qy + 2, hex('#6a4424')); if (pv >= 1 && Math.sin(t * 6) > 0) R.pset(qx + 4, qy + 3, hex('#e8603a')); }
  // el escultor: talla (el mazo sube y baja), se para cuando la burbuja le quita la losa, y vuelve a tallar
  const golpe = !enf && t > P8 + 0.2 ? Math.abs(Math.sin(t * 5.2)) : 0, ex = 208;
  const r = R.actor(EL.escultorMayaAA, ex, 160, t, { dir: -1, sostiene: [ex - 4, 126 - Math.round(golpe * 6)], enfado: enf, sonrisa: t > really + 0.4 });
  const [hx, hy] = r.mano; R.linea(hx, hy, hx - 7, hy - 2, hex('#6a4424')); R.rect(hx - 11, hy - 5, hx - 7, hy, hex('#8a5a2a')); R.rect(hx - 11, hy - 5, hx - 7, hy - 5, hex('#b8844a'));
  if (golpe > 0.95) for (let k = 0; k < 4; k++) R.pset(hx - 13 - k, hy + 2 - (k % 2) * 2, hex('#f0ecd8'));
  if (revienta < 1) naveSueno(160, Math.round(lerp(60, 122, baja)), 1.2 + revienta * 0.6, Math.min(1, baja * 2) * (1 - revienta), t);
  if (revienta > 0 && revienta < 1) for (let k = 0; k < 16; k++) { const an = k / 16 * 6.28, rr = 20 + revienta * 40; const x = Math.round(160 + Math.cos(an) * rr), y = Math.round(122 + Math.sin(an) * rr * 0.6); mezP(x, y, AZB, 1 - revienta); mezP(x + 1, y, AZL, 1 - revienta); }
  T.palenqueDelante(R, t, o);
};
// ── 9 · la losa de cerca: el cincel y el mazo en las manos del escultor (brazos desnudos, morenos); golpe en «carved» ──
const p9 = (t) => {
  const golpes = [carved, carved + 0.75, carved + 1.5, carved + 2.25];
  const o = { encuadre: 'taller', camara: 'cerca', tallado: lerp(0.86, 0.95, ease(tramo(t, P9 + 0.2, P10 - 0.3))), cincel: false }; T.palenque(R, t, o);
  // el cincel de pedernal, con el filo en la cenefa de glifos del borde (abajo a la derecha)
  const fx = 216, fy = 150, PIELB = '#8a5634';
  R.poligono([[fx + 1, fy + 3], [fx + 24, fy - 6], [fx + 25, fy - 2], [fx + 2, fy + 6]], hex('#24211c'));
  R.poligono([[fx, fy], [fx + 23, fy - 9], [fx + 24, fy - 5], [fx + 1, fy + 3]], hex('#a8a492')); R.linea(fx, fy, fx + 23, fy - 9, hex('#f0ecd8')); R.linea(fx + 1, fy + 3, fx + 24, fy - 5, hex('#55524a'));
  // el mazo: sube y cae sobre la cabeza del cincel en cada golpe
  let al = 1; for (const gt of golpes) { const d = t - gt; if (d > -0.45 && d < 0) al = Math.min(al, -d / 0.45); else if (d >= 0 && d < 0.3) al = Math.min(al, d / 0.3 * 0.7); }
  const hx = fx + 27, hy = fy - 13 - Math.round(al * 16), my2 = fy - 16 - Math.round(al * 10), mx2 = 284;
  T.brazo(R, 336, my2 + 34, mx2, my2, PIELB, -1, { codo: [310, my2 + 22], puno: PIELB }); morena(mx2 - 14, my2 - 6, mx2 + 1, my2 + 6);
  R.linea(mx2 - 10, my2 + 1, hx + 8, hy + 3, hex('#3a2414')); R.linea(mx2 - 10, my2, hx + 8, hy + 2, hex('#8a5a2a')); R.linea(mx2 - 10, my2 - 1, hx + 8, hy + 1, hex('#b8844a'));
  R.rect(hx - 1, hy - 5, hx + 9, hy + 6, hex('#3a2414')); R.rect(hx, hy - 4, hx + 8, hy + 5, hex('#8a5a2a')); R.rect(hx, hy - 4, hx + 8, hy - 4, hex('#b8844a')); R.rect(hx + 7, hy - 3, hx + 8, hy + 5, hex('#5a3418'));
  for (let y = hy - 2; y < hy + 4; y += 2) R.linea(hx + 1, y, hx + 5, y, hex('#6a4424'));
  // la mano que sujeta el cincel, por debajo del mazo
  T.brazo(R, 300, 200, fx + 21, fy - 2, PIELB, -1, { codo: [280, 176], puno: PIELB }); morena(fx + 6, fy - 8, fx + 22, fy + 6);
  R.rect(fx + 8, fy + 2, fx + 12, fy + 2, hex('#3ab07a'));
  const ultimo = golpes.filter((gt) => t >= gt).pop(); const tras = ultimo != null ? t - ultimo : 9;
  if (tras < 0.35) for (let k = 0; k < 9; k++) { const an = -2.9 + k * 0.3, rr = 3 + tras * 34; R.pset(Math.round(fx - 2 + Math.cos(an) * rr), Math.round(fy + Math.sin(an) * rr * 0.7), k % 2 ? hex('#f0ecd8') : hex('#c4c0ac')); }
  if (tras < 0.12) for (const [dx, dy] of [[-3, 0], [3, 0], [0, -3], [0, 3], [-2, -2], [2, -2]]) R.pset(hx - 1 + dx, hy + 2 + dy, hex('#fff0c0'));
  T.palenqueDelante(R, t, { ...o, polvo: tras < 1.2 ? [fx - 2, fy] : null });
};
// ── 10 · a ras de suelo: la gente nazca, con la cuerda tensa entre dos estacas, barre la raya hasta acabarla ──
const p10 = (t) => {
  const o = { encuadre: 'suelo', camara: 'cerca', raya: lerp(0.55, 1, ease(tramo(t, P10 + 0.1, drew + 0.4))) }; const g = T.nazca(R, t, o);
  const [rx, ry] = g.raya, acaba = t > drew + 0.4;
  // la estaca del fondo y la cuerda tensa hasta la mano del que mide
  R.linea(198, 82, 198, 88, hex('#5a3a1a')); R.pset(198, 81, hex('#c8a46a')); R.pset(199, 89, hex('#3a2418'));
  // el que lleva las piedras al caballón, que va y vuelve (el más lejano: se pinta primero)
  const w = (Math.sin((t - P10) * 1.6) + 1) / 2, cx = Math.round(lerp(206, 252, w)), va = Math.cos((t - P10) * 1.6) > 0;
  const r3 = R.actor(EL.nazcaAA, cx, 150, t, { dir: va ? 1 : -1, anda: true, sostiene: va ? true : null, pal: { J: hex('#2a6ab0'), j: hex('#4a8ad0'), u: hex('#2a6ab0') } });
  if (va) { R.disco(r3.mano[0] + 1, r3.mano[1] + 2, 3, hex('#5a3428')); R.pset(r3.mano[0], r3.mano[1], hex('#8a5a40')); }
  // el que barre en el frente de la raya, con la escoba de ramas
  const sx = Math.round(Math.max(150, rx + 6)), ss = Math.round(Math.min(160, Math.max(136, ry + 8))), bar = acaba ? 0 : Math.sin(t * 7) * 3;
  const r2 = R.actor(EL.nazca2AA, sx, ss, t, { dir: -1, sostiene: [sx - 2, ss - 12], sonrisa: acaba, anda: !acaba && Math.sin(t * 3) > 0.6 });
  const bx = Math.round(sx - 12 + bar), by = ss + 1; R.linea(r2.mano[0], r2.mano[1], bx, by - 2, hex('#6a4424')); for (let i = -3; i <= 3; i++) R.linea(bx, by - 2, bx + i, by + 1, i % 2 ? hex('#c8a46a') : hex('#a8844a'));
  if (!acaba) for (let k = 0; k < 6; k++) { const v = ((t * 1.4 + k / 6) % 1); mezP(Math.round(bx - 3 - v * 8 + Math.sin(k) * 2), Math.round(by - v * 5), hex('#f0d8b0'), 0.7 * (1 - v)); }
  // el que mide: sostiene la estaca de delante, con la cuerda tensa hasta la del fondo
  const r1 = R.actor(EL.nazcaAA, 212, 177, t, { dir: -1, sostiene: [206, 160], habla: !acaba && Math.sin(t * 5) > 0.5, sonrisa: acaba });
  R.linea(r1.mano[0], r1.mano[1] - 7, r1.mano[0], r1.mano[1] + 8, hex('#5a3a1a')); R.pset(r1.mano[0], r1.mano[1] - 8, hex('#c8a46a'));
  R.linea(r1.mano[0], r1.mano[1] - 5, 198, 84, hex('#e8d8b0'));
  T.nazcaDelante(R, t, o);
};
// ── 11 · la aldea: el que trazó descansa sentado en una piedra, con sus estacas y la cuerda al lado, y mira el desierto;
// la niña le trae agua en un mate; en «amazing» él sonríe y le señala los cerros donde está su línea ──
const p11 = (t) => {
  const o = { encuadre: 'aldea' }; T.nazca(R, t, o);
  // las estacas clavadas y la cuerda enrollada junto a la piedra
  for (const dx of [0, 4, 8]) { R.linea(222 + dx, 162, 224 + dx, 151, hex('#5a3a1a')); R.pset(224 + dx, 150, hex('#c8a46a')); R.pset(222 + dx, 163, hex('#3a2418')); }
  R.disco(240, 160, 4, hex('#c8a46a')); R.disco(240, 160, 3, hex('#8a6a3a')); R.disco(240, 160, 2, hex('#c8a46a')); R.pset(240, 160, hex('#5a3a1a'));
  // la niña llega con el mate, se lo da en «think» y se queda a su lado
  const u = ease(tramo(t, P11 + 0.2, think)), x2 = Math.round(lerp(96, 176, u)), da = t > think + 0.2;
  const r2 = R.actor(EL.nazca2AA, x2, 163, t, { dir: 1, anda: u > 0 && u < 1, sostiene: da ? null : true, sonrisa: true, habla: u >= 1 && !da && Math.sin(t * 7) > 0.2 });
  // él: sentado detrás de su piedra (asoman cabeza y hombros), mirando a la izquierda, al desierto y los cerros
  const senala = t > amazing - 0.1 && t < astronaut + 0.4;
  const r1 = R.actor(EL.nazcaAA, 196, 168, t, { dir: -1, sostiene: da && !senala ? [194, 152] : null, dedo: senala, sonrisa: t > amazing - 0.2, sorpresa: u >= 1 && !da });
  const [mx, my] = da && !senala ? r1.mano : r2.mano; if (!senala || !da) { R.disco(mx, my + 2, 3, K); R.disco(mx, my + 2, 2, hex('#c88a3a')); R.pset(mx - 1, my + 1, hex('#f0c070')); R.rect(mx - 2, my - 1, mx + 2, my - 1, hex('#7a4a20')); }
  // la piedra, por delante de sus piernas, con su sombra
  R.poligono([[186, 170], [189, 160], [196, 157], [206, 158], [212, 163], [214, 170]], hex('#5a3428')); R.poligono([[190, 162], [196, 159], [205, 160], [202, 163], [192, 164]], hex('#8a5a40')); R.pset(198, 165, hex('#3a2418'));
  for (let i = -14; i <= 16; i++) mezP(200 + i, 171, K, 0.3);
  T.nazcaDelante(R, t, o);
};
// ── 12 · la ventana de la oficina desde la nieve: el camarero deja el libro junto a la máquina enfundada ──
const p12 = (t) => {
  const o = { encuadre: 'exterior', camara: 'cerca', tapada: true }; const g = T.hotel(R, t, o);
  const u = ease(tramo(t, P12 + 0.2, evidence - 0.5)), x = Math.round(lerp(190, 152, u)), deja = t > evidence, vuelve = tramo(t, evidence + 0.6, P13 - 0.1);
  R.recorte(g.ventana);
  const r = R.actor(EL.camareroAA, Math.round(x + vuelve * 30), 138, t, { dir: vuelve > 0 ? 1 : -1, anda: (u > 0 && u < 1) || (vuelve > 0 && vuelve < 1), sostiene: deja ? null : [x - 2, 118], sonrisa: deja });
  if (!deja) T.c_libro(R, r.mano[0] - 1, r.mano[1] + 7, t, { escala: 0.8 });
  R.recorte(null);
  T.hotelDelante(R, t, o);
  if (deja) T.c_libro(R, 150, 129, t, { escala: 0.9 });
};
// ── 13 · el estudio, cámara 'mesa': la maqueta-arbolito; Atom llega, mira a cámara y guiña en «comments» ──
const p13 = (t) => {
  const TIZA = hex('#e8f0e0'), pz = (R2, t2, r) => {
    // en la pizarra, las pruebas en tiza: la rueda, la losa-cohete, el colibrí, la esfera, el dirigible; y el «?»
    const V = hex('#2c4a3a');
    // la rueda dentro de la rueda, con sus radios y sus ojos
    R2.disco(13, 37, 9, TIZA); R2.disco(13, 37, 8, V); R2.disco(13, 37, 5, TIZA); R2.disco(13, 37, 4, V); for (let k = 0; k < 8; k++) { const an = k * 0.785; R2.linea(Math.round(13 + Math.cos(an) * 4), Math.round(37 + Math.sin(an) * 4), Math.round(13 + Math.cos(an) * 8), Math.round(37 + Math.sin(an) * 8), TIZA); } R2.disco(13, 37, 1, TIZA);
    // la losa-cohete: el marco con la figura recostada y las llamas abajo
    R2.linea(30, 28, 44, 28, TIZA); R2.linea(30, 28, 30, 44, TIZA); R2.linea(44, 28, 44, 44, TIZA); R2.linea(30, 44, 44, 44, TIZA); R2.linea(33, 40, 41, 32, TIZA); R2.disco(36, 37, 2, TIZA); R2.linea(37, 30, 37, 42, TIZA);
    for (const x of [33, 37, 41]) { R2.linea(x, 45, x - 1, 48, TIZA); R2.pset(x + 1, 47, TIZA); }
    // el colibrí de Nazca: el cuerpo, las alas abiertas, la cola y el pico largo
    R2.disco(60, 38, 3, TIZA); R2.disco(60, 38, 2, V); R2.linea(60, 35, 60, 27, TIZA); R2.linea(57, 37, 49, 32, TIZA); R2.linea(57, 39, 50, 36, TIZA); R2.linea(63, 37, 71, 32, TIZA); R2.linea(63, 39, 70, 36, TIZA); R2.linea(59, 41, 57, 46, TIZA); R2.linea(61, 41, 63, 46, TIZA);
    const q = tramo(t2, which + 0.1, which + 0.7); if (q > 0) R2.icono('?', 80, Math.round(28 + (1 - q) * 3), TIZA, hex('#2c4a3a'), 2);
  };
  T.estudio(R, t, { camara: 'mesa', pizarra: pz });
  T.c_maqueta(R, 190, 16, t, { escala: 2, largo: 14, sombra: 120, forma: 'arbol' });
  const w = ease(tramo(t, P13 + 0.1, which + 0.9)), ax = Math.round(lerp(214, 124, w));
  const habla = t > P13 && t < d(0.99) && Math.sin(t * 9) > 0 ? 0.6 : 0;
  T.AT.atom(R, ax, 150, t, { s: 2, dir: w < 1 ? -1 : 1, pose: w > 0 && w < 1 ? 'camina' : t > convinced - 0.3 && t < convinced + 1 ? 'senala' : t > comments - 0.2 ? 'saluda' : 'quieto',
    cara: t > comments ? 'guino' : t > convinced + 1 ? 'sonrisa' : 'normal', habla });
  T.estudioDelante(R, t, { camara: 'mesa' });
};
const año = (t) => t < P2 ? 1968 : t < y2026 ? 2003 : t < P5 ? 2026 : t < P6 ? -593 : t < P7 ? 683 : t < spaceships ? 2026 : t < P8 ? 1968 : t < P10 ? 683 : t < P12 ? 300 : 2026;
const efectos = [
  [0.4, 'pasos'], [writing - 0.2, 'papel'],
  [P2 + 0.2, 'pajaros'], [died + 0.5, 'pasos'],
  [P3 + 0.45, 'puerta'], [selling - 0.1, 'brillo'],
  [P4 + 0.15, 'puerta'], [aliens, 'brillo'],
  [P5 + 0.3, 'viento'], [ownTime, 'whoosh'], [throne, 'brillo'],
  [P6 + 0.3, 'pasos'], [maya + 0.75, 'toc'], [under, 'brillo'],
  [P7 + 0.2, 'pasos'], [spaceships, 'brillo'], [dream - 0.2, 'whoosh'],
  [P8 + 0.3, 'golpecito'], [P8 + 0.7, 'whoosh'], [really, 'pop'], [really + 0.6, 'golpecito'], [really + 0.5, 'pasos'],
  [carved, 'golpecito'], [carved + 0.75, 'golpecito'], [carved + 1.5, 'golpecito'],
  [P10 + 0.2, 'viento'], [cords, 'golpecito'], [drew + 0.4, 'brillo'],
  [P11 + 0.3, 'pasos'], [think + 0.2, 'burbujas'],
  [P12 + 0.2, 'pasos'], [evidence, 'papel'],
  [P13 + 0.15, 'pasos'], [which + 0.15, 'lapiz'], [comments, 'pop'],
];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13]], { efectos, año });
''')
