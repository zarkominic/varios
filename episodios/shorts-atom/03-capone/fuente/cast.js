// cast.js — the short's two leads, BIG (waist-up, framed in medium shot / close-up), in the rubber-hose language:
// pie eyes, white four-finger gloves, noodle arms, flat greys + ink, one hard form-shadow band away from an upper-left light.
//   agent   — the tax agent: long oval face, slicked hair with a side parting, round wire glasses, bow tie, waistcoat,
//             white shirtsleeves with garters (invented look; the real Frank Wilson is only named, never portrayed)
//   boss    — the gangster: a big round head with heavy jowls, a wide-brimmed fedora, a pinstriped double-breasted suit,
//             a fat cigar (a caricature of a type, not a likeness)
// Character-local coordinates: origin = the middle of the belt line, y down (the head sits around y −560).
import * as T from '/styles/rubber-hose/demo/toon.js';
import { P, pieEye, mouth, glove, hose, brow } from '/styles/rubber-hose/demo/chars.js';
const { shape, stroke, ell, arc, rr, rect, spline, quad, push, pop, translate, rotate, scale, S } = T;

const shadeBand = (x, y, w, h, a = .22) => shape(rect(x, y, w, h), { fill: P.ink, stroke: false, boil: 0, alpha: a });


// —— the 1930s THREE-QUARTER HEAD (as in the period shorts): a round skull (black hair cap or bare), a white face mask
// pushed toward the facing side, two TALL oval eyes touching each other high on the face (big black pie-cut pupils),
// thick brows that act, a long nose poking out toward the facing side, a wide mouth under it, the far ear behind.
// h = { x, y, R, d (±1 facing), cap (fill of the skull: P.ink or P.white), look [lx, ly], lid, wink (0|-1|1), eye ('open'|'wide'|'happy'|'shut'),
//       brows ('up'|'angry'|'sad'|'flat' or a number −1..1 = tilt), mouth {type, w, open}, nose (length k), squash (≥0 stretch, <0 squash), tilt }
export function head(h) {
  const R = h.R, d = h.d || 1, st = 1 + (h.squash || 0);
  push(); translate(h.x, h.y); rotate(h.tilt || 0); scale(1 / Math.sqrt(st), st);
  // far ear
  shape(ell(-d * R * .86, R * .02, R * .2, R * .26, 14), { fill: P.white, lw: S.lw * .8, shade: () => stroke(T.arc(-d * R * .86, R * .02, R * .1, R * .14, 0, Math.PI * 2, 12), S.lw * .45) });
  // the skull
  shape(ell(0, 0, R, R * .98, 44), { fill: h.cap || P.ink, lw: S.lw });
  // the face mask: wide cheeks, a widow's-peak notch between the eyes, pushed to the facing side
  const mx = d * R * .2;
  const mask = spline([[mx - d * R * .78, -R * .05], [mx - d * R * .62, -R * .58], [mx - d * R * .2, -R * .78], [mx + d * R * .02, -R * .52], [mx + d * R * .3, -R * .8], [mx + d * R * .72, -R * .5], [mx + d * R * .82, R * .1], [mx + d * R * .55, R * .78], [mx, R * .98], [mx - d * R * .6, R * .7]], true, 8);
  shape(mask, { fill: P.white, lw: S.lw * .9, shade: () => shape(ell(mx - d * R * .7, R * .4, R * .35, R * .7, 20), { fill: P.pale, stroke: false, boil: 0 }) });
  // eyes: two tall ovals touching, the near one a bit bigger
  const lk = h.look || [d * .3, .1], ex = mx + d * R * .05, ey = -R * .26;
  for (const s of [-1, 1]) {
    const near = s === d, rx = R * (near ? .21 : .18), ry = R * (near ? .33 : .3), cx = ex + s * R * (near ? .205 : .17);
    const wk = h.wink && h.wink === s;
    const type = wk ? 'happy' : (h.eye || 'open');
    pieEye(cx, ey, rx, ry, { type, lx: lk[0], ly: lk[1], lid: h.lid || 0, lidCol: P.white, side: -s, lwk: .9 });
  }
  // brows
  const b = h.brows ?? 'flat';
  for (const s of [-1, 1]) {
    const near = s === d, cx = ex + s * R * (near ? .205 : .17), cy = ey - R * (near ? .44 : .4), w = R * .26;
    const tilt = typeof b === 'number' ? b : b === 'angry' ? .5 : b === 'sad' ? -.5 : 0, up = b === 'up' ? R * .12 : 0;
    const ix = cx - s * w * .5, ox = cx + s * w * .5;      // inner end = toward the other eye
    stroke(quad([ix, cy - up + tilt * w * .45], [cx, cy - up - w * .2], [ox, cy - up - tilt * w * .35]), S.lw * 1.9);
  }
  // nose: a long bulb poking out toward the facing side
  const nk = h.nose ?? 1, nx = mx + d * R * (.42 + .16 * nk), ny = R * .12;
  shape(ell(nx, ny, R * (.2 + .14 * nk), R * .14, 26, d * -.12), { fill: h.noseFill || P.white, lw: S.lw * .9, shade: () => shape(ell(nx - d * R * .1, ny + R * .06, R * .16, R * .06, 14), { fill: P.pale, stroke: false, boil: 0 }) });
  // mouth
  const M = h.mouth || { type: 'smile' };
  mouth(mx + d * R * .2, R * .5, M.w || R * .55, M.type, M);
  if (h.over) h.over(mx, d);
  pop();
}

