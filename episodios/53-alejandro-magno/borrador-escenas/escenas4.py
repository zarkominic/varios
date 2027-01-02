import json, os, re

# ⟨t⟩ = segundo de la escena (de la voz inglesa real) → en('marca', fracción) de la frase que lo contiene
_RAIZ = os.path.dirname(os.path.abspath(__file__))
_MARCAS = json.load(open(os.path.join(_RAIZ, '..', '..', '..', 'atomo', 'plato', 'escenas', 'marcas-ep53.json')))


def _conv(id_, cuerpo):
    m = _MARCAS[id_]['marcas']
    frases = sorted([(m[k], m[k + '_fin'], k) for k in m if not k.endswith('_fin')])

    def rep(mo):
        x = float(mo.group(1))
        a, b, k = frases[0]
        for f in frases:
            if f[0] <= x + 1e-6:
                a, b, k = f
        return f"en('{k}', {(x - a) / (b - a):.4f})"
    return re.sub(r'⟨([0-9.]+)⟩', rep, cuerpo)


# ── piezas comunes de los fondos locales (las dos escenas las llevan) ─────────────────────────────────────────────────
HELP = r'''
const K = hex('#1a1424');
const hs = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const dit = (x, y) => (BAY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const lim = (v) => Math.max(0, Math.min(1, v));
const suave = (u) => u * u * (3 - 2 * u);
const mez = (a, b, u) => { const f = (s) => ((a >>> s) & 255) + ((((b >>> s) & 255) - ((a >>> s) & 255)) * u); return (0xff000000 | (Math.round(f(16)) << 16) | (Math.round(f(8)) << 8) | Math.round(f(0))) >>> 0; };
const tono = (cs, v, x, y) => { v = Math.max(0, Math.min(cs.length - 1, v)); const i = Math.floor(v); return cs[Math.min(cs.length - 1, i + (v - i > dit(x, y) ? 1 : 0))]; };
const HX = (s) => s.split(' ').map(hex);
const capaBuf = (f) => { let b = null; return () => { if (!b) { b = R.nuevo(); const prev = R.usar(b); f(); R.usar(prev); } return b; }; };
const tintar = (x0, y0, x1, y1, c, a, cond) => { for (let y = Math.max(0, y0 | 0); y <= Math.min(179, y1 | 0); y++) for (let x = Math.max(0, x0 | 0); x <= Math.min(319, x1 | 0); x++) if (!cond || cond(x, y)) R.pset(x, y, mez(R.pget(x, y), c, typeof a === 'function' ? a(x, y) : a)); };
// la sombra de contacto (pegada al suelo, en y)
const sombra = (x, y, w, a = 0.35) => { x = Math.round(x); y = Math.round(y); for (let i = -w; i <= w; i++) { if (Math.abs(i) === w && ((x + i + y) & 1)) continue; R.pset(x + i, y, mez(R.pget(x + i, y), K, a)); if (Math.abs(i) < w - 2) R.pset(x + i, y + 1, mez(R.pget(x + i, y + 1), K, a * 0.45)); } };
// un personaje del reparto con su sombra pegada a los pies
const act = (d, x, s, t, o = {}) => { sombra(Math.round(x) + 7, s + 1, 6); return R.actor(d, Math.round(x), s, t, o); };
// cielo tramado de y0 a y1 (en el búfer del fondo)
const cieloG = (y0, y1, cs, k = 0) => { for (let y = y0; y <= y1; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tono(cs, (y - y0) / Math.max(1, y1 - y0) * (cs.length - 1) + (hs(x >> 3, y >> 1, k) - 0.5) * 0.4, x, y)); };
// nube de tres tonos (panza en sombra, cresta de luz); se deshace al entrar en la zona de Atom
const nube = (cx, cy, w, cs) => {
  cx = Math.round(cx); cy = Math.round(cy); const a = Math.max(3, Math.round(w * 0.42));
  for (let j = -a; j <= 2; j++) for (let i = -w; i <= w; i++) {
    const x = cx + i, y = cy + j; if (x < 0 || x > 319 || y < 0 || y > 179) continue;
    const u = i / w, bump = 0.5 + 0.5 * Math.cos(u * 1.5708) * (0.78 + 0.22 * Math.sin(i * 0.45 + w * 1.3));
    if (-j > a * bump || Math.abs(u) > 1 - (j > 0 ? j * 0.12 : 0)) continue;
    if (x > 258 && y < 50 && dit(x, y) < (x - 258) / 12) continue;
    let v = j > 0 ? 0 : -j > a * bump - 2 ? 2 : 1; if (v === 1 && i > w * 0.25 && j > -a * 0.45 && dit(x, y) < 0.45) v = 0;
    R.pset(x, y, cs[v]);
  }
};
const nubes = (t, lista, cs) => { for (const [x0, y, w, v] of lista) nube(((x0 + t * v) % 420 + 420) % 420 - 50, y, w, cs); };
// el sol con su halo tramado
const sol = (x, y, r, c1, c2, halo) => { for (let j = -r * 3; j <= r * 3; j++) for (let i = -r * 3; i <= r * 3; i++) { const d = Math.hypot(i, j); if (d > r && d < r * 3 && dit(x + i, y + j) < 0.4 * (1 - (d - r) / (2 * r))) R.pset(x + i, y + j, halo); } R.disco(x, y, r, c1); R.disco(x - 1, y - 1, Math.max(1, r - 2), c2); };
// gaviotas o pájaros que aletean (fuera de la zona de Atom y de la barra del año)
const ave = (x, y, t, k, c) => { x = Math.round(x); y = Math.round(y); const up = Math.sin(t * 9 + k * 1.9) > 0; R.pset(x, y, c); for (const s of [-1, 1]) { R.pset(x + s, up ? y - 1 : y, c); R.pset(x + 2 * s, up ? y - 2 : y + 1, c); } };
const aves = (t, n, y0, y1, c, vel = 9, k0 = 0) => { for (let k = 0; k < n; k++) { const v = vel * (0.7 + 0.6 * hs(k, 1, k0)), x = ((k * 97 + hs(k, 3, k0) * 300 + t * v) % 380) - 30, y = y0 + hs(k, 2, k0) * (y1 - y0) + Math.sin(t * 1.3 + k) * 2; if ((x > 262 && y < 50) || (x > 14 && x < 176 && y < 24)) continue; ave(x, y, t, k, c); } };
// rizos y destellos del agua (dentro(x, y) acota la zona)
const rizos = (t, y0, y1, x0, x1, n, cL, cB, k0 = 0, dentro) => { for (let k = 0; k < n; k++) { const p = Math.pow(hs(k, 3, k0), 1.2), y = Math.round(y0 + p * (y1 - y0)), len = 2 + Math.round(p * 6), x = Math.round(x0 + ((hs(k, 4, k0) * (x1 - x0) + t * (2 + p * 5)) % (x1 - x0 + 20)) - 10), on = Math.sin(t * 2.4 + k * 2.1); if (on < -0.2) continue; for (let i = 0; i < len; i++) { const xx = x + i; if (xx < x0 || xx > x1 || (dentro && !dentro(xx, y))) continue; R.pset(xx, y, on > 0.75 && i === 1 ? cB : cL); } } };
// un barco de remos de lado (y: línea de flotación; d: hacia dónde va; o.s escala; o.vela [claro, raya] o false)
const nave = (x, y, d, t, o = {}) => {
  const s = o.s ?? 1, X = (i) => Math.round(x + i * d * s), Y = (j) => Math.round(y + j * s), M = HX('#3a2414 #5a3a22 #7a5430 #a07848');
  if (o.reflejo !== false) for (let i = -15; i <= 15; i += 2) R.pset(X(i) + (Math.floor(t * 3) & 1), Y(2), mez(R.pget(X(i), Y(2)), K, 0.25));
  R.poligono([[X(-16), Y(-4)], [X(15), Y(-4)], [X(19), Y(-8)], [X(19), Y(-5)], [X(14), Y(1)], [X(-13), Y(1)], [X(-17), Y(-3)], [X(-19), Y(-7)]], M[1]);
  R.linea(X(-16), Y(-4), X(15), Y(-4), M[3]); R.linea(X(-14), Y(-2), X(13), Y(-2), o.franja ?? M[2]); R.linea(X(-13), Y(1), X(13), Y(1), M[0]);
  R.pset(X(14), Y(-3), hex('#f0e6d0')); R.pset(X(15), Y(-3), K);
  if (o.ariete) { R.linea(X(14), Y(0), X(21), Y(0), hex('#b8823a')); R.linea(X(14), Y(-1), X(20), Y(-1), hex('#e0b440')); }
  if (o.remos !== false) for (let i = -11; i <= 10; i += 3) { const p = Math.sin(t * 5 + i * 0.4) * 1.5; R.linea(X(i), Y(-1), X(i - 2 + p), Y(3), M[3]); }
  if (o.vela !== false) { const vc = o.vela ?? [hex('#f0e6d0'), hex('#7a2a6a')]; R.linea(X(0), Y(-4), X(0), Y(-19), M[0]); R.linea(X(-7), Y(-18), X(7), Y(-18), M[0]);
    for (let j = 0; j < 11 * s; j++) for (let i = -7 * s; i <= 7 * s; i++) { const bul = Math.round(Math.sin(j / (11 * s) * Math.PI) * 1.4 * s); R.pset(Math.round(x + i * d + bul * d), Math.round(y - 17 * s + j), (Math.floor((i + 7 * s) / (2 * s)) & 1) ? vc[1] : vc[0]); } }
};
// gente pequeña de fondo (unos 8 px)
const persona = (x, y, t, k, o = {}) => { x = Math.round(x); y = Math.round(y); const ropa = o.c ?? HX('#e8dcc4 #c8503a #4a6a9a #b8823a #6a8a4a')[k % 5], piel = o.piel ?? hex('#c8875a'), pelo = o.pelo ?? hex('#2a1a10'), p = o.anda ? Math.floor(t * 6 + k) % 2 : 0;
  R.pset(x - 1, y, K); R.pset(x + 1, y, K); R.pset(p ? x - 1 : x + 1, y - 1, K);
  R.rect(x - 1, y - 5, x + 1, y - 2, ropa); R.pset(x + 1, y - 5, mez(ropa, K, 0.3)); R.pset(x - 1, y - 2, mez(ropa, K, 0.2));
  R.pset(x, y - 6, piel); R.pset(x - 1, y - 6, piel); R.pset(x, y - 7, pelo); R.pset(x - 1, y - 7, pelo); if (o.casco) { R.pset(x, y - 7, hex('#e0b440')); R.pset(x - 1, y - 7, hex('#b8823a')); R.pset(x, y - 8, hex('#c83a2a')); }
  if (o.brazos) { const a = Math.sin(t * 8 + k) > 0 ? 1 : 0; R.pset(x - 2, y - 5 - a, piel); R.pset(x + 2, y - 6 + a, piel); }
  if (o.lleva) R.rect(x - 1, y - 9, x + 1, y - 8, o.lleva);
  if (o.palma) { const sw = Math.round(Math.sin(t * 7 + k) * 1.5); R.linea(x + 2, y - 4, x + 3 + sw, y - 11, hex('#4a8a3a')); R.pset(x + 2 + sw, y - 11, hex('#8ab84a')); R.pset(x + 4 + sw, y - 10, hex('#8ab84a')); R.pset(x + 2 + sw, y - 9, hex('#8ab84a')); }
};
// palmera datilera (x, base: el pie; alto)
const palmera = (x, base, alto, t, k = 0, o = {}) => { const cu = o.curva ?? 0.12, tr = HX('#4a321c #6e5030 #9a7848'), fo = HX('#2a4a22 #3e6e32 #5a9040 #86b450');
  let px = x, py = base; for (let j = 0; j < alto; j++) { const xx = Math.round(x + cu * j * j / alto + Math.sin(t * 0.8 + k) * j / alto * 1.2), yy = base - j; R.pset(xx - 1, yy, tr[0]); R.pset(xx, yy, tr[j % 3 === 0 ? 0 : 1]); R.pset(xx + 1, yy, tr[2]); px = xx; py = yy; }
  for (let f = 0; f < 9; f++) { const a = -Math.PI / 2 + (f - 4) * 0.4 + Math.sin(t * 1.6 + f + k) * 0.06, L = alto * 0.4 + (f % 2) * 3; for (let d = 1; d <= L; d++) { const u = d / L, xx = Math.round(px + Math.cos(a) * d * 1.25), yy = Math.round(py + Math.sin(a) * d * 0.55 + u * u * L * 0.6); R.pset(xx, yy, fo[u < 0.25 ? 3 : u > 0.8 ? 0 : (d & 1) ? 1 : 2]); if (u > 0.2 && (d & 1)) R.pset(xx, yy + 1, fo[0]); } }
  R.disco(px - 1, py + 2, 1.6, hex('#a8602a')); R.disco(px + 2, py + 2, 1.6, hex('#8a4a22')); if (o.sombra !== false) sombra(x + 4, base + 1, 5, 0.22);
};
// sillares de piedra con juntas, cara de luz y manchas (cs: de oscuro a claro)
const sillares = (x0, y0, x1, y1, cs, o = {}) => { const fh = o.fila ?? 5, fw = o.ancho ?? 12, k0 = o.k ?? 0;
  for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) { const fila = Math.floor((y - y0) / fh), jy = (y - y0) % fh === fh - 1; for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const q = x - x0 + fila * Math.round(fw / 2) + 100 * fw, b = Math.floor(q / fw); let v = (cs.length - 1) * 0.6 + (hs(b, fila, 11 + k0) - 0.5) * 1.1 + (o.luz ? o.luz(x, y) : 0); if ((y - y0) % fh === 0) v += 0.7; if (q % fw === fw - 1) v -= 0.6; if (q % fw === 0 || jy) v = 0.4; if (hs(x, y, 12 + k0) < 0.04) v -= 0.8; R.pset(x, y, tono(cs, v, x, y)); } } };
// almenas sobre una recta (x0..x1, el pie en y)
const almenas = (x0, x1, y, alto, c, cL) => { for (let x = x0; x <= x1; x++) if (Math.floor((x - x0) / 3) % 2 === 0) for (let j = 1; j <= alto; j++) R.pset(x, y - j, j === alto ? cL : c); };
// la ISLA DE TIRO de lejos (cx: centro, base: la orilla; s: escala): rocas con espuma, la muralla con sus torres y almenas,
// la ciudad apiñada detrás (azoteas con ventanas) y el templo de Melqart con sus dos columnas de oro y verde
const islaTiro = (cx, base, s = 1) => {
  const w = Math.round(42 * s), x0 = cx - w, x1 = cx + w, mT = Math.round(base - 15 * s), mB = Math.round(base - 3 * s);
  for (let k = 0; k < 26; k++) { const x = x0 + 4 + Math.round(hs(k, 1, 31) * (2 * w - 14)), ww = Math.round((5 + hs(k, 2, 31) * 6) * s), top = Math.round(mT - (4 + hs(k, 3, 31) * 9) * s);
    R.rect(x, top, x + ww, mT, hex(k % 3 ? '#e6d6b4' : '#d8c49c')); R.rect(x + ww - 1, top, x + ww, mT, hex('#b8a47c')); R.rect(x, top, x + ww, top, hex('#f6ecd4'));
    for (let y = top + 2; y < mT - 1; y += Math.max(2, Math.round(3 * s))) for (let xx = x + 1; xx < x + ww - 1; xx += Math.max(2, Math.round(3 * s))) R.pset(xx, y, hex('#5a4a3a'));
    if (k % 5 === 1) for (let i = 0; i < ww; i++) R.pset(x + i, top + 1 + (i & 1), hex('#8a2a7a')); }
  { const tx = cx + Math.round(10 * s), tt = Math.round(mT - 16 * s); R.poligono([[tx - 7 * s, tt + 3 * s], [tx, tt - 1], [tx + 7 * s, tt + 3 * s]], hex('#efe2c4')); R.rect(tx - 7 * s, tt + 3 * s, tx + 7 * s, mT, hex('#e0cfa8'));
    R.rect(tx - 4 * s, tt + 4 * s, tx - 3 * s, mT, hex('#e0b440')); R.rect(tx + 3 * s, tt + 4 * s, tx + 4 * s, mT, hex('#3a9a6a')); R.rect(tx - 1, tt + 5 * s, tx + 1, mT, hex('#4a3a2a')); }
  sillares(x0, mT, x1, mB, HX('#8a765a #b8a27c #d0bc94 #e2d0aa #f2e6c8'), { fila: Math.max(2, Math.round(3 * s)), ancho: Math.max(4, Math.round(7 * s)), k: 3, luz: (x) => (x < cx ? 0.5 : -0.3) });
  almenas(x0, x1, mT, Math.max(1, Math.round(2 * s)), hex('#d0bc94'), hex('#f2e6c8'));
  for (let k = 0; k < 5; k++) { const tx = x0 + Math.round((6 + k * 17) * s), tw = Math.round(6 * s), tt = Math.round(mT - 5 * s); sillares(tx, tt, tx + tw, mB, HX('#8a765a #c0aa84 #dcc8a0 #f2e6c8'), { fila: Math.max(2, Math.round(3 * s)), ancho: Math.max(3, Math.round(4 * s)), k: 9 + k, luz: (x) => (x - tx < 2 ? 0.8 : -0.4) }); almenas(tx, tx + tw, tt, Math.max(1, Math.round(2 * s)), hex('#c8b48c'), hex('#f2e6c8')); R.rect(tx + Math.round(tw / 2), tt + 3, tx + Math.round(tw / 2), tt + 3 + Math.round(3 * s), hex('#3a2a20')); }
  for (let x = x0 - 4; x <= x1 + 4; x++) { const r = Math.round((2 + hs(x >> 1, 1, 32) * 3) * s); for (let j = 0; j <= r; j++) R.pset(x, mB + j, tono(HX('#4a4440 #6a625a #8a8278 #a8a094'), 2.6 - j / r * 2 + hs(x, j, 33) * 0.7, x, mB + j)); R.pset(x, mB + r + 1, (x & 1) ? hex('#f0f8fc') : hex('#c8e4f0')); }
};
// la muralla vista de frente (x0..x1, almenas arriba en top, base en el agua en base), con la luz que viene de la izquierda
const muroTiro = (x0, x1, top, base, torres, k0 = 0) => {
  const CS = HX('#6a5a44 #8e7a5c #b4a07c #ccb890 #dcc8a0 #ece0c2');
  sillares(x0, top, x1, base, CS, { fila: 6, ancho: 15, k: k0, luz: (x, y) => (y > base - 18 ? -(y - (base - 18)) * 0.08 : 0) + (x < x0 + 40 ? 0.3 : 0) });
  almenas(x0, x1, top, 5, CS[3], CS[5]);
  for (const [tx, tw, tt] of torres) { for (let x = tx + tw; x < tx + tw + 6 && x <= x1; x++) for (let y = top; y < base; y++) if (dit(x, y) < (tx + tw + 6 - x) / 9) R.pset(x, y, mez(R.pget(x, y), hex('#3a3040'), 0.3));
    sillares(tx, tt, tx + tw, base, CS, { fila: 6, ancho: 10, k: k0 + tx, luz: (x) => (x - tx < 3 ? 1.1 : x - tx > tw - 4 ? -0.7 : 0.2) });
    almenas(tx - 1, tx + tw + 1, tt, 5, CS[3], CS[5]); R.linea(tx - 1, tt, tx + tw + 1, tt, CS[5]);
    for (let y = tt + 12; y < base - 24; y += 18) { R.rect(tx + Math.round(tw / 2), y, tx + Math.round(tw / 2), y + 6, hex('#2a2024')); R.pset(tx + Math.round(tw / 2) - 1, y + 3, hex('#2a2024')); R.pset(tx + Math.round(tw / 2) + 1, y + 3, hex('#2a2024')); } }
  for (let y = base - 22; y <= base; y++) for (let x = x0; x <= x1; x++) { const u = (y - (base - 22)) / 22; if (dit(x, y) < u * 0.9 + (hs(x >> 1, y >> 2, 40 + k0) - 0.5) * 0.4) R.pset(x, y, mez(R.pget(x, y), y > base - 6 ? hex('#26343a') : hex('#4a6a44'), y > base - 6 ? 0.6 : 0.45)); }
  for (let k = 0; k < 40; k++) { const x = x0 + Math.round(hs(k, 1, 41 + k0) * (x1 - x0)), y = base - 4 - Math.round(hs(k, 2, 41) * 8); R.pset(x, y, hex('#d8d0c0')); }
};
'''

E = {}

# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
E['am-tiro'] = ('Tiro', '''// AM-TIRO (frases 17–18), 332 a. C., cartela «332». Trece planos:
// 1. la costa de Fenicia desde el camino: el ejército llega con Bucéfalo; Alejandro señala la isla de Tiro en «Tyre» y en
//    «kilometer» aparece la doble flecha punteada del brazo de mar (fondo local);
// 2. «walls rising straight out of the water»: desde una barca, al pie de la muralla; la escalera no llega ni a un tercio
//    en «impossible» (fondo local);
// 3. la playa: dos barcos varados frente a la flota de Tiro; Ptolomeo los cuenta; Alejandro lanza una piedra al mar en
//    «insane» y los otros dos se quedan con la boca abierta (fondo local);
// 4. «a road of stone and earth across the sea»: el dique de lado, en corte: el obrero echa piedras que se hunden y la
//    punta avanza (fondo local);
// 5. tiro cerca: siete meses de días y noches que pasan volando, el dique crece, las flechas caen al agua y el soldado
//    marca los meses en un poste (1…7);
// 6. «the foot of the walls»: la torre de asedio rueda por el dique hasta la muralla; las flechas se clavan en las pieles
//    (fondo local);
// 7. tiro general: la flota, el ariete, la brecha en «breach» y la bandera de Macedonia en «falls»;
// 8. PAUSA: el estudio: Atom entra con la bandeja de arena y agua, la deja en la mesa; en la pizarra, el dique con su órbita;
// 9. la isla desde el cielo: las olas rodean la isla y detrás queda el agua en calma, donde se posa la arena (fondo local);
// 10. la mesa del estudio: Atom echa la piedra en la bandeja («rock») y detrás crece la lengua de arena (c_maquetaTiro);
// 11. el corte bajo el agua: el banco de arena a 1–2 m y el dique que se levanta encima; la arena sube (fondo local);
// 12. fundido a Tiro hoy: desde el dique, la ciudad de hoy se extiende a los dos lados siglo tras siglo (la barra del año
//     corre de −332 a 2026);
// 13. Tiro hoy de cerca: la gente pasea por el paseo marítimo; bajo la calle se encienden los sillares de Alejandro.''', HELP + r'''
// ═══ 1 · LA COSTA DE FENICIA (fondo local): cielo tramado, los montes del Líbano con nieve, la costa en diagonal, el pueblo
//     blanco, los cedros y olivos, el camino en primer término y, en el mar, la ISLA DE TIRO ═══
const costaX = (y) => 150 + (y - 64) * 0.95 + Math.sin(y * 0.2) * 3;
const fCosta = capaBuf(() => {
  cieloG(0, 66, HX('#3f7cc4 #5a94d4 #78acdf #9cc6e8 #c4ddec #e2ecee'), 1);
  sol(58, 34, 6, hex('#fff4c8'), hex('#fffdf0'), hex('#f6f0d4'));
  for (let x = 0; x < 200; x++) { const top = Math.round(50 + Math.sin(x * 0.045) * 6 + Math.sin(x * 0.11 + 1) * 3 + Math.sin(x * 0.023 + 2) * 4); for (let y = top; y <= 66; y++) { const nieve = y < top + 3 + Math.sin(x * 0.5) && top < 50; R.pset(x, y, nieve ? (dit(x, y) < 0.7 ? hex('#eef2f4') : hex('#c8d4dc')) : tono(HX('#8a9cb4 #9aaac0 #aab8ca'), 0.6 + (y - top) / 12 + (hs(x >> 2, y >> 2, 2) - 0.5) * 0.6, x, y)); } }
  cieloG(64, 179, HX('#b8daec #8ec4e2 #64a4d0 #4a8cc0 #3674aa #285e94'), 3);
  for (let y = 60; y < 180; y++) { const cx = costaX(y); for (let x = 0; x <= Math.min(319, cx); x++) {
    const d = cx - x; let c;
    if (d < 2) c = hex('#c8b484'); else if (d < 6) c = tono(HX('#d8c494 #e8d6a8 #f2e4bc'), 1 + hs(x, y, 4), x, y);
    else if (y >= 148 && y <= 173 && x < 236) { const r = (y === 155 || y === 166) ? -0.8 : 0; c = tono(HX('#9a7a4e #b8966a #cdb084 #dcc49a'), 2 + r + (hs(x >> 1, y, 5) - 0.5) * 1.2, x, y); if (hs(x, y, 6) < 0.03) c = hex('#8a7a6a'); }
    else if (y > 173) c = tono(HX('#4a6a2e #628a3a #7aa04a #94b45a'), 1.6 + (hs(x >> 1, y >> 1, 7) - 0.5) * 2, x, y);
    else { const ter = (y + Math.round(Math.sin(x * 0.05) * 3)) % 9 === 0, lej = lim((150 - y) / 80); c = tono(lej > 0.6 ? HX('#7a8e6a #8c9e78 #a0ae86') : HX('#4e6a30 #66843c #809a4a #9cb060'), (lej > 0.6 ? 1 : 1.8) + (hs(x >> 2, y >> 1, 8) - 0.5) * 1.6 - (ter ? 1 : 0), x, y); }
    R.pset(x, y, c); } }
  // el pueblo blanco junto al agua (azoteas, ventanas, una higuera) y su humo (vivo)
  for (let k = 0; k < 9; k++) { const x = 112 + k * 7 + Math.round(hs(k, 1, 9) * 3), y = 86 + Math.round(hs(k, 2, 9) * 8), w = 5 + Math.round(hs(k, 3, 9) * 2); if (x + w > costaX(y) - 4) continue; R.rect(x, y - 5, x + w, y, hex('#f0e8d8')); R.rect(x + w - 1, y - 5, x + w, y, hex('#c8bca8')); R.rect(x, y - 6, x + w, y - 6, hex('#d8c8a8')); R.pset(x + 2, y - 3, hex('#4a3a2a')); R.pset(x + 2, y - 2, hex('#4a3a2a')); }
  // cedros y olivos por las lomas (de lejos más pequeños)
  for (let k = 0; k < 34; k++) { const y = 70 + Math.round(hs(k, 2, 10) * 74), x = Math.round(hs(k, 1, 10) * (costaX(y) - 20)); if (y > 144 || (y > 84 && y < 100 && x > 105)) continue; const s = 0.5 + (y - 70) / 80;
    if (k % 3 === 0) { const h = Math.round(9 * s); for (let j = 0; j < h; j++) { const w = Math.round((h - j) * 0.45 + 1); R.rect(x - w, y - j, x + w, y - j, j % 3 === 0 ? hex('#1e3a24') : hex('#2e5232')); R.pset(x - w, y - j, hex('#4a7246')); } R.rect(x, y, x, y + 2, hex('#4a3020')); }
    else { R.disco(x, y - 3 * s, 3 * s + 1, hex('#5a7a5a')); R.disco(x - 1, y - 4 * s, 2 * s, hex('#7a9a76')); R.rect(x, y - 1, x, y + 2, hex('#5a4630')); } sombra(x + 1, y + 3, Math.round(3 * s), 0.2); }
  // la isla de Tiro en el mar
  islaTiro(256, 94, 1);
  // el camino: piedras al borde, un mojón, matas y flores; un murete de piedra seca arriba
  for (let x = 0; x < 230; x += 3) { const y = 147 + Math.round(Math.sin(x * 0.3) * 0.6); R.pset(x, y, hex('#8a8070')); R.pset(x + 1, y, hex('#b0a898')); R.pset(x, y - 1, hex('#6a6458')); }
  for (let x = 0; x < 140; x++) { const y = 140 + Math.round(Math.sin(x * 0.04) * 2); R.pset(x, y, (x & 3) ? hex('#a8a090') : hex('#7a7468')); R.pset(x, y - 1, (x % 5) ? hex('#c0b8a8') : hex('#8a8478')); if ((x % 7) < 4) R.pset(x, y - 2, hex('#b0a898')); }
  { const x = 214, y = 160; R.rect(x - 3, y - 10, x + 3, y, hex('#b8b0a0')); R.rect(x + 2, y - 10, x + 3, y, hex('#8a8478')); R.rect(x - 3, y - 11, x + 3, y - 11, hex('#d8d0c0')); R.pset(x - 1, y - 7, hex('#6a6458')); R.pset(x, y - 6, hex('#6a6458')); sombra(x + 2, y + 1, 5, 0.3); }
  for (let k = 0; k < 40; k++) { const x = Math.round(hs(k, 1, 12) * 230), y = 174 + Math.round(hs(k, 2, 12) * 5); R.pset(x, y, hex('#a8c86a')); R.pset(x, y - 1, hex('#7aa04a')); if (k % 4 === 0) R.pset(x + 1, y - 2, [hex('#e84a4a'), hex('#f0d040'), hex('#f0f0f0')][k % 3]); }
});
const P2 = ⟨8.1⟩;
const p1 = (t) => {
  R.copiar(fCosta());
  nubes(t, [[20, 30, 18, 1.2], [150, 40, 13, 2], [250, 24, 22, 0.8], [90, 52, 10, 2.6]], HX('#b8c8d8 #e6eef4 #fbfdfe'));
  aves(t, 5, 34, 70, hex('#f4f6f8'), 8, 1);
  rizos(t, 66, 179, 150, 319, 70, hex('#c8e6f4'), hex('#ffffff'), 1, (x, y) => x > costaX(y) + 3 && !(x > 210 && x < 302 && y > 70 && y < 100) && !(x > 262 && y < 50));
  // la espuma que va y viene en la orilla y el barco de Tiro que patrulla
  for (let y = 66; y < 180; y++) if (Math.sin(t * 2 + y * 0.4) > 0.3) R.pset(Math.round(costaX(y) + 1 + Math.sin(t * 1.5 + y) * 0.8), y, hex('#f4fbff'));
  nave(Math.round(330 - ((t * 7) % 200)), 112, -1, t, { s: 0.7 }); nave(Math.round(200 + ((t * 4) % 120)), 104, 1, t, { s: 0.5 });
  for (let k = 0; k < 6; k++) { const u = ((t * 0.35 + k / 6) % 1), x = 126 + Math.sin(u * 6 + k) * 3 + u * 6, y = 78 - u * 22; if (dit(Math.round(x), Math.round(y)) < 0.8 - u * 0.7) R.disco(Math.round(x), Math.round(y), 1 + u * 1.5, hex('#e8ecf0')); }
  // las banderas de la isla
  for (const x of [232, 274]) for (let i = 0; i < 4; i++) R.pset(x + i, 70 + Math.round(Math.sin(t * 6 + i) * 0.7), i & 1 ? hex('#a8408a') : hex('#7a2a6a'));
  // el ejército que llega por el camino: soldados, Bucéfalo, Hefestión y Alejandro delante
  const S = 162, ll = ⟨3.0⟩;
  const pos = (meta, ret, dur = 1.7) => { const u = suave(tramo(t, 1.3 + ret, 1.3 + ret + dur)); return { x: lerp(meta - 150, meta, u), mv: u > 0 && u < 1 }; };
  for (const [d, meta, ret] of [[EL.soldadoAM, 12, 1.4], [EL.soldadoAM, 34, 1.1], [EL.soldadoAM, 64, 0.3], [EL.soldadoAM, 86, 0.2]]) { const p = pos(meta, ret, ll - 1.3); act(d, p.x, S, t, { dir: 1, anda: p.mv, sorpresa: meta === 86 && t > ⟨6.2⟩ && t < ⟨7.2⟩ }); }
  { const p = pos(106, 0.15, ll - 1.3); sombra(p.x + 13, S + 1, 11); R.caballo(Math.round(p.x), S, t, { dir: 1, galopa: p.mv, color: hex('#2a2224'), sombra: hex('#141014') }); R.pset(Math.round(p.x) + 22, S - 15, hex('#f4f4f4')); }
  { const p = pos(146, 0.08, ll - 1.3); act(EL.hefestionAM, p.x, S, t, { dir: 1, anda: p.mv, sonrisa: t > ⟨4.9⟩ && t < ⟨6.1⟩, sorpresa: t > ⟨6.2⟩ }); }
  { const p = pos(174, 0, ll - 1.3); act(EL.alejandroAM, p.x, S, t, { dir: 1, anda: p.mv, dedo: t > ⟨3.04⟩ && t < ⟨5.6⟩ || t > ⟨6.5⟩, sonrisa: t > ⟨4.84⟩ }); }
  // «almost a kilometer from shore»: la doble flecha punteada sobre el brazo de mar, que se abre desde el centro
  const u = suave(tramo(t, ⟨6.0⟩, ⟨6.6⟩));
  if (u > 0) { const y = 103, a = costaX(y) + 3, b = 212, c = (a + b) / 2, w = (b - a) / 2 * u;
    for (let x = Math.round(c - w); x <= Math.round(c + w); x++) if ((x >> 1) & 1) { R.pset(x, y + 1, K); R.pset(x, y, hex('#fff6c8')); }
    if (u >= 1) for (const [x, s] of [[Math.round(a), 1], [b, -1]]) { R.pset(x, y, hex('#fff6c8')); R.pset(x + s, y - 1, hex('#fff6c8')); R.pset(x + s, y + 1, hex('#fff6c8')); R.pset(x + 2 * s, y - 2, hex('#fff6c8')); R.pset(x + 2 * s, y + 2, hex('#fff6c8')); }
    if (u >= 1 && Math.floor(t * 4) % 2) { R.pset(Math.round(c), y - 3, hex('#ffffff')); R.pset(Math.round(c) - 1, y - 3, hex('#fff6c8')); R.pset(Math.round(c) + 1, y - 3, hex('#fff6c8')); } }
  // matas por delante, en la esquina
  for (let k = 0; k < 8; k++) { const x = 4 + k * 3, b = 179; for (let j = 0; j < 5 + (k % 3) * 2; j++) R.pset(x + Math.round(Math.sin(t * 2 + k) * j / 6), b - j, j > 4 ? hex('#a8c86a') : hex('#5a7a32')); }
};

// ═══ 2 · LA MURALLA DESDE EL AGUA (fondo local): la muralla de sillares sale del mar (verdín, piedra mojada, saeteras,
//     escudos, estandartes púrpura), la costa lejana con el campamento detrás de la esquina; la barca macedonia ═══
const fMuro = capaBuf(() => {
  cieloG(0, 96, HX('#4a88cc #63a0da #82b6e2 #a8cce8 #cce0ea'), 4);
  cieloG(92, 179, HX('#9cc8e0 #6aa6cc #4a88b8 #346c9c #24507a'), 5);
  for (let x = 0; x < 64; x++) { const top = 85 + Math.round(Math.sin(x * 0.12) * 2 + Math.sin(x * 0.31)); for (let y = top; y < 92; y++) R.pset(x, y, tono(HX('#7a8a6a #94a07a #b0b48a'), 2 - (y - top) * 0.3 + hs(x, y, 6) * 0.6, x, y)); }
  for (const [x, w] of [[8, 5], [20, 4], [33, 6], [47, 4]]) { R.poligono([[x - w, 91], [x, 85], [x + w, 91]], hex('#e8dcc4')); R.linea(x, 85, x + w, 91, hex('#b8a888')); R.pset(x, 84, hex('#c83a2a')); }
  muroTiro(62, 319, 52, 130, [[54, 30, 38], [148, 26, 42], [236, 26, 44]], 1);
  // los escudos colgados del parapeto, la argolla de amarre y el desagüe
  for (let k = 0; k < 9; k++) { const x = 92 + k * 15; if ((x > 144 && x < 178) || (x > 232 && x < 266)) continue; const c = HX('#b8823a #a83a2a #7a2a6a')[k % 3]; R.disco(x, 58, 2.6, K); R.disco(x, 58, 2, c); R.pset(x - 1, 57, hex('#f8e8b0')); R.pset(x, 58, hex('#e0b440')); }
  R.disco(120, 120, 3, hex('#5a3a1a')); R.disco(120, 120, 2, hex('#3a2a20')); R.pset(118, 118, hex('#c89a4a')); R.pset(119, 117, hex('#c89a4a'));
  R.rect(204, 96, 210, 100, hex('#2a2024')); R.rect(204, 96, 210, 96, hex('#e8dcc0'));
  // el reflejo de la muralla en el agua
  for (let y = 131; y < 168; y++) for (let x = 62; x < 320; x++) { const sx = x + Math.round(Math.sin(y * 0.9) * 2), sy = 130 - (y - 130) * 1.4; if (sy < 52 || dit(x, y) > 0.55 - (y - 131) * 0.012) continue; R.pset(x, y, mez(R.pget(Math.min(319, sx), Math.round(sy)), hex('#2a5070'), 0.55)); }
});
const p2 = (t) => {
  R.copiar(fMuro());
  nubes(t, [[10, 26, 16, 1.4], [160, 32, 20, 0.9], [240, 22, 12, 2]], HX('#b8c8d8 #e6eef4 #fbfdfe'));
  aves(t, 4, 26, 44, hex('#f4f6f8'), 7, 2);
  rizos(t, 131, 179, 0, 319, 60, hex('#8ac0dc'), hex('#e8f6fc'), 2);
  rizos(t, 93, 128, 0, 60, 10, hex('#c8e6f4'), hex('#ffffff'), 3);
  for (let x = 62; x < 320; x++) if (Math.sin(t * 2.4 + x * 0.35) > 0.25) R.pset(x, 131, hex('#eef8fc'));
  for (let k = 0; k < 3; k++) { const u = ((t * 1.3 + k / 3) % 1); R.pset(207, Math.round(101 + u * 29), hex('#9ac8e0')); }
  // los estandartes púrpura que ondean y los defensores que asoman entre las almenas
  for (const x of [154, 242]) for (let j = 0; j < 26; j++) { const on = Math.round(Math.sin(t * 2 + j * 0.3 + x) * (j / 26) * 1.6); for (let i = 0; i < 7; i++) R.pset(x + 6 + i + on, 50 + j, j === 25 && i % 2 ? hex('#e0b440') : i === 0 ? hex('#a8408a') : i === 6 ? hex('#4a1c48') : hex('#7a2a6a')); }
  const asomo = t > ⟨11.9⟩ ? 2 : 0;
  for (let k = 0; k < 7; k++) { const x = 80 + Math.round(hs(k, 1, 50) * 220 + Math.sin(t * 0.5 + k * 2) * 6), base = (x > 146 && x < 176) || (x > 234 && x < 264) ? 42 : 46; if (x > 274 && base < 47) continue; const a = Math.sin(t * 1.1 + k * 1.7) > -0.2 || (asomo && Math.abs(x - 186) < 30) ? asomo + 1 : 0; if (!a) continue; R.pset(x, base - a, hex('#e0b440')); R.pset(x + 1, base - a, hex('#b8823a')); R.pset(x, base - a - 1, hex('#f8e08a')); R.pset(x + 1, base - a + 1, hex('#c8875a')); }
  // la barca entra remando, se acerca al pie de la muralla y levanta la escalera
  const bx = Math.round(lerp(70, 168, suave(tramo(t, P2 - 0.4, ⟨10.3⟩)))), by = 158 + Math.round(Math.sin(t * 2.2)), rema = t < ⟨10.4⟩;
  const lev = suave(tramo(t, ⟨10.6⟩, ⟨11.6⟩)) - suave(tramo(t, ⟨13.0⟩, ⟨13.7⟩)), ang = lerp(0.12, 1.36, lev), lx0 = bx + 24, ly0 = by - 6, LL = 48;
  const lx1 = Math.round(lx0 + Math.cos(ang) * LL * 0.35), ly1 = Math.round(ly0 - Math.sin(ang) * LL);
  act(EL.soldadoAM, bx - 26, by, t, { dir: 1, sostiene: [bx - 14, by - 10] });
  act(EL.ptolomeoAM, bx - 6, by, t, { dir: 1, sorpresa: t > ⟨12.1⟩ && t < ⟨12.9⟩, triste: t > ⟨12.9⟩, dedo: t > ⟨11.0⟩ && t < ⟨12.0⟩ });
  act(EL.soldadoAM, bx + 12, by, t, { dir: 1, sostiene: [Math.round(lerp(lx0, lx1, 0.45)), Math.round(lerp(ly0, ly1, 0.45))] });
  // la escalera (dos largueros y sus peldaños)
  { const nx = -Math.sin(ang) * 3, ny = -Math.cos(ang) * 3; for (const s of [-1, 1]) { R.linea(lx0 + nx * s + 1, ly0 + ny * s, lx1 + nx * s + 1, ly1 + ny * s, K); R.linea(lx0 + nx * s, ly0 + ny * s, lx1 + nx * s, ly1 + ny * s, hex('#e0a050')); } for (let k = 1; k < 10; k++) { const u = k / 10, x = lerp(lx0, lx1, u), y = lerp(ly0, ly1, u); R.linea(x - nx, y - ny + 1, x + nx, y + ny + 1, hex('#5a3418')); R.linea(x - nx, y - ny, x + nx, y + ny, hex('#f0c070')); }
    // la marca de hasta dónde llega: una raya de luz en la muralla y, arriba, lo que falta (flecha punteada hasta las almenas)
    if (t > ⟨12.1⟩ && t < ⟨13.0⟩) for (let y = 54; y < ly1 - 3; y += 3) { R.pset(lx1 + 2, y, hex('#fff6c8')); R.pset(lx1 + 3, y, K); } }
  if (t > ⟨12.1⟩ && t < ⟨12.9⟩) R.icono('!', bx + 3, by - 44, hex('#ffe060'), K, 2);
  // el casco de la barca, por delante de las piernas, con el remo
  R.poligono([[bx - 34, by - 8], [bx + 34, by - 8], [bx + 30, by + 1], [bx - 30, by + 1]], hex('#6a4426'));
  R.linea(bx - 34, by - 8, bx + 34, by - 8, hex('#b08050')); R.linea(bx - 32, by - 5, bx + 32, by - 5, hex('#c83a2a')); R.linea(bx - 30, by + 1, bx + 30, by + 1, hex('#3a2414'));
  R.pset(bx + 30, by - 6, hex('#f0e6d0')); R.pset(bx + 31, by - 6, K);
  { const p = rema ? Math.sin(t * 5) * 4 : 0; R.linea(bx - 14, by - 10, bx - 30 + p, by + 6, hex('#a07848')); R.linea(bx - 31 + p, by + 5, bx - 28 + p, by + 8, hex('#c8a070')); if (rema && Math.sin(t * 5) > 0.6) R.pset(bx - 32 + p, by + 9, hex('#eef8fc')); }
  for (let i = -30; i <= 30; i += 2) R.pset(bx + i, by + 2, (i + Math.floor(t * 4)) & 2 ? hex('#eef8fc') : hex('#9ac8e0'));
};

// ═══ 3 · LA PLAYA (fondo local): mirando al mar desde la arena; la isla en el horizonte con la flota de Tiro (velas
//     púrpura) y, a la izquierda, los dos únicos barcos macedonios varados ═══
const fPlaya = capaBuf(() => {
  cieloG(0, 82, HX('#3f7cc4 #5a94d4 #78acdf #9cc6e8 #c4ddec #e2ecee'), 7);
  sol(250, 58, 5, hex('#fff4c8'), hex('#fffdf0'), hex('#f6f0d4'));
  cieloG(82, 134, HX('#b0d4e8 #82b8dc #5a9cca #4486ba #346ea4'), 8);
  for (let x = 0; x < 320; x++) { const top = 79 + Math.round(Math.sin(x * 0.03) * 1.5); if (x < 150) for (let y = top; y < 83; y++) R.pset(x, y, tono(HX('#8a9a8a #a0ac98'), (y - top) * 0.4, x, y)); }
  islaTiro(208, 86, 1.05);
  for (let y = 130; y < 180; y++) for (let x = 0; x < 320; x++) { const rip = Math.sin(x * 0.18 + y * 0.9 + Math.sin(x * 0.05) * 2) > 0.7; R.pset(x, y, tono(HX('#b89a64 #ccb07a #dcc494 #e8d4a8 #f2e2bc'), 2.4 + (y - 130) * 0.02 + (rip ? -0.8 : 0) + (hs(x >> 1, y, 13) - 0.5) * 0.8, x, y)); }
  for (let x = 0; x < 320; x++) { for (let j = 0; j < 4; j++) R.pset(x, 133 + j, mez(R.pget(x, 133 + j), hex('#8a6a40'), 0.35 - j * 0.08)); if (hs(x >> 1, 2, 14) < 0.25) { R.pset(x, 138 + (x % 3), hex('#3a5a2a')); R.pset(x + 1, 139, hex('#5a7a3a')); } }
  for (let k = 0; k < 18; k++) { const x = Math.round(hs(k, 1, 15) * 316), y = 142 + Math.round(hs(k, 2, 15) * 36); R.pset(x, y, hex('#f8f0e8')); R.pset(x + 1, y, hex('#e8b8a8')); }
  for (let k = 0; k < 14; k++) { const x = 150 + k * 6 + (k & 1) * 2, y = 176 - k * 2; R.pset(x, y, hex('#b89a64')); R.pset(x + 2, y + 1, hex('#b89a64')); }
  // los dos barcos varados: casco de tablas, ojo pintado, espolón de bronce, la vela roja recogida en la verga, los remos apilados
  const varado = (x, b, s, k) => { const X = (i) => Math.round(x + i * s), Y = (j) => Math.round(b + j * s);
    sombra(X(18), Y(1), Math.round(20 * s), 0.3);
    R.poligono([[X(-22), Y(-9)], [X(20), Y(-9)], [X(26), Y(-15)], [X(27), Y(-10)], [X(20), Y(0)], [X(-18), Y(0)], [X(-24), Y(-5)], [X(-27), Y(-13)]], hex('#5a3a22'));
    for (let j = -8; j < 0; j += 2) R.linea(X(-21), Y(j), X(19), Y(j), hex('#4a2e1a'));
    R.linea(X(-22), Y(-9), X(20), Y(-9), hex('#a07848')); R.linea(X(-20), Y(-6), X(19), Y(-6), hex('#c83a2a'));
    R.rect(X(20), Y(-6), X(22), Y(-5), hex('#f0e6d0')); R.pset(X(21), Y(-6), K); R.linea(X(20), Y(-1), X(30), Y(-1), hex('#b8823a')); R.linea(X(20), Y(-2), X(29), Y(-2), hex('#e0b440'));
    R.linea(X(0), Y(-9), X(0), Y(-40), hex('#3a2414')); R.linea(X(-14), Y(-36), X(14), Y(-36), hex('#4a2e1a'));
    for (let i = -13; i <= 13; i++) for (let j = 0; j < 3; j++) R.pset(X(i), Y(-35) + j, (Math.floor((i + 13) / 3) & 1) ? hex('#c83a2a') : hex('#f0e6d0'));
    for (let i = -12; i <= 10; i += 4) R.linea(X(i), Y(-9), X(i + 10), Y(-24), hex('#8a6a40'));
    R.linea(X(-12), Y(-9), X(-12), Y(-14), hex('#4a2e1a')); R.linea(X(-9), Y(-9), X(-9), Y(-12), hex('#4a2e1a')); };
  varado(64, 128, 1.0, 1); varado(46, 160, 1.5, 0);
  // la pila de piedras de la derecha y una cesta
  for (let k = 0; k < 16; k++) { const x = 288 + (k % 5) * 6 - Math.floor(k / 5) * 2 + Math.floor(k / 5) * 3, y = 174 - Math.floor(k / 5) * 4; R.disco(x, y, 3, k % 2 ? hex('#a8a090') : hex('#8a8478')); R.pset(x - 1, y - 2, hex('#d0c8b8')); }
  sombra(300, 177, 16, 0.3);
  R.rect(268, 166, 278, 174, hex('#a8844a')); for (let i = 268; i <= 278; i++) R.pset(i, 166, i % 2 ? hex('#7a5a2a') : hex('#c8a060')); R.disco(273, 165, 2, hex('#9a9488')); sombra(274, 175, 6, 0.3);
});
const P3 = ⟨13.9⟩, TIRA = ⟨17.8⟩, CAE = ⟨18.15⟩;
const p3 = (t) => {
  R.copiar(fPlaya());
  nubes(t, [[30, 30, 20, 1.1], [180, 44, 14, 1.8], [100, 22, 12, 2.4]], HX('#b8c8d8 #e6eef4 #fbfdfe'));
  aves(t, 4, 30, 70, hex('#f4f6f8'), 9, 3);
  rizos(t, 84, 130, 0, 319, 50, hex('#d0ecf8'), hex('#ffffff'), 4, (x, y) => !(x > 160 && x < 256 && y > 62 && y < 92) && !(x > 262 && y < 50));
  // la flota de Tiro patrulla delante de la isla (muchas velas púrpura)
  for (let k = 0; k < 8; k++) { const d = k % 2 ? 1 : -1, v = 3 + (k % 3), y = 92 + (k % 4) * 4, x = d > 0 ? ((k * 47 + t * v) % 360) - 20 : 340 - ((k * 53 + t * v) % 360); nave(Math.round(x), y, d, t, { s: 0.45 + (y - 92) * 0.012, reflejo: false }); }
  // la orilla: la ola que sube y baja con su espuma
  const ola = Math.sin(t * 1.3) * 2.5;
  for (let x = 0; x < 320; x++) { const y = Math.round(131 + ola + Math.sin(x * 0.07 + t) * 1.2); R.pset(x, y, hex('#f4fbff')); if ((x + Math.floor(t * 6)) % 5 < 3) R.pset(x, y - 1, hex('#c8e8f4')); for (let j = 1; j < 3; j++) R.pset(x, y + j, mez(R.pget(x, y + j), hex('#7a9ab0'), 0.3)); }
  // un cangrejo que cruza
  { const x = Math.round(240 - ((t * 9) % 90)), y = 150; R.rect(x - 2, y - 1, x + 2, y, hex('#c84a2a')); R.pset(x - 3, y - 2, hex('#c84a2a')); R.pset(x + 3, y - 2, hex('#c84a2a')); R.pset(x - 1, y - 2, K); R.pset(x + 1, y - 2, K); const p = Math.floor(t * 10) % 2; R.pset(x - 2 + p, y + 1, hex('#8a2a1a')); R.pset(x + 2 - p, y + 1, hex('#8a2a1a')); }
  // Ptolomeo cuenta los dos barcos (dedo hacia la izquierda) y mira la flota; Alejandro coge una piedra y la lanza al mar
  const mira = t > ⟨15.0⟩ && t < ⟨16.3⟩;
  act(EL.ptolomeoAM, 128, 164, t, { dir: mira ? -1 : 1, dedo: mira, triste: t > ⟨16.3⟩ && t < CAE + 0.2, sorpresa: t > CAE + 0.25 });
  act(EL.hefestionAM, 156, 166, t, { dir: 1, sorpresa: t > CAE + 0.25, sonrisa: t < ⟨15.5⟩ });
  const u = suave(tramo(t, ⟨16.4⟩, ⟨17.6⟩)), ax = lerp(196, 232, u), as = Math.round(lerp(166, 146, u));
  const lanza = t > TIRA; const a = act(EL.alejandroAM, ax, as, t, { dir: 1, anda: u > 0 && u < 1, sostiene: !lanza ? true : undefined, dedo: lanza && t > ⟨18.4⟩, sonrisa: t > ⟨18.6⟩ });
  const piedra = (x, y) => { R.disco(x, y, 3, K); R.disco(x, y, 2.4, hex('#8a8478')); R.pset(x - 1, y - 1, hex('#d0c8b8')); R.pset(x, y - 1, hex('#a8a090')); };
  if (!lanza) piedra(a.mano[0] + 1, a.mano[1] - 2);
  else if (t < CAE) { const v = tramo(t, TIRA, CAE); piedra(Math.round(lerp(a.mano[0], 262, v)), Math.round(lerp(a.mano[1], 118, v) - Math.sin(v * Math.PI) * 22)); }
  const sp = tramo(t, CAE, CAE + 0.9);
  if (sp > 0 && sp < 1) { for (let k = 0; k < 7; k++) { const ang = -Math.PI / 2 + (k - 3) * 0.35, d = sp * 10; R.pset(Math.round(262 + Math.cos(ang) * d * 0.8), Math.round(118 + Math.sin(ang) * d * 1.3 + sp * sp * 14), hex('#f4fbff')); } for (let i = -Math.round(sp * 12); i <= Math.round(sp * 12); i++) if ((i & 1) === 0) R.pset(262 + i, 119 + Math.round(Math.abs(i) * 0.08), hex('#e8f6fc')); }
  if (t > CAE + 0.25 && t < CAE + 1.4) { R.icono('!', 132, 132, hex('#ffe060'), K, 1); R.icono('!', 160, 134, hex('#ffe060'), K, 1); }
};

// ═══ 4 · EL DIQUE EN CORTE (fondo local): de lado, medio bajo el agua: la orilla con el carro, el dique de piedras y tierra
//     que entra en el mar, el agua con peces y rayos de luz, el fondo con algas; la isla lejos ═══
const SUP = 100, FONDO = 156;
const fCorte = capaBuf(() => {
  cieloG(0, 96, HX('#4a88cc #63a0da #82b6e2 #a8cce8 #d4e4ea'), 9);
  sol(70, 30, 6, hex('#fff4c8'), hex('#fffdf0'), hex('#f6f0d4'));
  cieloG(94, SUP, HX('#a8d0e4 #8cc0dc'), 10);
  islaTiro(268, 97, 0.8);
  cieloG(SUP + 1, 179, HX('#5aa8c8 #3e90b8 #2e78a4 #22608a #1a4a6e #143a58'), 11);
  for (let k = 0; k < 7; k++) { const x0 = 40 + k * 44; for (let y = SUP + 1; y < FONDO; y++) { const x = Math.round(x0 + (y - SUP) * 0.5); for (let i = 0; i < 5; i++) if (dit(x + i, y) < 0.22 * (1 - (y - SUP) / 60)) R.pset(x + i, y, hex('#8ad0e4')); } }
  for (let x = 0; x < 320; x++) { const top = FONDO + Math.round(Math.sin(x * 0.05) * 2 + Math.sin(x * 0.17) * 1); for (let y = top; y < 180; y++) R.pset(x, y, tono(HX('#7a6a4a #9a845a #b89e70 #ccb488'), 2.4 - (y - top) * 0.08 + (hs(x >> 1, y >> 1, 16) - 0.5) * 1.2, x, y)); }
  for (let k = 0; k < 14; k++) { const x = Math.round(hs(k, 1, 17) * 320), y = FONDO + 4 + Math.round(hs(k, 2, 17) * 16), r = 2 + hs(k, 3, 17) * 3; R.disco(x, y, r, hex('#5a5a52')); R.disco(x - 1, y - 1, r - 1, hex('#7a7a6e')); }
  { const x = 238, y = 170; R.disco(x, y, 4, hex('#a8603a')); R.rect(x - 1, y - 8, x + 1, y - 4, hex('#a8603a')); R.pset(x - 2, y - 8, hex('#8a4a2a')); R.pset(x + 2, y - 8, hex('#8a4a2a')); R.pset(x - 2, y - 1, hex('#c88a5a')); }
  // la orilla: tierra con hierba a la izquierda
  for (let x = 0; x < 30; x++) for (let y = 92; y < 180; y++) { if (x > 22 + (y - 92) * 0.4) continue; R.pset(x, y, y < 95 ? tono(HX('#5a7a32 #7a9a42 #9ab858'), 1 + hs(x, y, 18), x, y) : tono(HX('#6a5a3a #8a7448 #a88e5e'), 1.4 + (hs(x >> 1, y >> 1, 19) - 0.5) * 1.4, x, y)); }
});
const P4 = ⟨19.75⟩, T1 = ⟨21.1⟩, T2 = ⟨23.0⟩;
const p4 = (t) => {
  R.copiar(fCorte());
  nubes(t, [[40, 26, 18, 1.3], [200, 40, 14, 1.9], [120, 56, 10, 2.5]], HX('#b8c8d8 #e6eef4 #fbfdfe'));
  aves(t, 3, 30, 70, hex('#f4f6f8'), 8, 4);
  rizos(t, 94, 99, 0, 319, 14, hex('#d0ecf8'), hex('#ffffff'), 5, (x, y) => !(x > 220 && y < 99));
  // la punta del dique avanza con cada piedra
  const tip = 116 + 24 * suave(tramo(t, T1 + 0.25, T1 + 0.7)) + 24 * suave(tramo(t, T2 + 0.25, T2 + 0.7)) + 14 * tramo(t, P4, ⟨24.5⟩);
  const CSg = HX('#3a3a3a #5a5850 #7a786c #9a988a #bab6a6'), CSo = HX('#5a4a32 #7a6644 #9a845a #b8a070 #d0bc8c'), CSp = HX('#4a3a34 #6a564a #8a7462 #a8927c #c4b09a');
  for (let y = SUP - 4; y < FONDO + 4; y++) { const xe = Math.round(tip + Math.max(0, y - SUP) * 0.75); for (let x = 20; x <= xe; x++) { let c;
      if (y < SUP - 1) c = tono(HX('#6a4a2a #8a6438 #a8804a #c09a62'), 2 + (hs(x >> 1, y, 20) - 0.5) * 1.6, x, y);
      else { const fh = y < SUP + 10 ? 5 : y < SUP + 30 ? 6 : 8, fw = fh + 3, cy = Math.floor((y - SUP) / fh), off = hs(cy, 1, 23) * fw, cx = Math.floor((x + off) / fw), lx = (x + off) - cx * fw, ly = (y - SUP) - cy * fh, borde = lx < 1 || ly < 1 || (lx === fw - 1 && hs(cx, cy, 24) < 0.5);
        const fam = hs(cx, cy, 22), CS = fam < 0.45 ? CSg : fam < 0.75 ? CSo : CSp; let v = 1.5 + hs(cx, cy, 21) * 1.6;
        if (borde) { c = hex('#2e2620'); } else { if (lx < 2 && ly < 2) v += 1; if (lx > fw - 3) v -= 0.6; if (ly > fh - 2) v -= 0.5; if (hs(x, y, 25) < 0.05) v -= 1; c = tono(CS, v, x, y); }
        if (y > SUP) { const hondo = lim((y - SUP) / 60); c = mez(c, hex('#1e5a7a'), 0.18 + hondo * 0.45 * (dit(x, y) < 0.6 ? 1 : 0.7)); if (y > SUP && Math.sin(x * 0.21 + y * 0.05 + t * 2) > 0.93) c = mez(c, hex('#8ad0e4'), 0.35); } }
      if (x === xe && y > SUP) c = mez(c, hex('#ffffff'), 0.15);
      R.pset(x, y, c); } }
  // los troncos clavados y la línea del agua delante del dique
  for (let x = 30; x < tip - 6; x += 12) { R.rect(x, SUP - 9, x + 1, SUP + 6, hex('#5a3e22')); R.pset(x, SUP - 9, hex('#8a6a44')); }
  for (let x = Math.round(tip); x < 320; x++) if (Math.sin(t * 2.6 + x * 0.3) > -0.3) R.pset(x, SUP + Math.round(Math.sin(t * 2 + x * 0.12) * 0.7), hex('#c8ecf8'));
  // peces, burbujas y algas que se mecen
  for (let k = 0; k < 5; k++) { const d = k % 2 ? 1 : -1, x = d > 0 ? ((k * 70 + t * 14) % 360) - 20 : 340 - ((k * 61 + t * 11) % 360), y = 116 + k * 7 + Math.round(Math.sin(t * 2 + k) * 2); if (x < tip + (y - SUP) * 0.75 + 4) continue; const c = HX('#e8a040 #d8d8e0 #e86a4a')[k % 3]; R.rect(x - 2, y, x + 2, y + 1, c); R.pset(x - 3 * d, y, c); R.pset(x - 3 * d, y + 1, mez(c, K, 0.3)); R.pset(x + 1 * d, y, K); }
  for (let k = 0; k < 10; k++) { const x = 30 + k * 30, b = FONDO + 2; for (let j = 0; j < 8 + (k % 3) * 3; j++) R.pset(x + Math.round(Math.sin(t * 1.8 + j * 0.4 + k) * j / 6), b - j, j & 1 ? hex('#3a7a3a') : hex('#2a5a2a')); }
  // el carro con la mula en la orilla
  { const cx = 14; sombra(cx, 93, 10, 0.3); R.rect(cx - 9, 80, cx + 9, 87, hex('#7a5430')); R.rect(cx - 9, 80, cx + 9, 80, hex('#a07848')); for (let k = 0; k < 5; k++) R.disco(cx - 6 + k * 3, 79, 2, k % 2 ? hex('#a8a090') : hex('#8a8478')); R.disco(cx + 2, 88, 4, K); R.disco(cx + 2, 88, 3, hex('#8a6a40')); R.pset(cx + 2, 88, K); }
  // el obrero de la punta lanza dos piedras (sostiene → brazo arriba) y la piedra se hunde con sus burbujas
  const ox = Math.round(tip - 22);
  const conPiedra = (t < T1 + 0.05) || (t > T1 + 0.8 && t < T2 + 0.05);
  const w = act(EL.soldadoAM, ox, SUP - 4, t, { dir: 1, sostiene: conPiedra ? true : undefined, dedo: !conPiedra && ((t > T1 && t < T1 + 0.5) || (t > T2 && t < T2 + 0.5)), sonrisa: t > T2 + 0.6 });
  const piedra = (x, y) => { R.disco(x, y, 3, K); R.disco(x, y, 2.4, hex('#8a8478')); R.pset(x - 1, y - 1, hex('#d0c8b8')); };
  if (conPiedra) piedra(w.mano[0] + 1, w.mano[1] - 2);
  for (const T0 of [T1, T2]) { const v = tramo(t, T0 + 0.05, T0 + 0.35), hund = tramo(t, T0 + 0.35, T0 + 1.3); if (v > 0 && v < 1) piedra(Math.round(lerp(ox + 16, ox + 34, v)), Math.round(lerp(SUP - 22, SUP, v) - Math.sin(v * Math.PI) * 8));
    if (hund > 0 && hund < 1) { const px = Math.round(ox + 34 + hund * 6), py = Math.round(SUP + hund * 34); piedra(px, py); for (let k = 0; k < 4; k++) { const b = ((hund * 2 + k * 0.25) % 1); R.pset(px + (k & 1 ? 2 : -2), Math.round(py - b * (py - SUP)), hex('#c8ecf8')); }
      if (hund < 0.4) for (let k = 0; k < 6; k++) R.pset(ox + 34 + (k - 3) * 2, SUP - Math.round(Math.sin(hund / 0.4 * Math.PI) * (3 + (k % 3) * 2)), hex('#f4fbff')); } }
  act(EL.alejandroAM, 56, SUP - 4, t, { dir: 1, dedo: t > ⟨20.4⟩ && t < ⟨22.0⟩, sonrisa: t > ⟨22.0⟩ });
  act(EL.arquitectoAM, 34, SUP - 4, t, { dir: 1, sostiene: [52, SUP - 16] });
  R.linea(52, SUP - 16, 50, SUP - 3, hex('#c8a070')); R.pset(52, SUP - 17, hex('#e0b440'));
};

// ═══ 5 · TIRO DE CERCA (decorado): siete meses: los días y las noches pasan volando (el sol y la luna cruzan el cielo, las
//     antorchas), el dique crece, las flechas caen al agua y un soldado marca los meses en un poste (1…7) ═══
const P5 = ⟨24.5⟩, P6 = ⟨30.1⟩, DIA = (P6 - P5) / 7;
const p5 = (t) => {
  const f = (t - P5) / DIA, fase = ((f % 1) + 1) % 1, noche = lim(-Math.sin(fase * Math.PI * 2) * 1.8 + 0.15);
  const g = T.tiro(R, t, { camara: 'cerca', dique: lerp(0.3, 0.86, tramo(t, P5, P6 - 0.2)) });
  if (noche > 0) { T.tinte(R, 0, 179, [16, 20, 56], 0.62 * noche); for (let k = 0; k < 40; k++) { const x = Math.round(hs(k, 1, 60) * 240) + 26, y = Math.round(hs(k, 2, 60) * 30) + 4; if ((x < 176 && y < 22) || dit(x, y) > noche) continue; R.pset(x, y, Math.sin(t * 5 + k) > 0 ? hex('#ffffff') : hex('#9aa8d8')); } }
  // el sol de día y la luna de noche recorren el arco del cielo (por encima de la ciudad)
  R.recorte([0, 0, 319, 40]);
  { const u = fase < 0.5 ? fase / 0.5 : (fase - 0.5) / 0.5, x = Math.round(lerp(30, 262, u)), y = Math.round(40 - Math.sin(u * Math.PI) * 16);
    if (fase < 0.5) { R.disco(x, y, 6, hex('#fff0b0')); R.disco(x, y, 4, hex('#fffbe8')); } else { R.disco(x, y, 5, hex('#e8ecf4')); R.disco(x + 2, y - 1, 4, mez(hex('#4a5a8a'), hex('#e8ecf4'), 0.1 + 0.1 * Math.floor(f))); R.pset(x - 2, y + 1, hex('#b8c0d0')); } }
  R.recorte(null);
  if (noche > 0.3) { for (let k = 0; k < 9; k++) { const x = 44 + k * 32 + (k % 2) * 4, fl = Math.sin(t * 17 + k * 3) > 0; R.pset(x, 54, fl ? hex('#ffd860') : hex('#ff9a3a')); R.pset(x, 53, hex('#fff0a0')); if (dit(x, 55) < noche) R.pset(x + 1, 55, hex('#c86a2a')); } const d = g.dique; R.disco(d[0] - 8, d[1] + 4, 2, hex('#ff9a3a')); R.pset(d[0] - 8, d[1] + 1, hex('#fff0a0')); }
  // el poste de los meses: el soldado marca una muesca por cada luna (1…7)
  const n = Math.min(7, Math.max(1, Math.floor(f) + 1)), px = 262;
  sombra(px, 155, 3, 0.35); R.rect(px - 2, 118, px + 2, 154, hex('#7a5430')); R.rect(px + 1, 118, px + 2, 154, hex('#5a3a20')); R.rect(px - 2, 118, px + 2, 118, hex('#a07848'));
  for (let k = 0; k < n; k++) { R.rect(px - 2, 151 - k * 4, px + 1, 151 - k * 4, hex('#f0dcae')); R.pset(px - 2, 152 - k * 4, hex('#3a2414')); }
  R.numero(String(n), px, 112, { centro: true });
  const corta = (f % 1) > 0.75 && (f % 1) < 0.95;
  act(EL.soldadoAM, 240, 154, t, { dir: 1, dedo: corta, sonrisa: n === 7 });
  act(EL.arquitectoAM, 74, 154, t, { dir: 1, dedo: Math.sin(t * 1.7) > 0.5, sorpresa: t > P6 - 0.8 });
  T.e_tiroDelante(R, t, { camara: 'cerca' });
};

// ═══ 6 · AL PIE DE LA MURALLA (fondo local): de lado: el dique llega a la base de la muralla y la torre de asedio forrada de
//     pieles rueda hasta ella empujada por dos soldados; las flechas se clavan en las pieles o caen al agua ═══
const fPie = capaBuf(() => {
  cieloG(0, 104, HX('#4a88cc #63a0da #82b6e2 #a8cce8 #d4e4ea'), 22);
  sol(52, 30, 6, hex('#fff4c8'), hex('#fffdf0'), hex('#f6f0d4'));
  for (let x = 0; x < 200; x++) { const top = 96 + Math.round(Math.sin(x * 0.06) * 2 + Math.sin(x * 0.2)); for (let y = top; y < 105; y++) R.pset(x, y, tono(HX('#7a8a6a #94a07a #b0b48a'), 2 - (y - top) * 0.25 + hs(x, y, 23) * 0.6, x, y)); }
  for (const [x, w] of [[30, 4], [44, 3], [58, 4], [74, 3], [96, 4]]) { R.poligono([[x - w, 101], [x, 96], [x + w, 101]], hex('#e8dcc4')); R.linea(x, 96, x + w, 101, hex('#b8a888')); }
  cieloG(104, 179, HX('#9cc8e0 #6aa6cc #4a88b8 #346c9c #24507a'), 24);
  muroTiro(214, 319, 54, 132, [[206, 30, 40]], 7);
  for (let x = 214; x < 320; x += 16) { R.disco(x + 6, 60, 2.4, K); R.disco(x + 6, 60, 1.8, hex('#a83a2a')); R.pset(x + 5, 59, hex('#f8e8b0')); }
  for (let y = 133; y < 160; y++) for (let x = 206; x < 320; x++) { const sy = 132 - (y - 132) * 1.4; if (sy < 54 || dit(x, y) > 0.5 - (y - 133) * 0.015) continue; R.pset(x, y, mez(R.pget(x + Math.round(Math.sin(y * 0.9) * 2), Math.round(sy)), hex('#2a5070'), 0.55)); }
});
const P7 = ⟨34.0⟩, LLEGA = ⟨32.5⟩;
const p6 = (t) => {
  R.copiar(fPie());
  nubes(t, [[20, 28, 16, 1.2], [120, 44, 20, 0.8], [190, 22, 12, 1.9]], HX('#b8c8d8 #e6eef4 #fbfdfe'));
  aves(t, 3, 30, 80, hex('#f4f6f8'), 8, 6);
  rizos(t, 105, 179, 0, 319, 50, hex('#8ac0dc'), hex('#e8f6fc'), 6);
  // el dique: la corona de tierra y la cara de piedras, que llega hasta el pie de la muralla
  const tip = lerp(150, 206, suave(tramo(t, P6, LLEGA - 0.2)));
  for (let y = 126; y < 152; y++) { const xe = Math.round(tip + Math.max(0, y - 131) * 0.8); for (let x = 0; x <= Math.min(319, xe); x++) { let c; if (y < 131) c = tono(HX('#6a4a2a #8a6438 #a8804a #c09a62'), 2 + (y === 126 ? 1 : 0) + (hs(x >> 1, y, 25) - 0.5) * 1.4, x, y); else { const cx = Math.floor(x / 6 + (Math.floor(y / 4) & 1) * 0.5), cy = Math.floor(y / 4), borde = (x + (Math.floor(y / 4) & 1) * 3) % 6 === 0 || y % 4 === 0; c = tono(HX('#3a3a3a #5a5850 #7a786c #9a988a #bab6a6'), borde ? 0.4 : 1.6 + hs(cx, cy, 26) * 1.6 - (y - 131) * 0.04, x, y); } R.pset(x, y, c); } }
  for (let x = 0; x <= tip + 16; x++) if (Math.sin(t * 2.4 + x * 0.3) > -0.2) R.pset(x, 151 + Math.round(Math.sin(t * 2 + x * 0.2) * 0.7), hex('#e8f6fc'));
  // la torre de asedio: armazón de vigas, pieles cosidas, pisos, el puente levadizo cerrado arriba y las ruedas
  const u = suave(tramo(t, P6 + 0.1, LLEGA)), golpe = t > LLEGA && t < LLEGA + 0.35 ? Math.round(Math.sin(t * 60) * 1.2) : 0, tx = Math.round(lerp(26, 172, u)) + golpe, base = 126;
  sombra(tx + 17, base + 1, 18, 0.35);
  for (let y = 50; y < base - 4; y++) { const inset = Math.round((base - 4 - y) * 0.06); for (let x = tx + inset; x <= tx + 34 - inset; x++) { const piel = Math.floor((y - 50) / 9) % 2 === 0 ? 2.2 : 1.6, est = (x - tx) % 9 === 0 || (y - 50) % 18 === 0; let v = est ? 0.2 : piel + (hs(x >> 1, y >> 2, 27) - 0.5) * 0.8 + (x < tx + 6 ? 0.7 : x > tx + 28 ? -0.6 : 0); if (!est && ((x + y) % 5 === 0) && (y - 50) % 9 === 1) v = 0.8; R.pset(x, y, tono(HX('#3a2414 #7a5430 #a8804a #c8a070 #e0c494'), v, x, y)); } }
  R.rect(tx + 28, 58, tx + 33, 76, hex('#5a3a22')); R.rect(tx + 29, 59, tx + 32, 75, hex('#8a6438')); R.linea(tx + 29, 62, tx + 32, 62, hex('#3a2414')); R.linea(tx + 29, 70, tx + 32, 70, hex('#3a2414'));
  R.rect(tx + 10, 84, tx + 14, 87, K); R.rect(tx + 10, 102, tx + 14, 105, K);
  for (let i = 0; i < 6; i++) R.pset(tx + 17 + i, 45 + Math.round(Math.sin(t * 7 + i) * 0.8), hex('#c83a2a')); R.linea(tx + 17, 44, tx + 17, 50, hex('#3a2414'));
  R.rect(tx - 1, base - 5, tx + 35, base - 3, hex('#3a2414'));
  for (const wx of [tx + 7, tx + 27]) { R.disco(wx, base - 4, 5, K); R.disco(wx, base - 4, 4, hex('#7a5430')); for (let k = 0; k < 6; k++) { const a = t * -6 * (u < 1 ? 1 : 0) + k * Math.PI / 3; R.linea(wx, base - 4, Math.round(wx + Math.cos(a) * 3), Math.round(base - 4 + Math.sin(a) * 3), hex('#3a2414')); } R.pset(wx, base - 4, hex('#c8a070')); }
  // las flechas: unas se clavan en las pieles, otras caen al agua (nunca a la gente)
  const clavadas = [[0.6, 10, 70], [1.1, 22, 92], [1.6, 6, 108], [2.3, 18, 60], [2.9, 26, 98]];
  for (const [d, dx, y] of clavadas) { const ta = P6 + d; if (t < ta - 0.3) continue; const v = tramo(t, ta - 0.3, ta), sx = 250, sy = 50, ex = (t < ta ? tx : tx) + dx, ex2 = Math.round(lerp(sx, ex, v)), ey = Math.round(lerp(sy, y, v)); if (v < 1) R.linea(ex2, ey, ex2 + 3, ey - 1, hex('#5a3a22')); else { R.linea(ex, y, ex + 4, y - 1, hex('#5a3a22')); R.pset(ex + 4, y - 1, hex('#e8e0d0')); R.pset(ex + 5, y - 2, hex('#e8e0d0')); } }
  for (let k = 0; k < 4; k++) { const per = 1.3, v = ((t + k * 0.33) % per) / per, x = Math.round(lerp(240, 120 + k * 18, v)), y = Math.round(lerp(52, 160, v)); if (y < 152) R.linea(x, y, x + 3, y - 2, hex('#5a3a22')); else if (y < 158) { R.pset(x, 152, hex('#ffffff')); R.pset(x - 1, 151, hex('#e8f6fc')); R.pset(x + 1, 151, hex('#e8f6fc')); } }
  // los dos soldados que empujan (las manos en la torre)
  for (const [k, dx] of [[0, -18], [1, -36]]) act(EL.soldadoAM, tx + dx, base, t, { dir: 1, anda: u > 0 && u < 1, sostiene: [tx + dx + 16, base - 16 - k * 2], sonrisa: t > LLEGA + 0.4 });
  if (t > LLEGA && t < LLEGA + 0.9) { const v = tramo(t, LLEGA, LLEGA + 0.9); for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI, r = 4 + v * 12; if (dit(k, Math.round(v * 9)) < 1 - v) R.disco(Math.round(tx + 34 + Math.cos(a) * r * 0.5), Math.round(base - 2 - Math.sin(a) * r * 0.6), 2 - v, hex('#d8c8a8')); } }
};

// ═══ 7 · TIRO GENERAL (decorado): la flota, el ariete, la brecha en «breach» y la bandera de Macedonia en «falls»; en la
//     loma, Ptolomeo señala la flota, todos se sorprenden y Alejandro levanta los brazos ═══
const P8 = ⟨40.5⟩, BRECHA = ⟨38.14⟩, CAIDA = ⟨39.44⟩;
const p7 = (t) => {
  const br = t < ⟨37.5⟩ ? lerp(0, 0.45, suave(tramo(t, P7 + 0.1, ⟨37.4⟩))) : t < BRECHA ? lerp(0.45, 0.5, tramo(t, ⟨37.5⟩, BRECHA)) : t < CAIDA ? lerp(0.5, 0.98, tramo(t, BRECHA, CAIDA)) : 1;
  T.tiro(R, t, { dique: 1, brecha: br });
  act(EL.ptolomeoAM, 30, 166, t, { dir: 1, dedo: t > ⟨34.3⟩ && t < ⟨36.6⟩, sorpresa: t > BRECHA && t < CAIDA, sonrisa: t > CAIDA });
  act(EL.alejandroAM, 60, 166, t, { dir: 1, sorpresa: t > BRECHA && t < CAIDA, brazos: t > CAIDA + 0.1, sonrisa: t > CAIDA });
  act(EL.hefestionAM, 86, 166, t, { dir: 1, sorpresa: t > BRECHA && t < CAIDA, sonrisa: t > CAIDA, dedo: t > ⟨36.6⟩ && t < BRECHA });
  T.e_tiroDelante(R, t, {});
};

// ═══ 8 · PAUSA · EL ESTUDIO (decorado, cámara general): Atom entra con la bandeja de arena y agua, la deja en la mesa y en
//     «that stone road» la pizarra enseña el dique de tiza con su órbita; en «still there today» mira a cámara ═══
const P9 = ⟨45.3⟩;
const pizTiro = (t) => (R2, tt, r) => { const [x0, y0, x1, y1] = r, W = x1 - x0, Hh = y1 - y0, X = (u) => Math.round(x0 + u * W), Y = (v) => Math.round(y0 + v * Hh), tiza = hex('#e8ece4'), tizaS = hex('#b8c4b8');
  for (let i = 0; i <= 40; i++) { const v = i / 40; R.pset(X(0.18 + Math.sin(v * 5) * 0.03), Y(0.08 + v * 0.84), tiza); R.pset(X(0.17 + Math.sin(v * 5) * 0.03), Y(0.08 + v * 0.84), tizaS); }
  for (let a = 0; a < 6.28; a += 0.12) R.pset(X(0.72 + Math.cos(a) * 0.1), Y(0.5 + Math.sin(a) * 0.17), tiza);
  for (let k = 0; k < 7; k++) { const a = k / 7 * 6.28; R.pset(X(0.72 + Math.cos(a) * 0.1), Y(0.5 + Math.sin(a) * 0.17) - 1, tiza); }
  for (let k = 0; k < 3; k++) for (let i = 0; i < 8; i++) R.pset(X(0.9) + i - 4 + (i > 3 ? 0 : 0), Y(0.25 + k * 0.25) + Math.round(Math.sin(i) * 1), tizaS);
  const u = suave(tramo(tt, ⟨41.9⟩, ⟨42.6⟩)); for (let i = 0; i < Math.round(u * 30); i++) { const v = i / 30, x = X(0.2 + v * 0.42), y = Y(0.5); R.pset(x, y - 1, tiza); R.pset(x, y, tiza); R.pset(x, y + 1, (i & 1) ? tiza : tizaS); } };
let gEst = null;
const bandejita = (x, y) => { R.rect(x - 9, y - 4, x + 9, y, hex('#5a3a1c')); R.rect(x - 8, y - 3, x + 8, y - 1, hex('#3a84a4')); R.rect(x - 8, y - 3, x - 4, y - 1, hex('#dcb87a')); R.pset(x + 4, y - 2, hex('#8a8478')); R.pset(x + 1, y - 3, hex('#d8f2fa')); R.rect(x - 9, y, x + 9, y, hex('#3a2210')); };
const p8 = (t) => {
  const g = T.estudio(R, t, { pizarra: pizTiro(t) }); gEst = g;
  const [mx0, my0, mx1, my1] = g.mesa, s = g.suelo ?? 160, mesaY = my1;
  const u = suave(tramo(t, P8 + 0.1, ⟨42.0⟩)), ax = lerp(g.puerta ? g.puerta[0] + 6 : 20, (mx0 + mx1) / 2 + 30, u), deja = ⟨42.3⟩;
  const pose = t < deja ? (u < 1 ? 'camina' : 'sostiene') : t > ⟨43.3⟩ ? 'senala' : 'quieto';
  const a = T.AT.atom(R, ax, s, t, { dir: t > ⟨43.3⟩ ? -1 : 1, pose: u > 0 && u < 1 ? 'camina' : pose, cara: t > ⟨43.3⟩ ? 'sonrisa' : 'normal' });
  if (t < deja) bandejita(Math.round(a.mano[0] + 4), Math.round(a.mano[1] + 1));
  else bandejita(Math.round((mx0 + mx1) / 2 + 18), Math.round(mesaY));
  // la órbita alrededor del dique de tiza
  if (g.pizarra) { const [x0, y0, x1, y1] = g.pizarra, v = tramo(t, ⟨42.3⟩, ⟨43.0⟩); if (v > 0) T.AT.anillo(R, Math.round(x0 + (x1 - x0) * 0.41), Math.round(y0 + (y1 - y0) * 0.5), Math.round((x1 - x0) * 0.26), 7, t, v); }
  T.estudioDelante(R, t, {});
};

// ═══ 9 · LA ISLA DESDE EL CIELO (fondo local): vista de pájaro: las olas llegan del mar abierto, rodean la isla y detrás
//     queda un triángulo de agua en calma donde la arena flota y se posa; Atom vuela y traza su órbita en «behind it» ═══
const ICX = 236, ICY = 102, IR = 24;
const costaA = (y) => 58 + Math.sin(y * 0.07) * 5 + Math.sin(y * 0.19) * 2;
const calma = (x, y) => x < ICX - 8 && x > costaA(y) && Math.abs(y - ICY) < (IR - 4) * (0.35 + 0.65 * (x - costaA(y)) / (ICX - costaA(y)));
const fAerea = capaBuf(() => {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const c0 = costaA(y), d = x - c0; let c;
    if (d < 0) { const campo = (Math.floor((x + Math.sin(y * 0.1) * 4) / 14) + Math.floor(y / 12)) % 4; c = tono([HX('#6a8a3a #7a9a46 #8aac52'), HX('#a8944a #bca45a #cab46a'), HX('#5a7a32 #6a8a3e #7c9c4a'), HX('#8aa04a #9ab056 #acc062')][campo], 1 + ((x + y * 2) % 4 === 0 ? -0.8 : 0) + (hs(x >> 1, y >> 1, 28) - 0.5), x, y); if (d > -7) c = tono(HX('#d8c494 #e8d6a8 #f2e4bc'), 1 + hs(x, y, 29), x, y); }
    else { const prof = lim(d / 120); c = tono(HX('#8ad8d0 #5ac0c8 #3aa0bc #2a84ac #22689a #1a5488'), 0.4 + prof * 4.2 + (hs(x >> 2, y >> 2, 30) - 0.5) * 0.5, x, y); if (calma(x, y)) c = mez(c, hex('#a8e8dc'), 0.3); }
    const di = Math.hypot(x - ICX, (y - ICY) * 1.05); if (di < IR + 3) c = di > IR ? (dit(x, y) < 0.6 ? hex('#f0fafc') : hex('#9adce8')) : di > IR - 4 ? tono(HX('#4a4440 #6a625a #8a8278'), 1 + hs(x, y, 31) * 1.5, x, y) : di > IR - 7 ? tono(HX('#c0aa84 #dcc8a0 #f2e6c8'), 1 + (Math.floor(Math.atan2(y - ICY, x - ICX) * 6) % 2), x, y) : tono(HX('#a8603a #c87a4a #e0d0b0 #f0e6d0'), ((Math.floor((x - ICX) / 4) + Math.floor((y - ICY) / 3)) & 1 ? 2 : 1) + hs(x >> 2, y >> 2, 32) * 1.3, x, y);
    R.pset(x, y, c); }
  for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28, x = Math.round(ICX + Math.cos(a) * (IR - 5)), y = Math.round(ICY + Math.sin(a) * (IR - 5)); R.rect(x - 1, y - 1, x + 1, y + 1, hex('#f8f0dc')); R.pset(x + 1, y + 1, hex('#a8946c')); }
  R.rect(ICX + 2, ICY - 4, ICX + 8, ICY + 2, hex('#e0b440')); R.rect(ICX + 3, ICY - 3, ICX + 7, ICY + 1, hex('#f8e08a'));
  // en tierra: casas, árboles, el camino y el campamento
  for (let k = 0; k < 30; k++) { const y = Math.round(hs(k, 2, 33) * 176), x = Math.round(hs(k, 1, 33) * (costaA(y) - 12)); if (x < 2 || (x < 176 && y < 24)) continue; if (k % 3) { R.disco(x, y, 2, hex('#2e5226')); R.pset(x - 1, y - 1, hex('#4a7a3a')); R.pset(x + 2, y + 2, hex('#3a4a2a')); } else { R.rect(x - 2, y - 2, x + 2, y + 1, hex('#f0e8d8')); R.rect(x - 2, y + 2, x + 2, y + 2, hex('#6a5a3a')); R.pset(x + 2, y - 2, hex('#c83a2a')); } }
  for (let y = 0; y < 180; y++) { const x = Math.round(costaA(y) - 18 + Math.sin(y * 0.05) * 6); R.pset(x, y, hex('#d8c49a')); R.pset(x + 1, y, hex('#c8b088')); }
});
const P10 = ⟨49.6⟩;
const p9 = (t) => {
  R.copiar(fAerea());
  // la lengua de arena que empieza a formarse en la calma, y los granos que se posan
  const ar = 0.12 + 0.25 * tramo(t, P9, P10);
  for (let y = ICY - 14; y <= ICY + 14; y++) { const c0 = costaA(y), L = (ICX - c0) * ar, w = 14 * (1 - Math.abs(y - ICY) / 14); for (let x = Math.round(c0); x < c0 + L * (w / 14); x++) if (dit(x, y) < 0.75) R.pset(x, y, hex('#e8d8a8')); }
  for (let k = 0; k < 26; k++) { const v = ((t * 0.25 + hs(k, 1, 34)) % 1), sy = ICY + (hs(k, 2, 34) - 0.5) * 2 * IR * (1 - v * 0.7), x = Math.round(ICX - 10 - v * (ICX - 80)), y = Math.round(lerp(sy, ICY, v * 0.6)); if (calma(x, y)) R.pset(x, y, (k & 1) ? hex('#f4e6b8') : hex('#d8c08a')); }
  // las crestas de las olas: llegan desde la derecha, se cortan en la isla y no entran en la calma; se doblan en sus bordes
  for (let k = 0; k < 9; k++) { const cx = 330 - ((t * 26 + k * 34) % 300);
    for (let y = 2; y < 178; y++) { const c0 = costaA(y); if (cx < c0 + 2) continue; const di = Math.hypot(cx - ICX, (y - ICY) * 1.05); if (di < IR + 2) continue;
      let x = cx; if (cx < ICX) { const w = (IR - 4) * (0.35 + 0.65 * (cx - c0) / (ICX - c0)), dd = Math.abs(y - ICY) - w; if (dd < 0) continue; if (dd < 10) x += Math.round((10 - dd) * 0.8); }
      if ((x > 262 && y < 50) || (x < 176 && y < 24)) continue;
      if (dit(x, y) < 0.85) { R.pset(x, y, hex('#f4fcff')); R.pset(x + 1, y, hex('#b8e8f4')); R.pset(x + 2, y, hex('#5aa8cc')); } } }
  // la espuma de la orilla y dos barcas que pasan (vistas desde arriba, con sus remos)
  for (let y = 0; y < 180; y++) if (Math.sin(t * 2 + y * 0.3) > 0) R.pset(Math.round(costaA(y) + 1), y, hex('#f4fcff'));
  for (const [k, y0] of [[0, 150], [1, 40]]) { const x = Math.round(k ? 300 - ((t * 10) % 140) : 120 + ((t * 8) % 120)), y = y0 + k * 4; if (x > 262 && y < 50) continue; R.rect(x - 6, y - 1, x + 6, y + 1, hex('#6a4426')); R.rect(x - 5, y, x + 5, y, hex('#a07848')); for (let i = -4; i <= 4; i += 2) { const p = Math.sin(t * 6 + i) > 0 ? 1 : 0; R.pset(x + i, y - 2 - p, hex('#c8a070')); R.pset(x + i, y + 2 + p, hex('#c8a070')); } }
  // Atom vuela sobre la calma y traza su órbita alrededor de ella
  const v = suave(tramo(t, P9, ⟨47.6⟩)); T.AT.luciernaga(R, lerp(300, 150, v), lerp(150, 62, v) + Math.sin(t * 3) * 2, t, { dir: -1, cara: t > ⟨48.8⟩ ? 'sonrisa' : 'normal' });
  const o = tramo(t, ⟨48.7⟩, ⟨49.4⟩); if (o > 0) T.AT.anillo(R, 150, ICY, 74, 22, t, o);
};

// ═══ 10 · LA MESA DEL ESTUDIO (decorado, cámara mesa) con c_maquetaTiro: Atom echa la piedra en la bandeja en «rock», las
//     olas llegan desde la derecha y detrás de la piedra crece la lengua de arena («a sandbank») ═══
const P11 = ⟨56.6⟩, SUELTA = ⟨51.2⟩, ENTRA = ⟨51.66⟩;
const p10 = (t) => {
  T.estudio(R, t, { camara: 'mesa' });
  const pz = t < ENTRA - 0.35 ? 0 : 0.7 + 0.3 * tramo(t, ENTRA - 0.35, ENTRA + 0.6);
  T.c_maquetaTiro(R, 165, 120, t, { piedra: pz, arena: 0.75 * suave(tramo(t, ⟨52.4⟩, ⟨56.3⟩)) });
  const pose = t < SUELTA ? 'sostiene' : t < ⟨52.6⟩ ? 'senala' : t < ⟨55.0⟩ ? 'piensa' : 'senala';
  const a = T.AT.atom(R, 236, 150, t, { s: 2, dir: -1, pose, cara: t > ⟨53.0⟩ && t < ⟨55.0⟩ ? 'sorpresa' : t > ⟨55.0⟩ ? 'sonrisa' : 'normal' });
  const roca = (x, y) => { R.disco(x, y, 5, K); R.disco(x, y, 4.2, hex('#7a7468')); R.disco(x - 1, y - 1, 2.4, hex('#a8a090')); R.pset(x - 2, y - 2, hex('#e0d8c8')); };
  if (t < SUELTA) roca(Math.round(a.mano[0] - 2), Math.round(a.mano[1] - 4));
  else if (pz === 0) { const v = tramo(t, SUELTA, ENTRA - 0.35); roca(Math.round(lerp(a.mano[0] - 2, 179, v)), Math.round(lerp(a.mano[1] - 4, 94, v) - Math.sin(v * Math.PI) * 18)); }
};

// ═══ 11 · EL CORTE BAJO EL AGUA (fondo local): la costa a la izquierda, la isla con su muralla a la derecha y, entre las
//     dos, el BANCO DE ARENA a uno o dos metros (la regla con sus marcas 1 y 2); las piedras caen y el dique se levanta
//     justo encima («right on top of it»); luego la arena sube a los lados ═══
const S11 = 74, BANCO = 96;
const bancoY = (x) => BANCO + Math.pow(Math.abs(x - 168) / 112, 2.2) * 62;
const fSeccion = capaBuf(() => {
  cieloG(0, S11, HX('#4a88cc #63a0da #82b6e2 #a8cce8 #d4e4ea'), 35);
  cieloG(S11 + 1, 179, HX('#6ab8d0 #4aa0c4 #3488b2 #2a6e9a #205680 #1a4468'), 36);
  for (let k = 0; k < 6; k++) { const x0 = 70 + k * 40; for (let y = S11 + 1; y < 150; y++) { const x = Math.round(x0 + (y - S11) * 0.4); for (let i = 0; i < 4; i++) if (dit(x + i, y) < 0.2 * (1 - (y - S11) / 76)) R.pset(x + i, y, hex('#9adcec')); } }
  // el fondo y el banco de arena con sus capas
  for (let x = 0; x < 320; x++) { const top = Math.round(Math.min(178, bancoY(x))); for (let y = top; y < 180; y++) { const capa = Math.floor((y - top + Math.sin(x * 0.05) * 2) / 5) % 2; R.pset(x, y, tono(HX('#9a845a #b89e70 #d0b888 #e4cea0'), 2.2 - capa * 0.7 - (y - top) * 0.02 + (hs(x >> 1, y >> 1, 37) - 0.5) * 0.7, x, y)); } }
  // la costa (izquierda) y la isla de roca con su muralla (derecha)
  for (let y = 60; y < 180; y++) { const xe = y < S11 ? 30 - (S11 - y) * 0.2 : 30 + (y - S11) * 0.45; for (let x = 0; x < xe; x++) R.pset(x, y, y < 63 ? tono(HX('#5a7a32 #7a9a42 #9ab858'), 1 + hs(x, y, 38), x, y) : tono(HX('#6a5a3a #8a7448 #a88e5e'), 1.4 + (hs(x >> 1, y >> 1, 39) - 0.5) * 1.4 - (y > S11 ? 0.4 : 0), x, y)); }
  for (let y = 58; y < 180; y++) { const xs = y < S11 ? 268 + (S11 - y) * 0.2 : 268 - (y - S11) * 0.35; for (let x = Math.round(xs); x < 320; x++) R.pset(x, y, tono(HX('#3a3632 #5a544c #7a7268 #9a9286'), 1.6 + (hs(x >> 1, y >> 1, 40) - 0.5) * 1.8 - (y > S11 ? 0.5 : 0), x, y)); }
  sillares(274, 48, 319, 58, HX('#8a765a #b8a27c #d0bc94 #e2d0aa #f2e6c8'), { fila: 3, ancho: 7, k: 41 }); almenas(274, 319, 48, 2, hex('#d0bc94'), hex('#f2e6c8'));
  sillares(278, 42, 290, 58, HX('#8a765a #c0aa84 #dcc8a0 #f2e6c8'), { fila: 3, ancho: 5, k: 42 }); almenas(278, 290, 42, 2, hex('#c8b48c'), hex('#f2e6c8'));
  // la regla: de la superficie al lomo del banco, con sus marcas
  R.rect(167, S11 - 6, 168, BANCO, hex('#e8d8b0')); R.pset(169, S11 - 6, hex('#c83a2a'));
  for (const y of [Math.round((S11 + BANCO) / 2), BANCO]) R.rect(165, y, 170, y, hex('#c83a2a'));
  for (let k = 0; k < 10; k++) { const x = 40 + k * 26, b = Math.round(bancoY(x)) + 1; if (b > 176) continue; for (let j = 0; j < 6; j++) R.pset(x + (j & 1), b - j, hex('#3a7a3a')); }
});
const P12 = ⟨63.0⟩;
const p11 = (t) => {
  R.copiar(fSeccion());
  nubes(t, [[30, 30, 16, 1.2], [140, 46, 12, 2], [210, 26, 18, 0.9]], HX('#b8c8d8 #e6eef4 #fbfdfe'));
  aves(t, 3, 30, 66, hex('#f4f6f8'), 8, 7);
  for (let x = 0; x < 320; x++) if (Math.sin(t * 2.4 + x * 0.3) > -0.1) R.pset(x, S11 + Math.round(Math.sin(t * 2 + x * 0.12) * 0.7), hex('#d8f2fa'));
  // la arena que sigue subiendo a los lados (las capas nuevas sobre el banco)
  const sube = tramo(t, ⟨61.5⟩, P12 + 0.3);
  if (sube > 0) for (let x = 30; x < 270; x++) { const b = bancoY(x), nt = b - sube * Math.max(0, (b - BANCO)) * 0.35 - sube * 3; for (let y = Math.round(nt); y < b; y++) if (dit(x, y) < 0.85) R.pset(x, y, tono(HX('#e4cea0 #f0dcb0'), hs(x, y, 43) * 1.5, x, y)); }
  for (let k = 0; k < 30; k++) { const v = ((t * 0.4 + hs(k, 1, 44)) % 1), x = 40 + Math.round(hs(k, 2, 44) * 220), y = Math.round(S11 + 4 + v * (bancoY(x) - S11 - 6)); R.pset(x, y, (k & 1) ? hex('#f4e6b8') : hex('#d8c08a')); }
  // las piedras caen y el dique crece de la costa a la isla, encima del banco
  const tip = lerp(32, 270, suave(tramo(t, ⟨57.3⟩, ⟨61.0⟩)));
  for (let x = 28; x < tip; x++) { const b = Math.round(bancoY(x)), top = S11 - 5; for (let y = top; y < b; y++) { const cx = Math.floor(x / 6 + (Math.floor(y / 4) & 1) * 0.5), cy = Math.floor(y / 4), borde = (x + (Math.floor(y / 4) & 1) * 3) % 6 === 0 || y % 4 === 0; let c = y < S11 - 1 ? tono(HX('#6a4a2a #8a6438 #a8804a'), 1.4 + hs(x >> 1, y, 45), x, y) : tono(HX('#3a3a3a #5a5850 #7a786c #9a988a #bab6a6'), borde ? 0.4 : 1.6 + hs(cx, cy, 46) * 1.6, x, y); if (y > S11 && dit(x, y) < 0.4) c = mez(c, hex('#2a6a8a'), 0.3); R.pset(x, y, c); } }
  for (let k = 0; k < 3; k++) { const v = ((t * 1.4 + k / 3) % 1), x = Math.round(tip + 4 + k * 3), y = Math.round(S11 - 20 + v * (bancoY(tip) - S11 + 18)); if (tip > 268) continue; R.disco(x, y, 2.4, hex('#7a786c')); R.pset(x - 1, y - 1, hex('#bab6a6')); if (y > S11) R.pset(x + 2, y - 4, hex('#c8ecf8')); }
  R.numero('1', 178, Math.round((S11 + BANCO) / 2) + 4, {}); R.numero('2', 178, BANCO + 4, {});
  // peces que pasan y Atom que vuela y señala el banco
  for (let k = 0; k < 4; k++) { const d = k % 2 ? 1 : -1, x = d > 0 ? ((k * 80 + t * 13) % 360) - 20 : 340 - ((k * 71 + t * 10) % 360), y = 104 + k * 8; if (y > bancoY(x) - 4) continue; const c = HX('#e8a040 #d8d8e0')[k % 2]; R.rect(x - 2, y, x + 2, y + 1, c); R.pset(x - 3 * d, y, c); R.pset(x + d, y, K); }
  const v = suave(tramo(t, P11, ⟨59.0⟩)); T.AT.luciernaga(R, lerp(110, Math.min(250, tip), tramo(t, ⟨59.0⟩, ⟨61.0⟩) * 0.8 + v * 0.2), lerp(36, 50, v) + Math.sin(t * 3) * 2, t, { dir: 1, cara: t > ⟨59.8⟩ ? 'sonrisa' : 'normal' });
};

// ═══ 12 · FUNDIDO A TIRO HOY (decorado, general): desde el dique, la ciudad de hoy se extiende a los dos lados (la arena
//     que se acumula siglo tras siglo) hasta unir la isla con la costa; la barra del año corre de −332 a 2026 ═══
const P13 = ⟨70.1⟩, CRECE0 = ⟨63.4⟩, CRECE1 = ⟨68.9⟩;
const bAnt = R.nuevo(), bHoy = R.nuevo();
const segD = (x, y) => { const ax = 112, ay = 146, bx = 200, by = 114, vx = bx - ax, vy = by - ay, u = lim(((x - ax) * vx + (y - ay) * vy) / (vx * vx + vy * vy)); return Math.hypot(x - ax - u * vx, y - ay - u * vy); };
const p12 = (t) => {
  const u = suave(tramo(t, CRECE0, CRECE1)), rad = lerp(-6, 260, u);
  if (u < 1) { const prev = R.usar(bAnt); T.tiro(R, t, { dique: 1, brecha: 1 }); T.e_tiroDelante(R, t, {}); R.usar(prev); }
  { const prev = R.usar(bHoy); T.tiro(R, t, { epoca: 'hoy' }); T.e_tiroDelante(R, t, { epoca: 'hoy' }); R.usar(prev); }
  const B = R.buf;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x; B[i] = (u >= 1 || segD(x, y) + hs(x >> 2, y >> 2, 47) * 14 < rad) ? bHoy[i] : bAnt[i]; }
  if (u > 0 && u < 1) for (let k = 0; k < 40; k++) { const a = k / 40 * 6.28, x = Math.round(156 + Math.cos(a) * rad * 0.9), y = Math.round(130 + Math.sin(a) * rad * 0.5); if (x > 0 && x < 320 && y > 22 && y < 180 && !(x > 262 && y < 50)) R.pset(x, y, hex('#fff6c8')); }
  // la pareja que sube al mirador y señala la península
  const w = suave(tramo(t, ⟨67.6⟩, ⟨69.4⟩));
  if (w > 0) { act(EL.senor30, lerp(-24, 40, w), 166, t, { dir: 1, anda: w < 1, dedo: w >= 1 }); act(EL.senora30, lerp(-44, 62, w), 166, t, { dir: 1, anda: w < 1, sonrisa: w >= 1 }); }
};

// ═══ 13 · TIRO HOY DE CERCA (decorado): el paseo marítimo; la gente pasea y, bajo la calle, en el corte, los sillares del
//     dique de Alejandro se encienden en «walking on Alexander's work»; Atom guiña el ojo ═══
const p13 = (t) => {
  T.tiro(R, t, { epoca: 'hoy', camara: 'cerca' });
  // el brillo que recorre los sillares del corte, bajo los pies de la gente
  const b = tramo(t, ⟨74.2⟩, ⟨76.6⟩);
  if (b > 0) tintar(0, 168, 319, 179, hex('#ffd860'), (x, y) => { const d = Math.abs(x - b * 380 + 30); return d < 60 ? 0.5 * (1 - d / 60) + 0.15 : 0.15; });
  const u1 = tramo(t, P13 - 0.3, E.duracion), u2 = tramo(t, P13 + 0.6, E.duracion);
  act(EL.senora30, lerp(30, 150, u1), 150, t, { dir: 1, anda: true });
  act(EL.ninaParqueAM, lerp(60, 196, u1), 150, t, { dir: 1, anda: true, sonrisa: true });
  act(EL.turista, lerp(300, 196, u2), 160, t, { dir: -1, anda: t < ⟨75.0⟩, sorpresa: t > ⟨75.4⟩, dedo: t > ⟨74.3⟩ && t < ⟨75.4⟩ });
  const ax = lerp(-20, 110, suave(tramo(t, P13, ⟨73.6⟩)));
  T.AT.atom(R, ax, 164, t, { dir: 1, pose: ax < 110 ? 'camina' : t > ⟨74.2⟩ ? 'senala' : 'quieto', cara: t > ⟨75.9⟩ ? 'guino' : t > ⟨74.2⟩ ? 'sonrisa' : 'normal' });
  T.e_tiroDelante(R, t, { epoca: 'hoy', camara: 'cerca' });
};

const año = (t) => (t < P12 ? -332 : t < P13 ? Math.round(lerp(-332, 2026, suave(tramo(t, CRECE0, CRECE1)))) : 2026);
const efectos = [[1.6, 'pasos'], [⟨6.05⟩, 'brillo'], [P2 + 0.2, 'ola'], [⟨11.55⟩, 'toc'], [⟨12.1⟩, 'pop'], [CAE, 'chof'],
  [T1 + 0.35, 'chof'], [T2 + 0.35, 'chof'], [P5 + 0.6, 'viento'], [P5 + DIA * 3.85, 'golpecito'], [P5 + DIA * 6.85, 'golpecito'],
  [P6 + 0.3, 'carro'], [LLEGA, 'toc'], [P7 + 0.4, 'ola'], [⟨37.6⟩, 'golpecito'], [BRECHA, 'avalancha'], [CAIDA + 0.1, 'publico'],
  [⟨41.0⟩, 'pasos'], [⟨42.3⟩, 'toc'], [P9 + 0.4, 'ola'], [ENTRA, 'chof'], [⟨57.6⟩, 'chof'], [⟨59.9⟩, 'chof'], [⟨62.0⟩, 'burbujas'],
  [CRECE0 + 0.2, 'whoosh'], [CRECE1, 'brillo'], [⟨74.3⟩, 'brillo']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13]], { cartela: '332', efectos, año });
''')

