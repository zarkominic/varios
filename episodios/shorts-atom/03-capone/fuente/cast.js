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


// —— the 1930s THREE-QUARTER HEAD. The FACE is the main shape (a pear: forehead, a near cheek the nose grows out of, a
// jaw and a chin pointing toward the facing side); the hair is only a cap over the top and the back of the skull,
// the far ear sits where hair and jaw meet. Two TALL oval eyes touching each other high on the face, big black
// pie-cut pupils, thick brows that act, a long nose, a wide mouth, a neck under the chin.
// h = { x, y, R, d (±1 facing), hair (fill), hairStyle ('slick'|'none'), jowl (0..1 heavier jaw), look [lx, ly], lid, wink,
//       eye, brows ('up'|'angry'|'sad'|'flat'|number), mouth {type,w,open}, nose (k), squash, tilt, over(d) }
export function head(h) {
  const R = h.R, d = h.d || 1, st = 1 + (h.squash || 0), J = h.jowl || 0;
  push(); translate(h.x, h.y); rotate(h.tilt || 0); scale(1 / Math.sqrt(st), st);
  const X = (x) => x * d * R, Y = (y) => y * R, Pp = (pts) => pts.map(([x, y]) => [X(x), Y(y)]);
  // the neck (behind the jaw)
  shape(Pp([[-.32, .55], [.22, .62], [.2, 1.05], [-.34, 1.05]]), { fill: P.white, lw: S.lw * .8, shade: () => shape(Pp([[-.34, .55], [-.1, .55], [-.1, 1.1], [-.4, 1.1]]), { fill: P.pale, stroke: false, boil: 0 }) });
  // the face
  const face = spline(Pp([[-.58, -.5], [-.25, -.86], [.3, -.84], [.68, -.5], [.8, -.02], [.74 + J * .12, .42], [.52 + J * .12, .8 + J * .08], [.14, .98 + J * .1], [-.3 - J * .1, .86 + J * .08], [-.6 - J * .12, .45 + J * .05], [-.66, -.02]]), true, 8);
  shape(face, { fill: P.white, lw: S.lw, shade: () => shape(Pp([[-.75, -.2], [-.3, -.2], [-.2, 1.1], [-.8, 1.1]]), { fill: P.pale, stroke: false, boil: 0 }) });
  // the hair: a cap over the top and the back, the hairline sweeping from the forehead to behind the ear
  if (h.hairStyle !== 'none') shape(spline(Pp([[-.72, .22], [-.84, -.36], [-.56, -.9], [0, -1.06], [.52, -.94], [.76, -.6], [.5, -.66], [.18, -.62], [-.12, -.5], [-.34, -.3], [-.44, .02], [-.56, .26]]), true, 8), { fill: h.hair || P.ink, lw: S.lw * .9,
    shade: () => { for (const [a, b2] of [[[.3, -.95], [-.1, -.75]], [[0, -1.02], [-.35, -.6]]]) stroke([[X(a[0]), Y(a[1])], [X(b2[0]), Y(b2[1])]], S.lw * .4, { line: P.dark }); } });
  // the far ear on the line between hair and jaw
  shape(ell(X(-.5), Y(.12), R * .17, R * .23, 14), { fill: P.white, lw: S.lw * .8, shade: () => stroke(T.arc(X(-.5), Y(.12), R * .08, R * .12, 0, Math.PI * 2, 12), S.lw * .45) });
  // eyes: tall ovals touching, high on the face
  const lk = h.look || [d * .3, .1], ey = Y(-.3);
  for (const s of [-1, 1]) {
    const near = s === d, rx = R * (near ? .17 : .15), ry = R * (near ? .27 : .25), cx = X(.26) + s * R * (near ? .165 : .145);
    const type = h.wink && h.wink === s ? 'happy' : (h.eye || 'open');
    pieEye(cx, ey, rx, ry, { type, lx: lk[0], ly: lk[1], lid: h.lid || 0, lidCol: P.white, side: -s, lwk: .85 });
  }
  const b = h.brows ?? 'flat';
  for (const s of [-1, 1]) {
    const near = s === d, cx = X(.26) + s * R * (near ? .165 : .145), cy = ey - R * (near ? .36 : .33), w = R * .22;
    const tilt = typeof b === 'number' ? b : b === 'angry' ? .5 : b === 'sad' ? -.5 : 0, up = b === 'up' ? R * .1 : 0;
    const ix = cx - s * w * .5, ox = cx + s * w * .5;
    stroke(quad([ix, cy - up + tilt * w * .45], [cx, cy - up - w * .2], [ox, cy - up - tilt * w * .35]), S.lw * 1.7);
  }
  // the long nose from the near cheek
  const nk = h.nose ?? 1, nx = X(.72 + .1 * nk), ny = Y(.08);
  shape(ell(nx, ny, R * (.2 + .1 * nk), R * .13, 26, d * -.1), { fill: P.white, lw: S.lw * .9, shade: () => shape(ell(nx - X(.08), ny + R * .06, R * .14, R * .05, 14), { fill: P.pale, stroke: false, boil: 0 }) });
  // a cheek line under the eye on the near side, the mouth
  stroke(T.arc(X(.52), Y(.3), R * .14, R * .1, d > 0 ? -.2 : Math.PI - 1.2, d > 0 ? 1.2 : Math.PI + .2, 8), S.lw * .45, { line: P.mid });
  const M = h.mouth || { type: 'smile' };
  mouth(X(.38), Y(.5), M.w || R * .5, M.type, M);
  if (h.over) h.over(d, X, Y);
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
  if (p.armL) arm([-138, -300], p.armL, P.white, 50);
  // the 3/4 head on its neck (slicked black hair), thin round glasses around the tall eyes
  const H = p.head || {}, HR = 128;
  head({ x: (H.dx || 0) - 6, y: -520 + (H.dy || 0) - (p.lift || 0), R: HR, d: H.d ?? 1, look: H.look, lid: H.lid, wink: H.wink, eye: H.eye, brows: H.brows, mouth: H.mouth, nose: .7, squash: H.squash, tilt: H.tilt,
    over: (d, X, Y) => { for (const s2 of [-1, 1]) { const near = s2 === d; stroke(ell(X(.26) + s2 * HR * (near ? .165 : .145), Y(-.3), HR * (near ? .22 : .2), HR * (near ? .32 : .3), 30), S.lw * .6); }
      stroke([[X(.26) - d * HR * .36, Y(-.32)], [X(-.45), Y(-.2)]], S.lw * .5); } });
  // collar points over the neck
  shape([[-48, -400], [-4, -372], [-34, -346]], { fill: P.white, lw: S.lw * .7 }); shape([[44, -400], [-4, -372], [22, -346]], { fill: P.white, lw: S.lw * .7 });
  shape([[-4, -370], [-50, -392], [-54, -346], [-4, -362]], { fill: P.ink, lw: S.lw * .6 }); shape([[-4, -370], [42, -392], [46, -346], [-4, -362]], { fill: P.ink, lw: S.lw * .6 });
  shape(ell(-4, -366, 11, 12, 10), { fill: P.dark, lw: S.lw * .6 });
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
  // the 3/4 head on a thick neck: heavy jowls, the scar on the near cheek, stubble, the cigar in the near corner of the mouth
  const H = p.head || {}, d = H.d ?? 1, HR = 150, hcx = (H.dx || 0), hcy = -540 + (H.dy || 0) - (p.lift || 0);
  head({ x: hcx, y: hcy, R: HR, d, jowl: .9, look: H.look, lid: H.lid ?? .3, wink: H.wink, eye: H.eye, brows: H.brows ?? 'angry', mouth: H.mouth || { type: 'grin', open: .3, w: 110 }, nose: .4, squash: H.squash, tilt: H.tilt,
    over: (dd, X, Y) => {
      for (let i = 0; i < 3; i++) stroke([[X(.5 + i * .06), Y(.16 + i * .1)], [X(.64 + i * .06), Y(.12 + i * .1)]], S.lw * .5, { line: P.dmid });
      for (let i = 0; i < 36; i++) { const a2 = (i % 18) / 17, r = i > 17 ? .1 : 0; shape(ell(X(-.4 + a2 * 1.1), Y(.62 + r + Math.sin(a2 * Math.PI) * .25), 2.4, 2.4, 5), { fill: P.light, stroke: false, boil: 0 }); }
      if (p.cigar !== false) {
        const cx = X(.66), cy = Y(.56), t = p.t || 0, puff = H.puff || 0;
        push(); translate(cx, cy); rotate(dd * -.25 + (H.cigarRot || 0)); scale(dd, 1);
        shape(rr(0, -14, 130, 28, 13), { fill: P.dmid, lw: S.lw * .8, shade: () => shape(rect(0, 4, 130, 11), { fill: P.dark, stroke: false, boil: 0 }) });
        shape(rect(24, -15, 15, 30), { fill: P.light, lw: S.lw * .5 });
        shape(rr(118, -13, 24, 26, 11), { fill: P.pale, lw: S.lw * .6 });
        pop();
        for (let i = 0; i < 3; i++) { const pts = []; for (let j = 0; j <= 10; j++) { const v = j / 10; pts.push([cx + dd * (140 + i * 10) + Math.sin(v * 7 + t * 2 + i * 2) * (8 + v * 26), cy - 40 - v * (200 + i * 40)]); }
          stroke(spline(pts, false, 4), S.lw * (.9 - i * .2), { line: P.pale }); }
        if (puff > 0) for (let i = 0; i < 5; i++) { const a2 = -1.4 + i * .3; shape(ell(cx + dd * (60 + Math.cos(a2) * 120 * puff), cy - 60 + Math.sin(a2) * 90 * puff, 30 * puff + 10, 22 * puff + 8, 16), { fill: P.pale, lw: S.lw * .5, alpha: 1 - puff * .5 }); }
      }
    } });
  // the fedora: crown with a pinch, a black band, a wide brim tipped forward
  push(); translate(hcx + d * 14, hcy - HR * .78 - (H.hatLift || 0)); rotate((p.hatRot ?? -.05) + (H.tilt || 0)); T.scale(.72);
  shape(spline([[-150, 0], [-130, -110], [-60, -142], [0, -120], [60, -142], [130, -110], [150, 0]], true, 6), { fill: P.dark, lw: S.lw, shade: () => shape(rect(60, -160, 100, 170), { fill: P.ink, stroke: false, boil: 0, alpha: .3 }) });
  shape(rect(-152, -34, 304, 34), { fill: P.ink, lw: S.lw * .7 });
  shape(spline([[-250, 6], [-160, -14], [0, -18], [160, -14], [250, 6], [160, 30], [0, 36], [-160, 30]], true, 6), { fill: P.dark, lw: S.lw });
  pop();
  if (p.armR) arm([220, -300], p.armR, P.dark, 70);
  if (p.over) p.over();
  pop();
}