// arm: shoulder → wrist as a sleeve tube, then the glove; a = { x, y, rot, bend, hand, gk, flip }
function arm(sh, a, sleeve, w) {
  hose(sh, [a.x, a.y], a.bend ?? 0, w, sleeve);
  glove(a.x, a.y, a.rot ?? 0, a.hand || 'open', a.gk ?? 2.6, { flip: a.flip });
}

// —— the tax agent ——
export function agent(p) {
  push(); translate(p.x, p.y); scale(p.k || 1); scale(p.sx || 1, p.sy || 1); if (p.lean) rotate(p.lean);
  const hy = -560 - (p.lift || 0);
  // shirt torso
  shape(spline([[-150, 60], [-160, -250], [-120, -360], [-40, -396], [40, -396], [120, -360], [160, -250], [150, 60]], true, 6), { fill: P.white, lw: S.lw, shade: () => {
    // the waistcoat: two dark panels leaving a V of shirt, three buttons
    shape([[-170, -330], [-30, -330], [10, -120], [10, 80], [-170, 80]], { fill: P.dark, stroke: false, boil: 0 });
    shape([[170, -330], [30, -330], [-10, -120], [-10, 80], [170, 80]], { fill: P.dark, stroke: false, boil: 0 });
    for (const y of [-80, -10, 50]) shape(ell(-4, y, 7, 7, 10), { fill: P.light, stroke: false, boil: 0 });
    shape(rect(60, -360, 120, 440), { fill: P.ink, stroke: false, boil: 0, alpha: .2 });
  } });
  stroke([[-30, -330], [10, -120], [10, 70]], S.lw * .5); stroke([[30, -330], [-10, -120]], S.lw * .5);
  // collar + bow tie
  shape([[-46, -396], [0, -366], [-26, -344]], { fill: P.white, lw: S.lw * .7 }); shape([[46, -396], [0, -366], [26, -344]], { fill: P.white, lw: S.lw * .7 });
  shape([[0, -364], [-48, -388], [-52, -344], [0, -360]], { fill: P.ink, lw: S.lw * .6 }); shape([[0, -364], [48, -388], [52, -344], [0, -360]], { fill: P.ink, lw: S.lw * .6 });
  shape(ell(0, -363, 11, 12, 10), { fill: P.dark, lw: S.lw * .6 });
  if (p.armL) arm([-138, -300], p.armL, P.white, 50);
  // neck + the 3/4 head (slicked black hair = the skull cap), thin round glasses around the tall eyes
  shape(rect(-30, -430, 60, 50), { fill: P.white, lw: S.lw * .8 });
  const H = p.head || {};
  head({ x: (H.dx || 0), y: hy + (H.dy || 0), R: 175, d: H.d ?? 1, cap: P.ink, look: H.look, lid: H.lid, wink: H.wink, eye: H.eye, brows: H.brows, mouth: H.mouth, nose: .8, squash: H.squash, tilt: H.tilt,
    over: (mx, d) => { const ex = mx + d * 175 * .05, ey = -175 * .26; for (const s2 of [-1, 1]) { const near = s2 === d; stroke(ell(ex + s2 * 175 * (near ? .205 : .17), ey, 175 * (near ? .27 : .24), 175 * (near ? .38 : .35), 30), S.lw * .7); }
      stroke([[ex - d * 175 * .44, ey - 10], [ex - d * 175 * .78, ey + 6]], S.lw * .6); } });
  if (p.armR) arm([138, -300], p.armR, P.white, 50);
  if (p.over) p.over();
  pop();
}