E['am-tiro'] = (E['am-tiro'][0], E['am-tiro'][1], _conv('am-tiro', E['am-tiro'][2]))


# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
E['am-egipto'] = ('Egipto', '''// AM-EGIPTO (frases 19–20), 332–331 a. C., sin cartela. Once planos:
// 1. el pilono de Menfis: Alejandro entra por el patio; la gente le recibe con palmas y pétalos en «welcomed» y el disco
//    alado brilla en «liberator» (fondo local);
// 2. desde la colina, el puerto natural con Faros enfrente: Alejandro lo señala en «harbor», el arquitecto desenrolla el
//    papiro con la cuadrícula en «found» y en «Alexandria» la ciudad fantasma de oro se dibuja en la llanura (fondo local);
// 3. egipto costa general: el soldado traza el plano con harina; el arquitecto enseña el cesto sin tiza en «chalk» (X);
// 4. egipto costa cerca: GAG «La harina»: Atom dibuja su propio plano, los pájaros bajan en «swooped» y se lo comen; se
//    queda con el saco vacío en «plan»;
// 5. al atardecer, el adivino levanta los brazos en «good sign» y aparece el puerto futuro (el faro, los barcos de grano
//    de todo el mundo) en «feed» (fondo local);
// 6. mapaRuta cerca sobre Alejandría: la ruta llega a la ciudad en «keep this city», Atom la rodea y en «ends» deja la
//    ficha dorada del carro (ESTADO: la ficha del carro en Alejandría antes de tiempo);
// 7. el borde del desierto: Ptolomeo y Hefestión no entienden nada («baffles»); Alejandro se va con el guía y los
//    camellos en «He heads» (fondo local);
// 8. la cresta: días y noches que pasan sobre la caravana en silueta; en «Siwa», el verde del oasis en el horizonte
//    (fondo local);
// 9. egipto siwa general: la cantimplora vacía («water almost gone») y la lluvia que los salva («rain»);
// 10. el santuario de Amón: el sacerdote saluda a Alejandro con los brazos en «greets» y la luz le cae encima en «son of
//     the god Amun» (fondo local);
// 11. egipto siwa cerca: Alejandro sale del templo y baja los escalones sin decir nada; Hefestión pregunta (?); el
//     sacerdote se asoma a la puerta.''', HELP + r'''
// ── piezas de Egipto ──
// el camello de lado (x: centro del cuerpo, suelo: los pies; d: hacia dónde mira; o.s escala; o.anda; o.carga; o.sil: silueta)
const camello = (x, suelo, d, t, o = {}) => {
  const s = o.s ?? 1, c = o.c ?? hex('#c89a5a'), cS = o.sil ? c : mez(c, K, 0.28), cL = o.sil ? c : mez(c, hex('#fff0d0'), 0.35), fase = o.anda ? t * 7 + (o.k ?? 0) : 0;
  if (!o.sil) sombra(x, suelo + 1, Math.round(11 * s), 0.3);
  const by = suelo - 15 * s;
  for (const [px, f, cc] of [[-7, 0, cS], [6, 1.6, cS], [-5, 3.1, c], [8, 4.7, c]]) { const sw = o.anda ? Math.sin(fase + f) * 2.2 * s : 0, x0 = x + px * s * d, xk = x0 + sw * 0.6 * d, x1 = x0 + sw * d;
    R.linea(Math.round(x0), Math.round(by + 3 * s), Math.round(xk), Math.round(suelo - 6 * s), cc); R.linea(Math.round(xk), Math.round(suelo - 6 * s), Math.round(x1), suelo, cc);
    if (s > 1.1) { R.linea(Math.round(x0) + 1, Math.round(by + 3 * s), Math.round(xk) + 1, Math.round(suelo - 6 * s), cc); R.linea(Math.round(xk) + 1, Math.round(suelo - 6 * s), Math.round(x1) + 1, suelo, cc); }
    if (!o.sil) { R.pset(Math.round(x1), suelo, K); R.pset(Math.round(x1) + d, suelo, K); } }
  const rx = 10 * s, ry = 4.5 * s;
  for (let j = -Math.ceil(ry + 6 * s); j <= Math.ceil(ry); j++) for (let i = -Math.ceil(rx); i <= Math.ceil(rx); i++) {
    const enC = (i / rx) ** 2 + (j / ry) ** 2 <= 1, hx = (i * d + 1.5 * s) / (6 * s), hy = (j + 3 * s) / (6.5 * s), enJ = j < 0 && hx * hx + hy * hy <= 1;
    if (!enC && !enJ) continue; let cc = j > ry * 0.35 ? cS : (j < -ry * 0.2 && !enC) || j < -ry * 0.75 ? cL : c; if (!o.sil && (i * 3 + j * 5) % 11 === 0 && j > -2) cc = mez(cc, K, 0.12); R.pset(Math.round(x + i), Math.round(by + j), cc); }
  R.linea(Math.round(x - 10 * s * d), Math.round(by - 1), Math.round(x - 11 * s * d), Math.round(by + 4 * s), cS);
  for (let k = 0; k < 3; k++) R.linea(Math.round(x + (8 + k * 0.7) * s * d), Math.round(by - s + k), Math.round(x + (13 + k * 0.7) * s * d), Math.round(by - 10 * s + k), k === 0 ? cL : c);
  const hx0 = x + 15 * s * d, hy0 = by - 10 * s; for (let j = -2 * s; j <= 2 * s; j++) for (let i = -3.5 * s; i <= 3.5 * s; i++) if ((i / (3.5 * s)) ** 2 + (j / (2 * s)) ** 2 <= 1) R.pset(Math.round(hx0 + i), Math.round(hy0 + j), j > 0 ? cS : c);
  if (!o.sil) { R.pset(Math.round(hx0 + s * d), Math.round(hy0 - s), K); R.pset(Math.round(hx0 + 3.5 * s * d), Math.round(hy0 + s), mez(c, K, 0.5)); }
  R.pset(Math.round(hx0 - 2 * s * d), Math.round(hy0 - 2 * s - 1), cS);
  if (o.carga && !o.sil) { for (let i = -5 * s; i <= 4 * s; i++) for (let j = 0; j < 2 * s; j++) R.pset(Math.round(x + i), Math.round(by - 8.5 * s + j + Math.abs(i + 1.5 * s * d) * 0.3), (Math.floor(i / 2) & 1) ? hex('#c83a2a') : hex('#e0b440'));
    for (const sx of [-1, 1]) { R.rect(Math.round(x + sx * 6 * s - 2 * s), Math.round(by - 3 * s), Math.round(x + sx * 6 * s + 2 * s), Math.round(by + 2 * s), hex('#a8844a')); R.rect(Math.round(x + sx * 6 * s - 2 * s), Math.round(by - 3 * s), Math.round(x + sx * 6 * s + 2 * s), Math.round(by - 3 * s), hex('#d0aa6a')); R.pset(Math.round(x + sx * 6 * s), Math.round(by - 1), hex('#6a4a2a')); } }
};
// un saquito de harina en la mano (x, y: el puño, arriba); lleno 0–1; boca 'abajo' = del revés
const saquito = (x, y, lleno, boca) => { const h = Math.round(3 + lleno * 4), c = hex('#d8c8a0'), cS = hex('#a8946c');
  if (boca === 'abajo') { R.rect(x - 3, y - h, x + 3, y, c); R.rect(x + 2, y - h, x + 3, y, cS); R.rect(x - 3, y - h, x + 3, y - h, K); R.pset(x - 4, y - h + 1, K); R.pset(x + 4, y - h + 1, K); R.rect(x - 2, y + 1, x + 2, y + 1, hex('#5a4a30')); R.pset(x, y - h - 1, hex('#c83a2a')); }
  else { R.rect(x - 3, y + 1, x + 3, y + 1 + h, c); R.rect(x + 2, y + 1, x + 3, y + 1 + h, cS); R.rect(x - 3, y + 1 + h, x + 3, y + 1 + h, K); R.pset(x - 4, y + 2, K); R.pset(x + 4, y + 2, K); R.pset(x, y, hex('#c83a2a')); if (lleno > 0.1) R.rect(x - 2, y + 1, x + 2, y + 1, hex('#f6f2e8')); } };
const atomS = (x, s, t, o) => { sombra(Math.round(x), s + 1, Math.round(5 * (o.s ?? 1)), 0.32); return T.AT.atom(R, x, s, t, o); };

// ═══ 1 · EL PILONO DE MENFIS (fondo local): el cielo de la mañana, el desierto y la pirámide escalonada en la bruma, el
//     obelisco con su punta de oro, el pilono pintado (gola de colores, frisos, el disco alado sobre la puerta), los mástiles
//     con sus banderolas, el patio enlosado en perspectiva y dos esfinges ═══
const VPX = 218, VPY = 96;
const fPilono = capaBuf(() => {
  cieloG(0, 106, HX('#4f88cc #6a9cd6 #8ab2de #b0c8e2 #d8d8d4 #f0dcbc'), 21);
  sol(40, 60, 5, hex('#fff4c8'), hex('#fffdf0'), hex('#f6ecd0'));
  for (let x = 0; x < 320; x++) { const top = 100 + Math.round(Math.sin(x * 0.04) * 2); for (let y = top; y < 116; y++) R.pset(x, y, tono(HX('#d0bc98 #dcc8a6 #e6d4b2 #eedcbc'), 1.4 + (y - top) * 0.12 + (hs(x >> 2, y, 22) - 0.5) * 0.8, x, y)); }
  for (let k = 0; k < 6; k++) { const y0 = 102 - Math.round((k + 1) * 5), y1 = 102 - k * 5, ww = Math.round(26 - k * 3.6); for (let y = y0; y < y1; y++) for (let x = 72 - ww; x <= 72 + ww; x++) R.pset(x, y, x > 72 + ww * 0.4 ? hex('#c4b08c') : y === y0 ? hex('#f0e2c2') : tono(HX('#d6c29e #e2d0ae'), hs(x >> 1, y, 23) * 1.5, x, y)); }
  R.poligono([[98, 104], [110, 92], [122, 104]], hex('#e0cca8')); R.poligono([[110, 92], [122, 104], [110, 104]], hex('#c8b48e'));
  for (const [x, a, k] of [[18, 12, 1], [30, 15, 2], [134, 11, 3], [300, 13, 4], [312, 10, 5]]) palmera(x, 112, a, 0, k, { sombra: false });
  // el pilono: dos torres en talud con la gola pintada, las ranuras de los mástiles, los frisos de símbolos
  const torre = (x0, x1, top, base, k0) => { const inc = 6;
    for (let y = top; y <= base; y++) { const u = (y - top) / (base - top), a = Math.round(x0 + inc * (1 - u)), b = Math.round(x1 - inc * (1 - u));
      for (let x = a; x <= b; x++) { const fila = Math.floor((y - top) / 6), q = x + fila * 5 + 200, jun = (y - top) % 6 === 5 || q % 11 === 0; let v = 2.2 + (hs(Math.floor(q / 11), fila, 24 + k0) - 0.5) * 0.8; if (x < a + 2) v += 0.9; if (x > b - 3) v -= 0.8; if (jun) v -= 0.6; if (y > base - 10) v -= (y - (base - 10)) * 0.06; R.pset(x, y, tono(HX('#a8916c #c4ad86 #d8c49c #e6d4b0 #f2e6c8'), v, x, y)); } }
    for (let x = x0 - 2; x <= x1 + 2; x++) for (let j = 0; j < 6; j++) R.pset(x, top - 6 + j, j === 0 ? hex('#f6ecd4') : j < 4 ? ((Math.floor(x / 3) % 3 === 0) ? hex('#3a6aa8') : (Math.floor(x / 3) % 3 === 1) ? hex('#c84a3a') : hex('#e0b440')) : j === 4 ? hex('#f2e6c8') : hex('#9a845e'));
    for (let y = top + 8; y < base - 6; y += 20) for (let x = x0 + 9; x < x1 - 8; x += 10) { const s = (Math.floor(y / 20) + Math.floor(x / 10)) % 3, cc = HX('#c84a3a #3a6aa8 #c8962a')[s];
      if (s === 0) { R.disco(x + 3, y + 4, 3, mez(cc, hex('#d8c49c'), 0.35)); R.pset(x + 2, y + 3, hex('#f0dca0')); }
      else if (s === 1) { for (let i = 0; i < 7; i++) R.pset(x + i, y + 3 + ((i & 1) ? 1 : 0), mez(cc, hex('#d8c49c'), 0.3)); for (let i = 0; i < 7; i++) R.pset(x + i, y + 6 + ((i & 1) ? 0 : 1), mez(cc, hex('#d8c49c'), 0.3)); }
      else { R.linea(x + 3, y + 8, x + 3, y + 3, mez(hex('#4a8a4a'), hex('#d8c49c'), 0.3)); R.linea(x + 3, y + 3, x, y, mez(cc, hex('#d8c49c'), 0.3)); R.linea(x + 3, y + 3, x + 6, y, mez(cc, hex('#d8c49c'), 0.3)); R.pset(x + 3, y + 1, mez(cc, hex('#d8c49c'), 0.3)); } }
    for (const yb of [top + 2, base - 14]) for (let x = x0 + 2; x <= x1 - 2; x++) R.pset(x, yb, (x & 2) ? hex('#3a6aa8') : hex('#c84a3a'));
    R.linea(x0 + inc - 1, top, x0 - 1, base, hex('#f6ecd4')); R.linea(x1 - inc + 1, top, x1 + 1, base, hex('#8a765a')); };
  // la puerta entre las torres: su gola, el disco alado, la penumbra de dentro y las hojas de bronce abiertas
  for (let y = 74; y <= 128; y++) for (let x = 200; x <= 236; x++) R.pset(x, y, tono(HX('#b49e78 #ccb690 #dcc8a2 #ead8b6'), 2 + (hs(x >> 2, y >> 2, 25) - 0.5) * 0.8 - (x > 232 ? 0.8 : 0), x, y));
  for (let x = 198; x <= 238; x++) for (let j = 0; j < 5; j++) R.pset(x, 70 + j, j === 0 ? hex('#f6ecd4') : j < 4 ? ((Math.floor(x / 3) & 1) ? hex('#3a6aa8') : hex('#e0b440')) : hex('#9a845e'));
  R.disco(218, 80, 3.2, hex('#e0b440')); R.pset(217, 79, hex('#fff0b0')); for (const s of [-1, 1]) for (let i = 4; i < 15; i++) { R.pset(218 + s * i, 80 - (i < 9 ? 1 : 0), hex('#3a7aa8')); R.pset(218 + s * i, 81, hex('#4a9a6a')); if (i < 12) R.pset(218 + s * i, 82, hex('#2a5a88')); }
  for (let y = 88; y <= 128; y++) for (let x = 208; x <= 228; x++) R.pset(x, y, tono(HX('#1a1420 #2a2028 #3a2e30'), (y - 88) / 40 * 1.6 + (x < 212 ? 0.5 : 0), x, y));
  R.rect(206, 88, 207, 128, hex('#7a5a2a')); R.rect(229, 88, 231, 128, hex('#a87a3a')); R.rect(230, 88, 231, 128, hex('#c8963a'));
  torre(148, 202, 56, 128, 0); torre(234, 288, 56, 128, 1);
  for (const x of [156, 192, 244, 280]) { R.rect(x, x === 280 ? 48 : 40, x + 1, 128, hex('#5a3a1c')); R.pset(x, x === 280 ? 48 : 40, hex('#e0b440')); R.rect(x - 1, 126, x + 2, 128, hex('#4a3020')); }
  // el obelisco con su punta de oro y su sombra larga
  for (let y = 46; y <= 132; y++) { const w = 3 + Math.round((y - 46) / 86 * 2); for (let x = 127 - w; x <= 127 + w; x++) R.pset(x, y, x > 127 + w - 2 ? hex('#a08a64') : x < 127 - w + 2 ? hex('#f2e6c8') : tono(HX('#c4ae88 #d8c49c'), hs(x, y >> 2, 26) * 1.6, x, y)); if (y % 9 === 0) R.pset(127, y, hex('#8a6a3a')); }
  R.poligono([[124, 46], [127, 40], [130, 46]], hex('#e0b440')); R.poligono([[127, 40], [130, 46], [127, 46]], hex('#b8823a'));
  // el patio enlosado en perspectiva, con juntas que convergen en la puerta
  for (let y = 116; y < 180; y++) for (let x = 0; x < 320; x++) { const p = (y - VPY) / (180 - VPY), fila = Math.floor(Math.log(Math.max(1, y - VPY)) * 6), jy = Math.floor(Math.log(Math.max(1, y + 1 - VPY)) * 6) !== fila, cxl = (x - VPX) / Math.max(1, (y - VPY)), col = Math.floor(cxl * 3.2), jx = Math.floor((x + 1 - VPX) / Math.max(1, (y - VPY)) * 3.2) !== col;
    let v = 2 + (hs(col, fila, 27) - 0.5) * 0.9 + p * 0.4; if (jy || jx) v = 0.6; if (hs(x, y, 28) < 0.03) v -= 0.6; R.pset(x, y, tono(HX('#9a8462 #b8a07a #ccb690 #dcc8a2 #ecdcbc'), v, x, y)); }
  for (let x = 140; x < 296; x++) { for (let j = 0; j < 3; j++) R.pset(x, 129 + j, mez(R.pget(x, 129 + j), K, 0.25 - j * 0.07)); }
  // dos esfinges echadas a los lados del patio
  const esfinge = (x, b, d) => { R.rect(x - 9, b - 4, x + 9, b, hex('#c8b08a')); R.rect(x - 9, b - 1, x + 9, b, hex('#a8906a')); R.rect(x + d * 6, b - 10, x + d * 10, b - 4, hex('#d8c49c')); R.rect(x + d * 6, b - 11, x + d * 10, b - 10, hex('#3a6aa8')); R.pset(x + d * 9, b - 8, K); R.rect(x - 9 * d - (d > 0 ? 0 : 0), b - 5, x - 7 * d, b - 4, hex('#b89a74')); R.rect(x - 11, b + 1, x + 11, b + 2, hex('#8a765a')); sombra(x + 2, b + 3, 11, 0.25); };
  esfinge(44, 138, 1); esfinge(306, 140, -1);
  // las sombras largas del obelisco, de los mástiles y de las esfinges (el sol bajo, a la izquierda)
  const sombraL = (x, y, L, w) => { for (let k = 0; k < L; k++) { const xx = x + k, yy = y + Math.round(k * 0.16), ww = w * (1 - k / L * 0.4); for (let j = 0; j <= ww; j++) if (dit(xx, yy + j) < 0.75) R.pset(xx, yy + j, mez(R.pget(xx, yy + j), hex('#5a4030'), 0.32)); } };
  sombraL(130, 132, 80, 3); for (const x of [158, 194, 246, 282]) sombraL(x + 2, 129, 34, 1); sombraL(54, 139, 22, 3);
  // pétalos y hojas de palma caídos en las losas
  for (let k = 0; k < 70; k++) { const x = Math.round(hs(k, 1, 55) * 318), y = 142 + Math.round(hs(k, 2, 55) * 36); R.pset(x, y, HX('#f08aa8 #fff0f4 #f8d040 #6a9a3a')[k % 4]); }
});
const Q2 = ⟨5.9⟩;
const q1 = (t) => {
  R.copiar(fPilono());
  nubes(t, [[30, 26, 16, 1.1], [160, 38, 12, 1.8], [240, 22, 18, 0.7]], HX('#c8d0dc #eef2f6 #fdfeff'));
  aves(t, 4, 30, 70, hex('#3a3040'), 8, 21);
  // las banderolas: rojas y doradas, que ondean
  for (const x of [156, 192, 244, 280]) { const top = x === 280 ? 48 : 40, d = x === 280 ? -1 : 1; for (let i = 1; i <= 10; i++) for (let j = 0; j < 3 - (i > 7 ? 1 : 0); j++) R.pset(x + 1 + d * i, top + 1 + j + Math.round(Math.sin(t * 6 + i * 0.6 + x) * i / 10 * 1.5), j === 0 ? hex('#e0b440') : hex('#c83a2a')); }
  // la gente al pie del pilono: palmas que se agitan (más en «welcomed»)
  const viva = t > ⟨4.12⟩;
  for (let k = 0; k < 22; k++) { const x = k < 11 ? 60 + k * 7 + Math.round(hs(k, 1, 51) * 3) : 244 + (k - 11) * 7, y = 136 + (k & 1) * 4; if (x > 140 && x < 296) { if (y < 140) continue; } persona(x, y, t, k, { palma: k % 2 === 0, brazos: viva || k % 4 === 1, anda: false }); }
  // las palmeras de delante que se mecen
  palmera(8, 184, 50, t, 7); palmera(312, 186, 46, t, 8);
  // Alejandro entra por el patio con Hefestión y un soldado; la egipcia le ofrece un loto; el escriba levanta los brazos
  const u = suave(tramo(t, 0, ⟨2.6⟩)), mv = u > 0 && u < 1;
  act(EL.soldadoAM, lerp(-70, 40, u), 174, t, { dir: 1, anda: mv, sonrisa: viva });
  act(EL.hefestionAM, lerp(-46, 70, u), 174, t, { dir: 1, anda: mv, sonrisa: viva });
  act(EL.alejandroAM, lerp(-20, 104, u), 174, t, { dir: 1, anda: mv, sonrisa: t > ⟨3.0⟩, brazos: t > ⟨4.86⟩ });
  const eg = act(EL.egipcia, 190, 174, t, { dir: -1, sostiene: true, sonrisa: true });
  { const [hx, hy] = eg.mano; R.linea(hx, hy, hx, hy - 6, hex('#4a8a3a')); R.pset(hx - 1, hy - 7, hex('#f0a0c0')); R.pset(hx + 1, hy - 7, hex('#f0a0c0')); R.pset(hx, hy - 8, hex('#fff0f4')); R.pset(hx, hy - 7, hex('#e0b440')); }
  act(EL.escriba1, 222, 174, t, { dir: -1, brazos: viva, sorpresa: t < ⟨4.12⟩ && t > ⟨2.5⟩ });
  act(EL.egipcia, 252, 174, t, { dir: -1, brazos: viva && t > ⟨4.4⟩, sonrisa: true });
  // los pétalos que caen desde «welcomed»
  if (viva) for (let k = 0; k < 34; k++) { const v = ((t - ⟨4.12⟩) * 0.5 + hs(k, 1, 52) * 0.7), x = Math.round(60 + hs(k, 2, 52) * 220 + Math.sin(t * 3 + k) * 4), y = Math.round(54 + v * 120); if (y > 172 || v < 0) continue; R.pset(x, y, HX('#f08aa8 #fff0f4 #f8d040 #e86a6a')[k % 4]); if (k % 3 === 0) R.pset(x + 1, y, hex('#f8c8d8')); }
  // el disco alado brilla en «liberator»
  const b = tramo(t, ⟨4.86⟩, ⟨5.9⟩); if (b > 0) for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28 + t, r = 5 + b * 10; R.pset(Math.round(218 + Math.cos(a) * r), Math.round(80 + Math.sin(a) * r * 0.6), hex('#fff6c8')); }
};

// ═══ 2 · EL PUERTO NATURAL DESDE LA COLINA (fondo local): el mar, la isla de Faros larga y baja, el puerto en calma, la
//     llanura de arena y caliza con el pueblito de pescadores, y en primer término la colina con hierba y rocas ═══
const orilla2 = (x) => 110 - x * 0.03 + Math.sin(x * 0.05) * 2;
const cerro2 = (y) => y < 158 ? -1 : 112 + (y - 158) / 0.38;
const fBahia = capaBuf(() => {
  cieloG(0, 74, HX('#3f7cc4 #5a94d4 #78acdf #9cc6e8 #c4ddec #e6eef0'), 25);
  sol(206, 32, 5, hex('#fff4c8'), hex('#fffdf0'), hex('#f6f0d4'));
  cieloG(74, 118, HX('#a8d4e8 #82bce0 #5ea2d0 #4a8cc2 #3a78b0'), 26);
  for (let x = 118; x < 312; x++) { const top = 79 - Math.round(Math.sin((x - 118) / 194 * Math.PI) * 3 + hs(x >> 2, 1, 27) * 1.5); for (let y = top; y <= 82; y++) R.pset(x, y, y === top ? hex('#e8dcb8') : tono(HX('#7a7464 #9a907c #c0b090'), 1.6 - (y - top) * 0.35 + hs(x, y, 28) * 0.6, x, y)); R.pset(x, 83, (x & 1) ? hex('#f0f8fc') : hex('#c8e4f0')); }
  for (let k = 0; k < 9; k++) { const x = 130 + k * 20 + Math.round(hs(k, 1, 29) * 8); R.disco(x, 77, 1.5, hex('#5a7a3a')); R.pset(x, 76, hex('#7a9a4a')); }
  for (let x = 56; x < 84; x++) { const top = 80 - Math.round(Math.sin((x - 56) / 28 * Math.PI) * 2); for (let y = top; y <= 82; y++) R.pset(x, y, tono(HX('#7a7464 #9a907c'), 1 - (y - top) * 0.3 + hs(x, y, 30), x, y)); R.pset(x, 83, hex('#e0f0f8')); }
  for (let x = 0; x < 320; x++) { const o0 = Math.round(orilla2(x)); for (let y = o0 - 2; y < o0; y++) R.pset(x, y, mez(R.pget(x, y), hex('#9ad8e0'), 0.5)); for (let y = o0; y < 180; y++) { let c = tono(HX('#c0a882 #d0ba92 #dec8a2 #eadab6 #f2e4c4'), 2.6 - (y - o0) * 0.012 + (hs(x >> 2, y >> 1, 31) - 0.5) * 1.4, x, y); if (y < o0 + 2) c = hex('#f4ead0'); R.pset(x, y, c); } }
  // manchas de caliza y de arena más oscura, dunas bajas con su sombra, la laguna con juncos, un palmeral y la pista
  for (let y = 100; y < 180; y++) for (let x = 0; x < 320; x++) { if (y < orilla2(x) + 3) continue; const n = Math.sin(x * 0.045 + Math.sin(y * 0.11) * 2) + Math.sin(y * 0.21 + x * 0.013) * 0.8 + (hs(x >> 4, y >> 3, 37) - 0.5) * 0.8;
    if (n > 0.95 && dit(x, y) < 0.7) R.pset(x, y, mez(R.pget(x, y), hex('#a88a62'), 0.28)); else if (n < -1.1 && dit(x, y) < 0.6) R.pset(x, y, mez(R.pget(x, y), hex('#fff4dc'), 0.35));
    const du = Math.sin(x * 0.07 - y * 0.4); if (du > 0.92 && y > 124) R.pset(x, y, mez(R.pget(x, y), hex('#9a7a52'), 0.3)); }
  for (let y = 128; y < 142; y++) for (let x = 250; x < 318; x++) { const d = ((x - 284) / 32) ** 2 + ((y - 135) / 6) ** 2; if (d < 1) R.pset(x, y, d > 0.8 ? hex('#c8d4a8') : tono(HX('#4a8aa8 #6aa8c0 #8ac4d0'), 1.4 - d + hs(x, y, 38) * 0.5, x, y)); }
  for (let k = 0; k < 22; k++) { const x = 254 + Math.round(hs(k, 1, 39) * 60), y = 131 + Math.round(hs(k, 2, 39) * 9); R.linea(x, y, x + (k % 3) - 1, y - 4, hex('#5a7a32')); R.pset(x + (k % 3) - 1, y - 5, hex('#8a6a3a')); }
  for (const [x, b, a, k] of [[236, 122, 14, 11], [246, 121, 12, 12], [258, 123, 15, 13], [196, 120, 11, 14], [300, 124, 13, 15]]) palmera(x, b, a, 0, k);
  for (let k = 0; k < 60; k++) { const u = k / 60, x = Math.round(lerp(176, 318, u)), y = Math.round(lerp(178, 118, u) + Math.sin(u * 7) * 3); R.pset(x, y, hex('#b89a70')); R.pset(x + 2, y, hex('#c4a67a')); }
  for (let k = 0; k < 60; k++) { const x = Math.round(hs(k, 1, 32) * 320), y = Math.round(orilla2(x) + 4 + hs(k, 2, 32) * 60); R.pset(x, y, hex('#8a9a5a')); R.pset(x + 1, y, hex('#6a7a3a')); if (k % 3 === 0) R.pset(x, y - 1, hex('#aab86a')); }
  for (let k = 0; k < 10; k++) { const x = 40 + k * 8 + Math.round(hs(k, 1, 33) * 3), y = 116 + Math.round(hs(k, 2, 33) * 6), w = 4 + (k % 2); R.rect(x, y - 4, x + w, y, hex('#c89a6a')); R.rect(x + w - 1, y - 4, x + w, y, hex('#9a7048')); R.rect(x, y - 5, x + w, y - 5, hex('#dab084')); R.pset(x + 1, y - 2, hex('#3a2a1a')); }
  for (let x = 2; x < 36; x++) if (x % 4 === 0) { R.linea(x, 117, x, 112, hex('#7a6a4a')); } for (let x = 2; x < 36; x++) if (x % 2) R.pset(x, 113 + (x & 2 ? 1 : 0), hex('#9a8a6a'));
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { const e = cerro2(y); if (y >= 158 && x <= e) { const top = y - 158; let c = top < 3 ? tono(HX('#4a7a2e #6a9a3a #8ab44a'), 1 + hs(x, y, 34) * 1.2, x, y) : tono(HX('#5a6a3a #6e7e46 #88945a #a0a46a'), 1.6 + (hs(x >> 1, y >> 1, 35) - 0.5) * 1.6 - (x > e - 4 ? 1 : 0), x, y); R.pset(x, y, c); } }
  for (let k = 0; k < 7; k++) { const x = 20 + k * 22 + Math.round(hs(k, 1, 36) * 8), y = 170 + Math.round(hs(k, 2, 36) * 8); if (x > cerro2(y) - 3) continue; R.disco(x, y, 3, hex('#8a8478')); R.disco(x - 1, y - 1, 2, hex('#b0a898')); R.pset(x - 1, y - 2, hex('#d8d0c0')); sombra(x + 1, y + 3, 4, 0.25); }
});
const Q3 = ⟨12.9⟩, PUERTO = ⟨7.52⟩, PAPIRO = ⟨9.5⟩, CIUDAD = ⟨11.96⟩;
const q2 = (t) => {
  R.copiar(fBahia());
  nubes(t, [[20, 24, 16, 1.2], [130, 40, 12, 2.1], [250, 50, 14, 1.4]], HX('#b8c8d8 #e6eef4 #fbfdfe'));
  aves(t, 5, 30, 70, hex('#f4f6f8'), 8, 23);
  rizos(t, 76, 110, 0, 319, 60, hex('#d0ecf8'), hex('#ffffff'), 24, (x, y) => y > orilla2(x) - 2 || (y > 75 && y < 84 && x > 116 && x < 314) ? false : !(x > 262 && y < 50));
  for (let x = 0; x < 320; x++) if (Math.sin(t * 2 + x * 0.25) > 0.2) R.pset(x, Math.round(orilla2(x) - 1), hex('#f4fbff'));
  nave(Math.round(20 + ((t * 9) % 300)), 96, 1, t, { s: 0.55, reflejo: false, vela: [hex('#f0e6d0'), hex('#c83a2a')] }); nave(Math.round(300 - ((t * 6) % 300)), 104, -1, t, { s: 0.6, reflejo: false, vela: [hex('#f0e6d0'), hex('#3a6aa8')] });
  for (let k = 0; k < 5; k++) { const u = ((t * 0.4 + k / 5) % 1), x = 66 + Math.sin(u * 5 + k) * 2 + u * 4, y = 110 - u * 16; if (dit(Math.round(x), Math.round(y)) < 0.8 - u * 0.7) R.disco(Math.round(x), Math.round(y), 1 + u, hex('#e8ecf0')); }
  // el burro con su jinete por la pista
  { const u = ((t - Q2) * 0.05 + 0.15) % 1, x = Math.round(lerp(196, 310, u)), y = Math.round(lerp(171, 122, u) + Math.sin(u * 7) * 3) - 1, p = Math.floor(t * 6) % 2; sombra(x, y + 1, 4, 0.25);
    R.rect(x - 3, y - 4, x + 3, y - 2, hex('#7a6a5a')); R.pset(x + 4, y - 5, hex('#7a6a5a')); R.pset(x + 5, y - 5, hex('#7a6a5a')); R.pset(x + 4, y - 6, hex('#5a4a3a')); R.pset(x - 2, y - 1 + p, hex('#5a4a3a')); R.pset(x + 2, y - p, hex('#5a4a3a')); R.pset(x - 2, y, hex('#5a4a3a')); R.pset(x + 2, y, hex('#5a4a3a'));
    persona(x, y - 4, t, 2, { c: hex('#e8dcc4') }); }
  for (let k = 0; k < 24; k++) { const x = 4 + k * 5, b = 159; for (let j = 0; j < 3 + (k % 3); j++) R.pset(x + Math.round(Math.sin(t * 2.2 + k) * j / 3), b - j, j > 2 ? hex('#a8c86a') : hex('#5a8a32')); }
  // «Alexandria»: la ciudad fantasma de oro se dibuja en la llanura (avenidas, cuadrícula y la muralla)
  const g = suave(tramo(t, CIUDAD - 0.1, CIUDAD + 0.7));
  if (g > 0) { const enL = (x, y) => y > orilla2(x) + 3 && y < 180 && x > cerro2(y) + 2, oro = hex('#ffd860'), oroS = hex('#c8962a');
    for (let k = 0; k <= 6; k++) { const y = Math.round(118 + Math.pow(k / 6, 1.5) * 58), x0 = 150 - k * 10, x1 = 300 + k * 4; for (let x = x0; x <= lerp(x0, x1, g); x++) if (enL(x, y) && ((x + k) % 3 !== 0 || k === 3)) R.pset(x, y, k === 3 ? oro : oroS); }
    for (let k = -6; k <= 6; k++) for (let y = 116; y < 180; y++) { const v = (y - 116) / 64; if (v > g * 1.2) break; const x = Math.round(228 + k * (8 + v * 22)); if (enL(x, y) && (y % 3 !== 0 || k === 0)) R.pset(x, y, k === 0 ? oro : oroS); }
    if (g > 0.6) for (let k = 0; k < 14; k++) { const a = t * 2 + k, x = Math.round(160 + hs(k, 1, 53) * 150), y = Math.round(122 + hs(k, 2, 53) * 40); if (enL(x, y) && Math.sin(a * 3) > 0.6) R.pset(x, y - 1, hex('#ffffff')); } }
  // Alejandro señala el puerto; el arquitecto desenrolla el papiro con la cuadrícula; Ptolomeo mira
  act(EL.ptolomeoAM, 12, 160, t, { dir: 1, sonrisa: t > CIUDAD, sorpresa: t > CIUDAD - 0.2 && t < CIUDAD + 0.6 });
  act(EL.alejandroAM, 40, 160, t, { dir: 1, dedo: t > PUERTO - 0.3 && t < ⟨10.4⟩ || t > CIUDAD, sonrisa: t > ⟨8.9⟩ });
  const ar = act(EL.arquitectoAM, 72, 160, t, { dir: 1, sostiene: true, sonrisa: t > PAPIRO + 0.4 });
  { const u = suave(tramo(t, PAPIRO - 0.2, PAPIRO + 0.5)), [hx, hy] = ar.mano, w = Math.round(1 + u * 9), y0 = hy - 3, y1 = hy + 5;
    for (let y = y0; y <= y1; y++) for (let x = hx - w; x <= hx + w; x++) R.pset(x, y, ((x - hx) % 3 === 0 && u > 0.6) || ((y - y0) % 3 === 0 && u > 0.6) ? hex('#a8844a') : hex('#f0e2b8'));
    if (u > 0.6) { R.linea(hx - w + 1, hy + 1, hx + w - 1, hy + 1, hex('#c83a2a')); R.linea(hx, y0 + 1, hx, y1 - 1, hex('#c83a2a')); }
    for (const s of [-1, 1]) { R.rect(hx + s * (w + 1) - 1, y0 - 1, hx + s * (w + 1), y1 + 1, hex('#c8a868')); R.pset(hx + s * (w + 1), y0 - 1, hex('#8a6a3a')); R.pset(hx + s * (w + 1), y1 + 1, hex('#8a6a3a')); } }
};

// ═══ 3 · EGIPTO COSTA GENERAL (decorado): el soldado traza el plano con harina; el arquitecto busca tiza y no hay (X) ═══
const Q4 = ⟨19.6⟩, TIZA = ⟨15.64⟩;
let px3 = null;
const q3 = (t) => {
  const pl = lerp(0.04, 0.8, suave(tramo(t, Q3, Q4 + 0.2)));
  const r = T.egipto(R, t, { encuadre: 'costa', plano: pl, pajaros: 0 });
  // el arquitecto vuelca el cesto de la tiza: vacío (X); Alejandro señala la harina en «barley flour»
  const vuelca = tramo(t, TIZA - 0.5, TIZA);
  act(EL.alejandroAM, 30, 152, t, { dir: 1, dedo: t > ⟨16.7⟩ && t < ⟨17.8⟩ || t > ⟨18.8⟩, sonrisa: t > ⟨18.9⟩, sorpresa: t > TIZA && t < TIZA + 0.8 });
  const ar = act(EL.arquitectoAM, 274, 152, t, { dir: -1, sostiene: true, triste: t > TIZA && t < ⟨17.5⟩, sonrisa: t > ⟨18.9⟩ });
  { const [hx, hy] = ar.mano, inv = vuelca > 0.5; R.rect(hx - 4, hy + (inv ? -5 : 1), hx + 4, hy + (inv ? -1 : 5), hex('#a8844a')); for (let i = -4; i <= 4; i++) R.pset(hx + i, inv ? hy - 1 : hy + 1, i & 1 ? hex('#7a5a2a') : hex('#c8a060')); R.rect(hx - 3, inv ? hy : hy + 1, hx + 3, inv ? hy : hy + 1, hex('#3a2a1a')); }
  if (t > TIZA && t < TIZA + 1.4) R.icono('X', ar.mano[0] - 4, ar.mano[1] - 18, hex('#e84a3a'), K, 1);
  // el soldado que vierte la harina va con la punta del plano
  const p = r.plano && r.plano.punta;
  if (p) { const dx = px3 ? p[0] - px3 : 1; px3 = p[0]; const d = dx < -0.05 ? -1 : 1, sx = p[0] - 7 - d * 6, sy = p[1] + 1;
    const so = act(EL.soldadoAM, sx, sy, t, { dir: d, sostiene: true });
    saquito(so.mano[0], so.mano[1], 0.8);
    for (let j = so.mano[1] + 9; j < sy; j += 2) if (Math.sin(t * 20 + j) > -0.3) R.pset(Math.round(lerp(so.mano[0], p[0], (j - so.mano[1]) / Math.max(1, sy - so.mano[1]))), j, hex('#f6f2e8')); }
  T.egiptoDelante(R, t, { encuadre: 'costa' });
};

// ═══ 4 · EGIPTO COSTA CERCA (decorado) · GAG «La harina»: Atom dibuja su plano con harina, bajan los pájaros, se lo comen
//     y se queda con el saco vacío ═══
const Q5 = ⟨24.7⟩, BAJAN = ⟨20.42⟩, PICAN = ⟨22.1⟩, COMEN = ⟨23.54⟩, VACIO = ⟨24.1⟩;
const gorrion = (x, y, t, k, vuela) => { x = Math.round(x); y = Math.round(y); const c = hex('#8a6a4a'), cS = hex('#5a4030'), cL = hex('#d8c0a0');
  if (vuela) { const up = Math.sin(t * 16 + k) > 0; R.rect(x - 1, y, x + 1, y + 1, c); R.pset(x + 2, y, cS); for (const s of [-1, 1]) { R.pset(x + s * 2, up ? y - 1 : y + 1, cS); R.pset(x + s * 3, up ? y - 2 : y + 2, cS); } return; }
  const pica = Math.sin(t * 14 + k * 2) > 0.3; R.rect(x - 2, y - 3, x + 1, y - 1, c); R.pset(x - 2, y - 3, cS); R.pset(x - 3, y - 2, cS); R.rect(x - 1, y - 1, x + 1, y - 1, cL);
  R.pset(x + 2, pica ? y - 1 : y - 3, c); R.pset(x + 3, pica ? y : y - 3, hex('#e0a040')); R.pset(x + 2, pica ? y - 2 : y - 4, K); R.pset(x - 1, y, K); R.pset(x + 1, y, K); };
const q4 = (t) => {
  const pj = t < BAJAN ? 0 : t < PICAN ? 0.3 * tramo(t, BAJAN, PICAN) : t < COMEN ? 0.3 + 0.55 * tramo(t, PICAN, COMEN) : 0.85 + 0.1 * tramo(t, COMEN, Q5);
  T.egipto(R, t, { encuadre: 'costa', camara: 'cerca', pajaros: pj, saco: false });
  // la línea de harina de Atom: la va echando al andar; luego los gorriones se la comen desde la izquierda
  const L0 = 56, anda = tramo(t, Q4 - 0.1, ⟨20.9⟩), ax = lerp(L0 + 6, 150, suave(anda)), comido = lerp(L0 - 4, 156, tramo(t, PICAN + 0.2, COMEN + 0.1));
  const xf = Math.min(ax - 10, 146);
  for (let x = Math.max(L0, Math.round(comido)); x <= xf; x++) { const y = 155 + Math.round(Math.sin(x * 0.18) * 1.5); R.pset(x, y, hex('#f6f2e8')); R.pset(x, y + 2, mez(R.pget(x, y + 2), K, 0.18)); if ((x & 1) === 0) R.pset(x, y + 1, hex('#e0d8c4')); if ((x % 7) === 0) R.pset(x, y - 1, hex('#f6f2e8')); }
  for (let k = 0; k < 4; k++) { const llega = tramo(t, PICAN - 0.4 + k * 0.12, PICAN + k * 0.12), gx = llega < 1 ? lerp(10 + k * 30, comido + k * 7, llega) : comido + k * 7 + Math.sin(t * 3 + k) * 2, gy = llega < 1 ? lerp(60 + k * 6, 155, llega) : 155;
    if (t < PICAN - 0.4 + k * 0.12) continue; if (t > VACIO + 0.1 && k !== 0) { const sale = tramo(t, VACIO + 0.1 + k * 0.1, VACIO + 0.7 + k * 0.1); gorrion(gx + sale * 60, 155 - sale * 70, t, k, true); continue; }
    if (k === 0 && t > COMEN + 0.2) continue; sombra(gx, 156, 2, 0.25); gorrion(gx, gy, t, k, llega < 1); }
  // Atom: anda vertiendo, se vuelve orgulloso, se sorprende con los pájaros, sacude el saco vacío; un gorrión se le posa en la cabeza
  const S = 162, fin = t > VACIO;
  const pose = anda > 0 && anda < 1 ? 'camina' : 'sostiene', cara = fin ? 'triste' : t > PICAN ? 'sorpresa' : t > ⟨20.9⟩ ? 'sonrisa' : 'normal';
  const a = atomS(ax, S, t, { s: 2, dir: 1, pose, cara });
  const lleno = lerp(1, 0.25, tramo(t, Q4, ⟨20.9⟩)) * (t > COMEN ? 0 : 1) + (t > COMEN ? 0 : 0);
  const sac = t > COMEN ? Math.sin(t * 22) * 2 : 0;
  saquito(Math.round(a.mano[0] + 2), Math.round(a.mano[1] + sac), t > COMEN ? 0 : lleno, t > COMEN ? 'abajo' : undefined);
  if (anda > 0 && anda < 1) for (let j = a.mano[1] + 9; j < 155; j += 2) if (Math.sin(t * 22 + j) > -0.4) R.pset(Math.round(a.mano[0] + 2), j, hex('#f6f2e8'));
  if (t > COMEN && t < VACIO) { R.pset(Math.round(a.mano[0] + 1), Math.round(a.mano[1] + 3 + (t * 30 % 6)), hex('#f6f2e8')); }
  if (fin) { R.icono('?', Math.round(ax + 10), S - 50, hex('#ffe060'), K, 1); const p = tramo(t, VACIO + 0.1, VACIO + 0.5); gorrion(lerp(comido, ax + 1, p), lerp(155, S - 33, p) - Math.sin(p * Math.PI) * 10, t, 0, p < 1); }
  T.egiptoDelante(R, t, { encuadre: 'costa', camara: 'cerca' });
};

// ═══ 5 · LA VISIÓN DEL ADIVINO (fondo local): el atardecer sobre el mar, Faros en silueta, el promontorio de rocas; el
//     adivino levanta los brazos y aparece el puerto futuro: el faro, el dique, los barcos de grano de todo el mundo ═══
const prom5 = (x) => x < 150 ? 150 + Math.round(Math.sin(x * 0.07) * 1.5) : 150 + (x - 150) * 0.5;
const fOcaso = capaBuf(() => {
  cieloG(0, 94, HX('#2e3270 #4a3e86 #7a4e8a #b05e78 #de7e5e #f2a85a #f8d080'), 31);
  R.disco(236, 92, 13, hex('#ffd890')); R.disco(236, 92, 10, hex('#fff0c0'));
  cieloG(95, 179, HX('#f4b870 #d8885e #a8646a #6e4e6e #48405e #34304e'), 32);
  for (let x = 150; x < 308; x++) { const top = 91 - Math.round(Math.sin((x - 150) / 158 * Math.PI) * 2.5 + Math.max(0, Math.sin(x * 0.11) * 2) + hs(x >> 2, 2, 36) * 1.6 + (x > 196 && x < 204 ? 3 : 0)); for (let y = top; y <= 94; y++) R.pset(x, y, y === top ? hex('#8a4a5a') : hex('#4a2e48')); }
  for (let y = 120; y < 180; y++) for (let x = 0; x < 320; x++) { const e = prom5(x); if (y < e) continue; const rim = y - e < 2; R.pset(x, y, rim ? hex('#f0a060') : tono(HX('#1e1626 #2e2030 #44303a #5a4044'), 2.2 - (y - e) * 0.04 + (hs(x >> 2, y >> 1, 33) - 0.5) * 1.4 + (x < 60 ? 0.3 : 0), x, y)); }
  for (let k = 0; k < 10; k++) { const x = 6 + k * 16 + Math.round(hs(k, 1, 34) * 6), y = 156 + Math.round(hs(k, 2, 34) * 18); if (y < prom5(x) + 3) continue; R.disco(x, y, 3 + (k % 2), hex('#3a2a34')); R.pset(x - 2, y - 3, hex('#c87a5a')); R.pset(x - 1, y - 3, hex('#e09a6a')); }
});
const bV = R.nuevo();
const Q6 = ⟨31.6⟩, SENAL = ⟨26.48⟩, VISION = ⟨28.44⟩, MUNDO = ⟨30.3⟩;
const q5 = (t) => {
  R.copiar(fOcaso());
  nubes(t, [[10, 40, 18, 0.8], [150, 30, 14, 1.4], [230, 56, 12, 1]], HX('#7a4a7a #d0786a #f8c088'));
  // el brillo del sol en el agua y las olas
  for (let y = 96; y < 150; y++) { const w = 3 + (y - 96) * 0.25; for (let x = Math.round(236 - w); x <= Math.round(236 + w); x++) if (y < prom5(x) && Math.sin(x * 0.9 + y * 1.7 + t * 4) > 0.55) R.pset(x, y, hex('#fff0c0')); }
  rizos(t, 98, 150, 0, 319, 40, hex('#f8c890'), hex('#fff0d0'), 35, (x, y) => y < prom5(x) - 1);
  // la bandada que se va, muy lejos (los pájaros del plano)
  for (let k = 0; k < 16; k++) { const u = ((t - Q5) * 0.07 + hs(k, 1, 54) * 0.3), x = 150 - u * 120 + hs(k, 2, 54) * 30, y = 70 - u * 30 + hs(k, 3, 54) * 14; if (x < 0 || (x > 14 && x < 176 && y < 24)) continue; ave(x, y, t, k, hex('#2a1e2a')); }
  // la visión: el puerto futuro se va formando con trama desde «feed»
  const v = suave(tramo(t, VISION - 0.2, VISION + 0.9));
  if (v > 0) { const prev = R.usar(bV); bV.set(prev);
    const oro = hex('#ffd860'), mar = (x, y) => y > 95 && y < prom5(x) - 1;
    for (let x = 136; x < 262; x++) { R.pset(x, 99, hex('#5a3a4a')); R.pset(x, 98, hex('#e8a868')); if (x % 9 === 0) { R.rect(x, 95, x + 3, 97, hex('#c8a070')); R.pset(x, 95, hex('#f0d0a0')); } }
    { const lx = 262; R.rect(lx - 6, 78, lx + 6, 94, hex('#f0dcc0')); R.rect(lx + 3, 78, lx + 6, 94, hex('#c8a890')); R.rect(lx - 4, 64, lx + 4, 78, hex('#f4e4c8')); R.rect(lx + 2, 64, lx + 4, 78, hex('#d0b498')); R.rect(lx - 2, 54, lx + 2, 64, hex('#f8ecd4')); R.rect(lx + 1, 54, lx + 2, 64, hex('#d8bca0'));
      for (const yy of [78, 64, 54]) R.rect(lx - 7 + (yy === 78 ? 0 : yy === 64 ? 2 : 4), yy - 1, lx + 7 - (yy === 78 ? 0 : yy === 64 ? 2 : 4), yy, hex('#a88870'));
      const fl = Math.sin(t * 9) > 0 ? 1 : 0; R.disco(lx, 50, 3 + fl, hex('#ffb040')); R.disco(lx, 50, 2, hex('#fff0a0')); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28 + t * 0.6; for (let r = 5; r < 14; r += 2) if (dit(lx + Math.round(Math.cos(a) * r), 50 + Math.round(Math.sin(a) * r * 0.5)) < 0.5 - r / 30) R.pset(lx + Math.round(Math.cos(a) * r), 50 + Math.round(Math.sin(a) * r * 0.5), hex('#fff0b0')); } }
    const flota = [[0, 1, 104, '#f0e6d0', '#c83a2a'], [1, -1, 112, '#f0e6d0', '#3a6aa8'], [2, 1, 122, '#f8f0d8', '#e0b440'], [3, -1, 132, '#f0e6d0', '#2a8a6a']];
    const n = t > MUNDO ? 4 : 2;
    for (let k = 0; k < n; k++) { const [kk, d, y, c1, c2] = flota[k], ent = tramo(t, k < 2 ? VISION : MUNDO - 0.3, (k < 2 ? VISION : MUNDO - 0.3) + 2.2), x = d > 0 ? lerp(120, 196, suave(ent)) : lerp(330, 282, suave(ent)); nave(Math.round(x), y, d, t, { s: 0.55 + kk * 0.06, vela: [hex(c1), hex(c2)], reflejo: true });
      if (ent > 0.3) for (let i = 0; i < 3; i++) R.rect(Math.round(x) - 4 + i * 3, y - 6, Math.round(x) - 3 + i * 3, y - 5, hex('#e0b440')); }
    for (let k = 0; k < 6; k++) { const x = 150 + k * 16, y = 96; R.rect(x, y - 3, x + 3, y, hex('#d8b878')); R.pset(x + 1, y - 3, hex('#f0d8a0')); }
    for (let y = 30; y < 150; y++) for (let x = 120; x < 320; x++) if (dit(x, y) < 0.18 && (x + y + Math.floor(t * 8)) % 13 === 0) R.pset(x, y, mez(R.pget(x, y), oro, 0.5));
    R.usar(prev); const B = R.buf;
    for (let y = 28; y < 150; y++) for (let x = 118; x < 320; x++) { if (y >= prom5(x) - 1) continue; if ((x > 262 && y < 50)) continue; const d0 = Math.hypot((x - 236) / 120, (y - 96) / 70); if (dit(x, y) < v * 1.25 - d0 * 0.35) B[y * 320 + x] = bV[y * 320 + x]; } }
  // el adivino, Alejandro y Ptolomeo en el promontorio
  act(EL.alejandroAM, 26, 152, t, { dir: 1, sorpresa: t > VISION && t < VISION + 0.8, sonrisa: t > VISION + 0.8 });
  act(EL.adivinoAM, 60, 152, t, { dir: 1, dedo: t > ⟨25.4⟩ && t < SENAL, brazos: t > SENAL, sonrisa: t > SENAL });
  act(EL.ptolomeoAM, 94, 152, t, { dir: 1, triste: t < SENAL, sorpresa: t > SENAL && t < VISION + 0.5, sonrisa: t > VISION + 0.5 });
  const b = tramo(t, SENAL, SENAL + 1.2); if (b > 0 && b < 1) for (let k = 0; k < 12; k++) { const a = k / 12 * 6.28, r = 6 + b * 14; R.pset(Math.round(67 + Math.cos(a) * r), Math.round(126 + Math.sin(a) * r * 0.6), hex('#fff6c8')); }
};

// ═══ 6 · MAPARUTA CERCA SOBRE ALEJANDRÍA (decorado, ESTADO: la ruta llega a Alejandría; la ficha dorada del carro) ═══
const Q7 = ⟨36.2⟩, GUARDA = ⟨32.36⟩, TERMINA = ⟨35.36⟩;
let PASO = null;
const q6 = (t) => {
  if (!PASO) { const prev = R.usar(R.nuevo()); PASO = T.mapaRuta(R, 0, { camara: 'cerca', centro: 'alejandria' }).paso; R.usar(prev); }
  const rv = lerp(PASO.gaza ?? 0.2, PASO.alejandria ?? 0.25, suave(tramo(t, Q6 + 0.1, GUARDA)));
  const r = T.mapaRuta(R, t, { camara: 'cerca', centro: 'alejandria', ruta: rv, encendidas: t > GUARDA ? ['alejandria'] : [] });
  const [lx, ly] = r.lugares.alejandria;
  const v = tramo(t, GUARDA + 0.2, GUARDA + 1.0); if (v > 0) T.AT.anillo(R, lx, ly - 1, 16, 7, t, v);
  // Atom llega andando por el mapa, señala la ciudad y deja la ficha dorada en «ends»
  const u = suave(tramo(t, Q6, ⟨33.2⟩)), ax = lerp(lx + 96, lx + 34, u), S = ly + 14;
  const deja = t > TERMINA - 0.1, con = t > ⟨33.9⟩ && !deja;
  const a = atomS(ax, S, t, { s: 2, dir: -1, pose: u > 0 && u < 1 ? 'camina' : con ? 'sostiene' : t > ⟨32.9⟩ && t < ⟨33.9⟩ ? 'senala' : 'quieto', cara: deja ? 'normal' : 'sonrisa' });
  if (con) T.c_ficha(R, Math.round(a.mano[0]), Math.round(a.mano[1] - 4), t, { tipo: 'carro', s: 2 });
  if (deja) { const c = tramo(t, TERMINA - 0.1, TERMINA + 0.15); T.c_ficha(R, Math.round(lerp(a.mano[0], lx + 2, c)), Math.round(lerp(a.mano[1] - 4, ly - 4, c)), t, { tipo: 'carro', s: 2 });
    const b = tramo(t, TERMINA, TERMINA + 0.8); if (b > 0 && b < 1) for (let k = 0; k < 10; k++) { const ang = k / 10 * 6.28, rr = 8 + b * 12; R.pset(Math.round(lx + 2 + Math.cos(ang) * rr), Math.round(ly - 3 + Math.sin(ang) * rr * 0.55), hex('#fff6c8')); } }
};

// ═══ 7 · EL BORDE DEL DESIERTO (fondo local): las últimas palmeras y el pozo de adobe a la izquierda, los campos regados,
//     las dunas que se abren hacia la derecha con las mesetas en la bruma y la pista que se pierde en el horizonte ═══
const fBorde = capaBuf(() => {
  cieloG(0, 100, HX('#5a96d4 #7aaedc #a0c6e4 #c8dce6 #ece0c8'), 41);
  sol(196, 30, 5, hex('#fff8d8'), hex('#ffffff'), hex('#f8f0d8'));
  for (let x = 120; x < 320; x++) { const top = 92 - ((x > 170 && x < 210) || (x > 250 && x < 300) ? 6 : 0) + Math.round(hs(x >> 3, 1, 42) * 1.5); for (let y = top; y < 100; y++) R.pset(x, y, tono(HX('#c8b4a0 #d8c4b0 #e4d4c0'), 1 + (y - top) * 0.2, x, y)); }
  for (let y = 96; y < 180; y++) for (let x = 0; x < 320; x++) { const d1 = 104 + Math.sin(x * 0.03 + 1) * 4, d2 = 122 + Math.sin(x * 0.022 + 2.4) * 8 + Math.sin(x * 0.06) * 2; let c;
    if (y < d1) { if (x >= 120 && y < 100 && R.pget(x, y) !== 0 && y >= 92 - 6) continue; c = tono(HX('#d8c4a8 #e4d2b8 #eedcc4'), 1.2 + (y - 96) * 0.12 + (hs(x >> 2, y, 45) - 0.5) * 0.5, x, y); R.pset(x, y, c); continue; } if (y < d2) { const sl = Math.cos(x * 0.022 + 2.4); c = tono(HX('#d0a878 #e0bc8c #ecd0a4 #f4e0bc'), 1.6 + sl * 0.9 - (y - d1) * 0.03, x, y); }
    else { const rip = Math.sin(x * 0.12 + y * 0.7 + Math.sin(x * 0.03) * 3) > 0.75; c = tono(HX('#c89a64 #dab27a #e8c690 #f2dca8'), 2.2 + (rip ? -0.9 : 0) + (hs(x >> 1, y, 43) - 0.5) * 0.6 - (y - d2) * 0.004, x, y); }
    R.pset(x, y, c); }
  for (let y = 138; y < 168; y++) for (let x = 0; x < 112 - (y - 138) * 0.6; x++) { const surco = (y + Math.round(x * 0.1)) % 4 === 0; R.pset(x, y, surco ? hex('#5a4a2a') : tono(HX('#4a7a2a #5e9036 #78a844'), 1 + hs(x >> 1, y, 44) * 1.5, x, y)); }
  for (let x = 0; x < 120; x++) R.pset(x, 168 - Math.round(x * 0.05), hex('#6aa8c8'));
  for (let k = 0; k < 24; k++) { const x = 150 + k * 7, y = 170 - k * 2.4; if (y < 108) break; R.pset(Math.round(x), Math.round(y), hex('#b08450')); R.pset(Math.round(x) + 2, Math.round(y) + 1, hex('#b08450')); }
  { const x = 90, b = 156; R.rect(x - 8, b - 8, x + 8, b, hex('#a87a4a')); R.rect(x - 8, b - 8, x + 8, b - 7, hex('#c89a64')); R.rect(x + 6, b - 8, x + 8, b, hex('#7a5430')); R.rect(x - 9, b - 22, x - 8, b - 8, hex('#5a3a1c')); R.rect(x + 8, b - 22, x + 9, b - 8, hex('#5a3a1c')); R.rect(x - 9, b - 23, x + 9, b - 22, hex('#7a5430')); sombra(x + 2, b + 1, 10, 0.3); }
});
const Q8 = ⟨41.4⟩, DESCONC = ⟨37.76⟩, SEVA = ⟨39.52⟩;
const q7 = (t) => {
  R.copiar(fBorde());
  nubes(t, [[40, 30, 14, 1.0], [240, 50, 10, 1.6], [130, 58, 18, 0.7], [320, 34, 12, 1.2]], HX('#c8d0dc #eef2f6 #fdfeff'));
  aves(t, 3, 40, 80, hex('#3a3040'), 6, 41);
  for (let y = 100; y < 112; y++) if (Math.sin(t * 5 + y * 1.3) > 0.6) for (let x = 140; x < 320; x += 1) if (dit(x, y) < 0.08) R.pset(x, y, mez(R.pget(x, y), hex('#ffffff'), 0.4));
  { const x = Math.round(290 - (t * 6) % 80); for (let j = 0; j < 22; j++) { const w = 1 + j * 0.25, xx = x + Math.round(Math.sin(t * 8 + j * 0.5) * w); if (dit(xx, 140 - j) < 0.5) R.pset(xx, 140 - j, hex('#e8d4b0')); } }
  palmera(16, 150, 38, t, 1); palmera(46, 146, 30, t, 2); palmera(118, 138, 26, t, 3);
  { const cub = Math.sin(t * 1.5) * 3; R.linea(90, 134, 90, Math.round(140 + cub), hex('#8a7a5a')); R.rect(88, Math.round(140 + cub), 92, Math.round(143 + cub), hex('#7a5430')); }
  const sale = suave(tramo(t, SEVA, Q8 + 0.3)), mv = sale > 0 && sale < 1, dx = sale * 190;
  act(EL.ptolomeoAM, 22, 160, t, { dir: 1, sorpresa: t > DESCONC && t < ⟨38.4⟩, triste: t > SEVA + 0.3, brazos: t > ⟨38.44⟩ && t < ⟨39.4⟩ });
  act(EL.hefestionAM, 48, 160, t, { dir: t > ⟨38.44⟩ && t < ⟨39.2⟩ ? -1 : 1, dedo: t > DESCONC && t < ⟨38.4⟩, sorpresa: t > ⟨39.2⟩ });
  if (t > DESCONC && t < SEVA + 0.8) { R.icono('?', 26, 130, hex('#ffe060'), K, 1); R.icono('?', 52, 128, hex('#ffe060'), K, 1); }
  camello(258 + dx, 160, 1, t, { anda: mv, carga: true, k: 1 }); camello(220 + dx, 160, 1, t, { anda: mv, carga: true, k: 2, c: hex('#b88a50') });
  act(EL.comercianteAM, 180 + dx, 160, t, { dir: 1, anda: mv, sostiene: [196 + Math.round(dx), 148] });
  R.linea(196 + Math.round(dx), 148, 206 + Math.round(dx), 140, hex('#6a4a2a'));
  act(EL.alejandroAM, 118 + dx * 1.05, 160, t, { dir: 1, anda: mv, dedo: t > ⟨39.6⟩ && t < ⟨40.4⟩, sonrisa: t > SEVA });
};

// ═══ 8 · LA CRESTA (fondo local): días y noches sobre las dunas; la caravana en silueta por la cresta, con sus huellas;
//     en «Siwa», el verde del oasis en el horizonte ═══
const Q9 = ⟨45.9⟩, SIWA = ⟨44.06⟩;
const PAL8 = [[0, HX('#4a88cc #6aa0d8 #94bce2 #c8dce8'), HX('#b8844a #d8a868 #ecc88a #f8e0b0')], [0.24, HX('#3a3a7a #a85a7a #e88a5a #f8c870'), HX('#7a4038 #b8684a #e0905a #f0b878')], [0.4, HX('#0c1030 #161a44 #222658 #303466'), HX('#141430 #1e2244 #2a3052 #383e62')],
  [0.62, HX('#0c1030 #161a44 #222658 #303466'), HX('#141430 #1e2244 #2a3052 #383e62')], [0.8, HX('#3a4a8a #8a7aa8 #e8a088 #f8d8a0'), HX('#6a4a5a #a8706a #d8a07a #f0c898')], [0.96, HX('#4a88cc #6aa0d8 #94bce2 #c8dce8'), HX('#b8844a #d8a868 #ecc88a #f8e0b0')]];
const luz8 = (ph) => { let i = 0; while (i < PAL8.length - 2 && ph > PAL8[i + 1][0]) i++; const [a, ca, sa] = PAL8[i], [b, cb, sb] = PAL8[i + 1], u = lim((ph - a) / (b - a)); return [ca.map((c, k) => mez(c, cb[k], u)), sa.map((c, k) => mez(c, sb[k], u))]; };
const cresta8 = (x) => 118 + Math.sin(x * 0.018 + 1) * 9 + Math.sin(x * 0.05) * 2.5;
const q8 = (t) => {
  const ph = tramo(t, Q8 + 0.1, SIWA - 0.3), [CI, AR] = luz8(ph), noche = lim(1 - Math.abs(ph - 0.51) / 0.17);
  cieloG(0, 128, CI, 61);
  if (noche > 0) for (let k = 0; k < 70; k++) { const x = Math.round(hs(k, 1, 62) * 319), y = Math.round(hs(k, 2, 62) * 100); if ((x > 262 && y < 50) || (x > 14 && x < 176 && y < 24)) continue; if (hs(k, 3, 62) < noche && Math.sin(t * 5 + k) > -0.5) R.pset(x, y, k % 7 ? hex('#e8ecff') : hex('#fff0b0')); }
  if (ph < 0.32) { const y = Math.round(lerp(64, 126, ph / 0.32)); sol(244, y, 6, hex('#ffe0a0'), hex('#fff6d8'), mez(CI[3], hex('#fff0c0'), 0.5)); }
  if (ph > 0.36 && ph < 0.66) { const u = (ph - 0.36) / 0.3, x = Math.round(lerp(110, 210, u)), y = Math.round(60 - Math.sin(u * Math.PI) * 12); R.disco(x, y, 4, hex('#f4f0d8')); R.disco(x + 2, y - 1, 3.4, mez(CI[0], CI[1], 0.4)); }
  if (ph > 0.7) { const y = Math.round(lerp(126, 62, (ph - 0.7) / 0.3)); sol(70, y, 6, hex('#ffe0a0'), hex('#fff6d8'), mez(CI[3], hex('#fff0c0'), 0.5)); }
  // las dunas lejanas, la cresta (cara de luz y de sombra según de dónde viene el sol) y la duna de delante con sus rizos
  const lado = ph < 0.4 ? 1 : -1;
  for (let x = 0; x < 320; x++) { const f = 104 + Math.sin(x * 0.03 + 2) * 3, c0 = cresta8(x), sl = (cresta8(x + 1) - c0) * lado, n = 152 + Math.sin(x * 0.025) * 6;
    for (let y = Math.round(f); y < 180; y++) { let c; if (y < c0) c = tono(AR.map((c) => mez(c, CI[3], 0.45)), 1.6 + (hs(x >> 2, y, 63) - 0.5) * 0.6, x, y); else if (y < n) c = tono(AR, 1.4 - sl * 6 - (y - c0) * 0.01 + (hs(x >> 1, y >> 1, 64) - 0.5) * 0.5, x, y); else c = tono(AR, 2.2 + (Math.sin(x * 0.14 + y * 0.8 + Math.sin(x * 0.03) * 3) > 0.72 ? -1 : 0) + (hs(x >> 1, y, 65) - 0.5) * 0.5, x, y); R.pset(x, y, c); } }
  // la caravana en silueta sobre la cresta, con las huellas detrás; el viento que levanta arena de la cresta
  const avance = tramo(t, Q8, Q9) * 70, sil = mez(hex('#2a1e2a'), CI[0], 0.15);
  for (let x = 20; x < 70 + avance; x += 3) R.pset(x, Math.round(cresta8(x)) + 1, mez(AR[0], K, 0.3));
  for (let k = 0; k < 5; k++) { const x = 70 + avance - k * 17, y = Math.round(cresta8(x)); if (k % 2 === 0) camello(x, y, 1, t, { s: 0.6, sil: true, c: sil, anda: true, k }); else persona(x, y, t, k, { c: sil, piel: sil, pelo: sil, anda: true }); }
  for (let k = 0; k < 20; k++) { const u = ((t * 0.8 + hs(k, 1, 66)) % 1), x0 = hs(k, 2, 66) * 300, x = Math.round(x0 + u * 26), y = Math.round(cresta8(x0) - u * 6 + Math.sin(u * 6) * 1); if (dit(x, y) < 0.7 - u * 0.6) R.pset(x, y, mez(AR[3], CI[3], 0.3)); }
  // «Siwa»: el verde del oasis en el horizonte, con su destello
  const v = tramo(t, SIWA - 0.2, SIWA + 0.4); if (v > 0) { const x = 292, y = Math.round(104 + Math.sin(292 * 0.03 + 2) * 3) - 1; for (let i = -8; i <= 8; i++) if (dit(x + i, y) < v) { R.pset(x + i, y, hex('#3a7a3a')); if (Math.abs(i) < 6) R.pset(x + i, y - 1, hex('#5a9a4a')); }
    for (const i of [-5, 0, 4]) { R.pset(x + i, y - 2, hex('#2a5a2a')); R.pset(x + i, y - 3, hex('#5a9a4a')); R.pset(x + i - 1, y - 3, hex('#5a9a4a')); R.pset(x + i + 1, y - 3, hex('#5a9a4a')); }
    if (v < 1 || Math.sin(t * 6) > 0) { R.pset(x, y - 6, hex('#ffffff')); R.pset(x - 1, y - 6, hex('#fff6c8')); R.pset(x + 1, y - 6, hex('#fff6c8')); R.pset(x, y - 7, hex('#fff6c8')); R.pset(x, y - 5, hex('#fff6c8')); } }
};

// ═══ 9 · EGIPTO SIWA GENERAL (decorado): el grupo entre dunas; la cantimplora vacía y la lluvia que los salva ═══
const Q10 = ⟨52.9⟩, SECA = ⟨49.08⟩, LLUVIA0 = ⟨50.4⟩, SALVA = ⟨51.92⟩;
const q9 = (t) => {
  const ll = suave(tramo(t, LLUVIA0, ⟨52.4⟩));
  T.egipto(R, t, { encuadre: 'siwa', lluvia: ll });
  const e = suave(tramo(t, Q9, ⟨47.6⟩)), mv = e > 0 && e < 1, dx = lerp(-36, 0, e), feliz = t > SALVA;
  camello(70 + dx, 152, 1, t, { anda: mv, carga: true, k: 3 });
  act(EL.comercianteAM, 92 + dx, 152, t, { dir: 1, anda: mv, triste: t > SECA && !feliz, brazos: feliz });
  const so = act(EL.soldadoAM, 124 + dx, 152, t, { dir: 1, anda: mv, sostiene: t > SECA - 0.3 ? [140 + Math.round(dx), feliz ? 116 : 122] : undefined, triste: t > SECA + 0.3 && !feliz, sonrisa: feliz });
  if (t > SECA - 0.3) { const [hx, hy] = so.mano, inc = feliz ? 0 : tramo(t, SECA - 0.3, SECA + 0.2); R.disco(hx, hy + 3, 3, hex('#7a5430')); R.disco(hx, hy + 3, 2, hex('#a07848')); R.linea(hx + 1, hy, hx + 1 + Math.round(inc * 3), hy - 2, hex('#5a3a1c')); R.pset(hx, hy + 2, hex('#c8a070'));
    const g = tramo(t, SECA + 0.2, SECA + 0.9); if (g > 0 && g < 1 && !feliz) R.icono('gota', hx + 3, Math.round(hy + g * 20), hex('#6ac0e8'), K, 1); }
  act(EL.alejandroAM, 156 + dx, 152, t, { dir: 1, anda: mv, dedo: t > ⟨50.6⟩ && t < SALVA, brazos: feliz, sonrisa: feliz });
  act(EL.hefestionAM, 186 + dx, 152, t, { dir: -1, anda: mv, triste: t > SECA && !feliz, brazos: feliz && t > SALVA + 0.3, sonrisa: feliz });
  // la lluvia también en primer término y las salpicaduras a sus pies
  if (ll > 0.3) { for (let k = 0; k < 90; k++) { const x = Math.round(hs(k, 1, 71) * 300 + 10 + (t * 30) % 4), y = Math.round(((hs(k, 2, 71) * 130 + t * 180) % 130) + 46); if (hs(k, 3, 71) > ll || (x > 262 && y < 50)) continue; R.pset(x, y, hex('#c8dcec')); R.pset(x - 1, y - 1, hex('#9ab8d0')); }
    for (let k = 0; k < 10; k++) if (Math.sin(t * 9 + k * 2) > 0.5) { const x = 40 + k * 24; R.pset(x, 151, hex('#e8f4fc')); R.pset(x - 1, 150, hex('#c8dcec')); R.pset(x + 1, 150, hex('#c8dcec')); } }
  T.egiptoDelante(R, t, { encuadre: 'siwa' });
};

// ═══ 10 · EL SANTUARIO DE AMÓN (fondo local): la sala en penumbra, el cielo azul con estrellas de oro, las columnas
//     papiriformes con sus bandas, los frisos pintados, la barca dorada de Amón en su peana, los pebeteros, un gato ═══
const fSantuario = capaBuf(() => {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tono(HX('#3a2c28 #4e3a30 #66503e #7e6650 #96806a'), 2.4 - Math.abs(x - 160) / 110 - (y < 30 ? 1.2 : 0) + (hs(x >> 3, y >> 2, 81) - 0.5) * 0.5, x, y));
  for (let y = 0; y < 22; y++) for (let x = 0; x < 320; x++) { R.pset(x, y, tono(HX('#141a3a #1e2852 #283466'), 1 + (hs(x >> 2, y >> 2, 82) - 0.5) * 0.8, x, y)); }
  for (let k = 0; k < 40; k++) { const x = Math.round(hs(k, 1, 83) * 318), y = 2 + Math.round(hs(k, 2, 83) * 16); if (x > 262) continue; R.pset(x, y, hex('#e0b440')); R.pset(x + 1, y, hex('#a8822a')); R.pset(x, y + 1, hex('#a8822a')); }
  for (let x = 0; x < 320; x++) for (let j = 0; j < 4; j++) R.pset(x, 22 + j, j === 3 ? hex('#2a1e1a') : ((Math.floor(x / 4) + j) % 3 === 0 ? hex('#c84a3a') : (Math.floor(x / 4) + j) % 3 === 1 ? hex('#3a6aa8') : hex('#c8962a')));
  for (const [y0, h] of [[40, 22], [72, 22]]) { for (let x = 0; x < 320; x++) { R.pset(x, y0 - 1, hex('#c8962a')); R.pset(x, y0 + h, hex('#c8962a')); }
    for (let x = 6; x < 316; x += 13) { const s = Math.floor(x / 13) % 4, cc = HX('#3a7a9a #c84a3a #4a8a4a #c8962a')[s], cy = y0 + 11; const fa = (c) => mez(c, hex('#7e6650'), 0.35);
      if (s === 0) { R.disco(x + 5, cy, 4, fa(cc)); R.disco(x + 5, cy, 2, fa(hex('#e0b440'))); }
      else if (s === 1) { R.linea(x + 5, cy + 8, x + 5, cy - 2, fa(hex('#4a8a4a'))); R.disco(x + 5, cy - 4, 3, fa(cc)); R.pset(x + 5, cy - 7, fa(hex('#f0c0a0'))); }
      else if (s === 2) { for (let i = 0; i < 10; i++) { R.pset(x + i, cy - 3 + ((i >> 1) & 1), fa(hex('#3a6aa8'))); R.pset(x + i, cy + 2 + ((i >> 1) & 1), fa(hex('#3a6aa8'))); } }
      else { R.poligono([[x + 1, cy + 6], [x + 5, cy - 6], [x + 9, cy + 6]], fa(cc)); R.linea(x + 5, cy - 6, x + 9, cy + 6, fa(hex('#a87a2a'))); } } }
  // la hornacina con la barca dorada de Amón sobre su peana
  for (let y = 70; y < 152; y++) for (let x = 120; x < 200; x++) R.pset(x, y, tono(HX('#1a1218 #261a20 #33242a'), 1 + (y - 70) / 82 + (hs(x >> 2, y >> 2, 84) - 0.5) * 0.4, x, y));
  for (let y = 66; y < 70; y++) for (let x = 116; x < 204; x++) R.pset(x, y, (Math.floor(x / 3) & 1) ? hex('#3a6aa8') : hex('#e0b440'));
  R.rect(132, 128, 188, 152, hex('#8a765a')); R.rect(132, 128, 188, 129, hex('#c8b48c')); R.rect(186, 128, 188, 152, hex('#5a4a3a')); for (let x = 136; x < 186; x += 8) R.rect(x, 134, x + 4, 146, hex('#a8926c'));
  for (let i = -26; i <= 26; i++) { const y = 120 + Math.round((i * i) / 90); R.rect(160 + i, y, 160 + i, 126, Math.abs(i) > 22 ? hex('#c8962a') : hex('#e0b440')); R.pset(160 + i, y, hex('#fff0a0')); }
  for (const s of [-1, 1]) { R.rect(160 + s * 27 - 1, 108, 160 + s * 27 + 1, 120, hex('#e0b440')); R.disco(160 + s * 28, 107, 2.5, hex('#e0b440')); R.pset(160 + s * 30, 106, hex('#c8962a')); R.pset(160 + s * 26, 104, hex('#fff0a0')); }
  R.rect(146, 100, 174, 120, hex('#c8962a')); R.rect(148, 102, 172, 120, hex('#e0b440')); for (let x = 150; x < 171; x += 4) R.rect(x, 104, x + 1, 118, hex('#3a6aa8')); R.rect(144, 98, 176, 100, hex('#fff0a0'));
  for (const x of [138, 182]) { R.rect(x, 112, x + 1, 128, hex('#a87a2a')); R.rect(x - 2, 110, x + 3, 112, hex('#e0b440')); }
  // las columnas papiriformes
  const columna = (cx, top, base, w) => { for (let y = top; y <= base; y++) { const ww = y < top + 12 ? w + Math.round((top + 12 - y) * 0.5) : w; for (let x = cx - ww; x <= cx + ww; x++) { const u = (x - (cx - ww)) / (2 * ww); let c = tono(HX('#6e5a44 #8e785c #b09a78 #c8b28e #dcc8a2'), 0.6 + Math.sin(u * Math.PI) * 3 - (u > 0.6 ? (u - 0.6) * 3 : 0), x, y); if ((y - top) % 22 < 3 && y > top + 12) c = (y - top) % 22 === 1 ? hex('#3a6aa8') : hex('#c84a3a'); if (y < top + 12 && ((x - cx) % 4 === 0)) c = hex('#4a8a4a'); R.pset(x, y, c); } } R.rect(cx - w - 3, base - 3, cx + w + 3, base, hex('#8a765a')); R.rect(cx - w - 3, base - 3, cx + w + 3, base - 3, hex('#b8a27c')); R.rect(cx - w - 4, top - 3, cx + w + 4, top, hex('#8a765a')); };
  columna(28, 26, 154, 9); columna(84, 26, 152, 8); columna(236, 26, 152, 8); columna(292, 26, 154, 9);
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { const fila = Math.floor((y - 150) / 7), q = x + fila * 9; let v = 1.8 + (hs(Math.floor(q / 22), fila, 85) - 0.5) * 0.7 + (y - 150) * 0.03 - Math.abs(x - 160) / 200; if ((y - 150) % 7 === 0 || q % 22 === 0) v = 0.5; R.pset(x, y, tono(HX('#3a2e28 #54443a #6e5c4c #88745e #a08a70'), v, x, y)); }
  for (let y = 152; y < 170; y++) for (let x = 140; x < 180; x++) if (dit(x, y) < 0.3 - (y - 152) * 0.015) R.pset(x, y, mez(R.pget(x, y), hex('#e0b440'), 0.35));
  for (const x of [114, 206]) { R.rect(x - 3, 140, x + 3, 152, hex('#8a6a3a')); R.rect(x - 5, 138, x + 5, 140, hex('#c8963a')); R.pset(x - 2, 141, hex('#c8a060')); sombra(x + 1, 153, 6, 0.3); }
});
const Q11 = ⟨58.7⟩, LLEGA10 = ⟨54.2⟩, SALUDA = ⟨56.22⟩, HIJO = ⟨57.24⟩;
const q10 = (t) => {
  R.copiar(fSantuario());
  // el haz de luz del tragaluz, con su polvo; en «son of the god Amun» se ensancha y cae sobre Alejandro
  const h = suave(tramo(t, HIJO - 0.2, HIJO + 0.5)), hx0 = 150, hx1 = lerp(150, 118, h), ancho = lerp(9, 15, h);
  for (let y = 26; y < 176; y++) { const u = (y - 26) / 150, cx = lerp(hx0, hx1 + 8, u), w = ancho * (0.6 + u * 0.6); for (let x = Math.round(cx - w); x <= Math.round(cx + w); x++) if (dit(x, y) < 0.28 + h * 0.18 - Math.abs(x - cx) / w * 0.2) R.pset(x, y, mez(R.pget(x, y), hex('#fff0c0'), 0.4)); }
  for (let k = 0; k < 18; k++) { const u = ((t * 0.08 + hs(k, 1, 86)) % 1), y = Math.round(30 + u * 140), cx = lerp(hx0, hx1 + 8, (y - 26) / 150), x = Math.round(cx + (hs(k, 2, 86) - 0.5) * ancho * 1.4 + Math.sin(t + k) * 2); if (Math.sin(t * 3 + k) > -0.2) R.pset(x, y, hex('#fff6d8')); }
  // las llamas de los pebeteros y el humo del incienso
  for (const x of [114, 206]) { const f = Math.sin(t * 11 + x) > 0 ? 1 : 0; R.pset(x, 136 - f, hex('#ffd860')); R.pset(x - 1, 137, hex('#ff9a30')); R.pset(x + 1, 137, hex('#ff9a30')); R.pset(x, 137, hex('#fff0a0'));
    for (let k = 0; k < 7; k++) { const u = ((t * 0.3 + k / 7) % 1), yy = Math.round(134 - u * 60), xx = Math.round(x + Math.sin(u * 7 + t + x) * (2 + u * 6)); if (dit(xx, yy) < 0.7 - u * 0.6) { R.pset(xx, yy, hex('#a89a90')); R.pset(xx + 1, yy, hex('#8a7e78')); } } }
  // el gato al pie de la columna: menea la cola y parpadea
  { const x = 260, b = 160; R.rect(x - 3, b - 7, x + 3, b, hex('#2a2024')); R.rect(x - 2, b - 11, x + 2, b - 7, hex('#2a2024')); R.pset(x - 2, b - 12, hex('#2a2024')); R.pset(x + 2, b - 12, hex('#2a2024')); if (Math.sin(t * 1.3) < 0.9) { R.pset(x - 1, b - 9, hex('#e0c040')); R.pset(x + 1, b - 9, hex('#e0c040')); } R.pset(x, b - 1, hex('#e0b440')); const c = Math.round(Math.sin(t * 2.5) * 2); R.linea(x + 3, b, x + 7, b - 2 + c, hex('#2a2024')); R.pset(x + 8, b - 3 + c, hex('#2a2024')); sombra(x + 1, b + 1, 5, 0.3); }
  // Alejandro entra, se detiene; el sacerdote le saluda con los brazos abiertos; la luz le cae encima
  const u = suave(tramo(t, Q10, LLEGA10)), mv = u > 0 && u < 1;
  act(EL.alejandroAM, lerp(-24, 102, u), 164, t, { dir: 1, anda: mv, sorpresa: t > HIJO && t < HIJO + 0.9, sonrisa: t > HIJO + 0.9 });
  act(EL.sacerdoteAmonAM, 212, 164, t, { dir: -1, brazos: t > SALUDA && t < HIJO + 0.6, dedo: t > HIJO + 0.6, sonrisa: t > SALUDA });
  if (h > 0) for (let k = 0; k < 12; k++) { const a = k / 12 * 6.28 + t * 1.5, r = 10 + Math.sin(t * 3 + k) * 2; if (Math.sin(t * 5 + k) > 0) R.pset(Math.round(109 + Math.cos(a) * r), Math.round(152 + Math.sin(a) * r * 1.1), hex('#ffe890')); }
};

// ═══ 11 · EGIPTO SIWA CERCA (decorado, el oasis y el templo): Alejandro sale y baja los escalones sin decir nada;
//     Hefestión pregunta; el sacerdote se asoma a la puerta ═══
const q11 = (t) => {
  const r = T.egipto(R, t, { encuadre: 'siwa', camara: 'cerca' });
  const [px, py] = r.puerta || [160, 140];
  const baja = tramo(t, ⟨59.4⟩, ⟨60.3⟩), sigue = suave(tramo(t, ⟨60.4⟩, E.duracion)), mv = sigue > 0 && sigue < 1 || (baja > 0 && baja < 1);
  const ax = px - 7 + sigue * 92, as = Math.round(lerp(py, 152, baja));
  const pre = t > ⟨60.9⟩ && t < ⟨62.6⟩;
  act(EL.ptolomeoAM, 72, 152, t, { dir: 1, sorpresa: t > ⟨59.0⟩ && t < ⟨60.0⟩, triste: t > ⟨62.6⟩ });
  act(EL.hefestionAM, 100, 152, t, { dir: 1, dedo: pre, sorpresa: t > ⟨62.8⟩ });
  if (pre) { R.icono('?', 104, 120, hex('#ffe060'), K, 1); R.icono('?', 76, 122, hex('#ffe060'), K, 1); }
  if (t > ⟨61.9⟩) { const sp = suave(tramo(t, ⟨61.9⟩, ⟨62.5⟩)); act(EL.sacerdoteAmonAM, px - 7, py, t, { dir: 1, sonrisa: sp >= 1 }); }
  act(EL.alejandroAM, ax, as, t, { dir: 1, anda: mv, triste: false });
  T.egiptoDelante(R, t, { encuadre: 'siwa', camara: 'cerca' });
};

const año = (t) => (t < Q3 ? -332 : -331);
const efectos = [[0.3, 'pasos'], [⟨4.15⟩, 'publico'], [Q2 + 0.2, 'ola'], [PAPIRO, 'papel'], [CIUDAD, 'brillo'], [TIZA, 'toc'], [⟨18.9⟩, 'golpecito'],
  [⟨20.0⟩, 'pasos'], [⟨21.62⟩, 'pajaros'], [⟨22.8⟩, 'masca'], [VACIO, 'boing'], [Q5 + 0.3, 'ola'], [SENAL, 'brillo'], [VISION, 'whoosh'], [MUNDO, 'ola'],
  [GUARDA - 0.2, 'lapiz'], [GUARDA + 1.0, 'brillo'], [TERMINA, 'toc'], [Q7 + 0.3, 'viento'], [SEVA + 0.1, 'pasos'], [Q8 + 0.3, 'viento'], [SIWA, 'brillo'],
  [Q9 + 0.3, 'pasos'], [SECA + 0.25, 'gluglu'], [LLUVIA0, 'trueno'], [⟨51.45⟩, 'lluvia'], [Q10 + 0.2, 'pasos'], [HIJO, 'brillo'], [⟨59.0⟩, 'puerta'], [⟨60.5⟩, 'pasos']];
T.rodar(E, R, [[0, q1], [Q2, q2], [Q3, q3], [Q4, q4], [Q5, q5], [Q6, q6], [Q7, q7], [Q8, q8], [Q9, q9], [Q10, q10], [Q11, q11]], { efectos, año });
''')

E['am-egipto'] = (E['am-egipto'][0], E['am-egipto'][1], _conv('am-egipto', E['am-egipto'][2]))