// —— the gangster ——
export function boss(p) {
  push(); translate(p.x, p.y); scale(p.k || 1); scale(p.sx || 1, p.sy || 1); if (p.lean) rotate(p.lean);
  const hy = -540 - (p.lift || 0);
  // the double-breasted pinstripe jacket
  const jacket = spline([[-250, 80], [-262, -200], [-210, -350], [-90, -400], [90, -400], [210, -350], [262, -200], [250, 80]], true, 6);
  shape(jacket, { fill: P.dark, lw: S.lw, shade: () => {
    for (let x = -260; x <= 260; x += 26) shape(rect(x, -420, 3, 520), { fill: P.dmid, stroke: false, boil: 0 });
    shape(rect(110, -420, 170, 520), { fill: P.ink, stroke: false, boil: 0, alpha: .3 });
  } });
  // shirt V, dark tie, lapels, pocket square, buttons
  shape([[-70, -398], [70, -398], [0, -200]], { fill: P.white, lw: S.lw * .7 });
  shape([[0, -380], [-20, -350], [-14, -230], [0, -206], [14, -230], [20, -350]], { fill: P.ink, lw: S.lw * .6, shade: () => { for (let y = -360; y < -210; y += 22) shape(rect(-20, y, 40, 6), { fill: P.dmid, stroke: false, boil: 0 }); } });
  shape(ell(0, -380, 14, 12, 10), { fill: P.ink, lw: S.lw * .6 });
  shape([[-70, -398], [-130, -380], [-60, -250], [0, -200]], { fill: P.dmid, lw: S.lw * .7 });
  shape([[70, -398], [130, -380], [60, -250], [0, -200]], { fill: P.dmid, lw: S.lw * .7 });
  shape([[-200, -270], [-140, -270], [-150, -296], [-170, -290], [-186, -300]], { fill: P.white, lw: S.lw * .6 });
  for (const [x, y] of [[-50, -150], [50, -150], [-50, -60], [50, -60]]) shape(ell(x, y, 9, 9, 10), { fill: P.light, lw: S.lw * .4 });
  if (p.armL) arm([-220, -300], p.armL, P.dark, 70);
  // neck + the 3/4 head: heavy jowls (a wide mask), the scar on the near cheek, the cigar in the near corner of the mouth
  shape(rect(-60, -430, 120, 60), { fill: P.white, lw: S.lw * .8 });
  const H = p.head || {}, d = H.d ?? 1, HR = 205;
  head({ x: (H.dx || 0), y: hy + (H.dy || 0), R: HR, d, cap: P.ink, look: H.look, lid: H.lid ?? .3, wink: H.wink, eye: H.eye, brows: H.brows ?? 'angry', mouth: H.mouth || { type: 'grin', open: .3 }, nose: .5, squash: H.squash, tilt: H.tilt,
    over: (mx, dd) => {
      for (let i = 0; i < 3; i++) stroke([[mx + dd * (HR * .55 + i * 9), HR * .18 + i * 14], [mx + dd * (HR * .7 + i * 9), HR * .14 + i * 14]], S.lw * .5, { line: P.dmid });
      for (let i = 0; i < 40; i++) { const a = Math.PI * (.15 + .7 * (i % 20) / 19), r = HR * (.62 + (i > 19 ? .12 : 0)); shape(ell(mx + Math.cos(a) * r * dd * .9, HR * .25 + Math.sin(a) * r * .75, 2.4, 2.4, 5), { fill: P.light, stroke: false, boil: 0 }); }
      if (p.cigar !== false) {
        const cx = mx + dd * HR * .62, cy = HR * .55, t = p.t || 0, puff = H.puff || 0;
        push(); translate(cx, cy); rotate(dd * -.25 + (H.cigarRot || 0)); scale(dd, 1);
        shape(rr(0, -15, 140, 30, 14), { fill: P.dmid, lw: S.lw * .8, shade: () => shape(rect(0, 4, 140, 12), { fill: P.dark, stroke: false, boil: 0 }) });
        shape(rect(26, -16, 16, 32), { fill: P.light, lw: S.lw * .5 });
        shape(rr(128, -14, 26, 28, 12), { fill: P.pale, lw: S.lw * .6 });
        pop();
        for (let i = 0; i < 3; i++) { const pts = []; for (let j = 0; j <= 10; j++) { const v = j / 10; pts.push([cx + dd * (150 + i * 10) + Math.sin(v * 7 + t * 2 + i * 2) * (8 + v * 26), cy - 40 - v * (200 + i * 40)]); }
          stroke(spline(pts, false, 4), S.lw * (.9 - i * .2), { line: P.pale }); }
        if (puff > 0) for (let i = 0; i < 5; i++) { const a = -1.4 + i * .3; shape(ell(cx + dd * (60 + Math.cos(a) * 120 * puff), cy - 60 + Math.sin(a) * 90 * puff, 30 * puff + 10, 22 * puff + 8, 16), { fill: P.pale, lw: S.lw * .5, alpha: 1 - puff * .5 }); }
      }
    } });
  // the fedora: crown with a pinch, a black band, a wide brim tipped forward
  push(); translate((H.dx || 0) + d * 20, hy + (H.dy || 0) - 150 - (H.hatLift || 0)); rotate((p.hatRot ?? -.05) + (H.tilt || 0));
  shape(spline([[-150, 0], [-130, -110], [-60, -142], [0, -120], [60, -142], [130, -110], [150, 0]], true, 6), { fill: P.dark, lw: S.lw, shade: () => shape(rect(60, -160, 100, 170), { fill: P.ink, stroke: false, boil: 0, alpha: .3 }) });
  shape(rect(-152, -34, 304, 34), { fill: P.ink, lw: S.lw * .7 });
  shape(spline([[-250, 6], [-160, -14], [0, -18], [160, -14], [250, 6], [160, 30], [0, 36], [-160, 30]], true, 6), { fill: P.dark, lw: S.lw });
  pop();
  if (p.armR) arm([220, -300], p.armR, P.dark, 70);
  if (p.over) p.over();
  pop();
}
