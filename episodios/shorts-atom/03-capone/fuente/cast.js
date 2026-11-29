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
  // neck + head
  shape(rect(-30, -430, 60, 50), { fill: P.white, lw: S.lw * .8 });
  for (const s of [-1, 1]) shape(ell(s * 118, hy + 10, 22, 32, 14), { fill: P.white, lw: S.lw * .8 });
  shape(ell(0, hy, 118, 150, 40), { fill: P.white, lw: S.lw, shade: () => shape(ell(70, hy + 20, 70, 160, 20), { fill: P.pale, stroke: false, boil: 0 }) });
  // slicked hair with a side parting
  shape(spline([[-120, hy - 20], [-118, hy - 110], [-60, hy - 160], [20, hy - 162], [96, hy - 128], [122, hy - 40], [110, hy - 70], [40, hy - 108], [-40, hy - 112], [-100, hy - 70]], true, 6), { fill: P.ink, lw: S.lw * .8 });
  stroke(quad([-40, hy - 150], [-20, hy - 132], [-44, hy - 112]), S.lw * .5, { line: P.dmid });
  for (const s of [-30, 10, 50]) stroke(quad([s, hy - 150], [s + 30, hy - 140], [s + 50, hy - 116]), S.lw * .35, { line: P.dmid });
  // eyes behind round glasses
  const E = { ...(p.eyes || {}), lidCol: P.white };
  pieEye(-46, hy - 12, 30, 40, { ...E, side: 1 }); pieEye(46, hy - 12, 30, 40, { ...E, side: -1 });
  for (const s of [-1, 1]) stroke(ell(s * 48, hy - 10, 54, 52, 30), S.lw * .9);
  stroke(quad([-6, hy - 16], [0, hy - 24], [6, hy - 16]), S.lw * .8); for (const s of [-1, 1]) stroke([[s * 102, hy - 16], [s * 120, hy - 6]], S.lw * .8);
  if (p.brows) { brow(-48, hy - 76, 46, p.brows, -1); brow(48, hy - 76, 46, p.brows, 1); }
  shape(spline([[-8, hy + 20], [8, hy + 20], [16, hy + 58], [0, hy + 66], [-16, hy + 58]], true, 5), { fill: P.pale, lw: S.lw * .7 });
  const M = p.mouth || { type: 'smile' }; mouth(0, hy + 98, M.w || 70, M.type, M);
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
  // neck + the big jowly head
  shape(rect(-60, -430, 120, 60), { fill: P.white, lw: S.lw * .8 });
  for (const s of [-1, 1]) shape(ell(s * 168, hy + 6, 26, 36, 14), { fill: P.white, lw: S.lw * .8 });
  shape(spline([[-170, hy - 40], [-150, hy - 140], [0, hy - 168], [150, hy - 140], [170, hy - 40], [178, hy + 70], [120, hy + 150], [0, hy + 172], [-120, hy + 150], [-178, hy + 70]], true, 8), { fill: P.white, lw: S.lw, shade: () => {
    shape(ell(110, hy + 30, 90, 190, 20), { fill: P.pale, stroke: false, boil: 0 });
    for (let i = 0; i < 46; i++) { const a = Math.PI * (.08 + .84 * (i % 23) / 22), r = 132 + (i > 22 ? 18 : 0); shape(ell(Math.cos(a) * r * 1.02, hy + 40 + Math.sin(a) * r * .8, 2.2, 2.2, 5), { fill: P.light, stroke: false, boil: 0 }); }
  } });
  // the scar on the left cheek: three short ticks
  for (let i = 0; i < 3; i++) stroke([[-112 + i * 9, hy + 6 + i * 16], [-90 + i * 9, hy + 2 + i * 16]], S.lw * .5, { line: P.dmid });
  const E = { lid: .42, lidTilt: 0, ...(p.eyes || {}), lidCol: P.white };
  pieEye(-58, hy - 20, 34, 40, { ...E, side: 1 }); pieEye(58, hy - 20, 34, 40, { ...E, side: -1 });
  brow(-60, hy - 76, 66, p.brows || 'angry', -1); brow(60, hy - 76, 66, p.brows || 'angry', 1);
  shape(spline([[-26, hy + 6], [26, hy + 6], [34, hy + 54], [0, hy + 66], [-34, hy + 54]], true, 6), { fill: P.pale, lw: S.lw * .8 });
  const M = p.mouth || { type: 'grin', open: .35 }; mouth(0, hy + 104, M.w || 120, M.type, M);
  // the cigar from the right corner of the mouth, its ash and a curl of smoke
  if (p.cigar !== false) {
    const cx = 52, cy = hy + 108;
    push(); translate(cx, cy); rotate(-.22);
    shape(rr(0, -13, 120, 26, 12), { fill: P.dmid, lw: S.lw * .8, shade: () => shape(rect(0, 4, 120, 10), { fill: P.dark, stroke: false, boil: 0 }) });
    shape(rect(22, -14, 14, 28), { fill: P.light, lw: S.lw * .5 });
    shape(rr(110, -12, 22, 24, 10), { fill: P.pale, lw: S.lw * .6 });
    pop();
    const t = p.t || 0;
    // smoke: three thin wavy ribbons that rise and drift (never puffs in a row: those read as thought bubbles)
    for (let i = 0; i < 3; i++) { const pts = []; for (let j = 0; j <= 10; j++) { const v = j / 10; pts.push([cx + 140 + i * 10 + Math.sin(v * 7 + t * 2 + i * 2) * (8 + v * 26), cy - 20 - v * (220 + i * 40)]); }
      stroke(spline(pts, false, 4), S.lw * (.9 - i * .2), { line: P.pale }); }
  }
  // the fedora: crown with a pinch, a black band, a wide brim tipped forward
  push(); translate(0, hy - 120); rotate(p.hatRot || -.05);
  shape(spline([[-150, 0], [-130, -110], [-60, -142], [0, -120], [60, -142], [130, -110], [150, 0]], true, 6), { fill: P.dark, lw: S.lw, shade: () => shape(rect(60, -160, 100, 170), { fill: P.ink, stroke: false, boil: 0, alpha: .3 }) });
  shape(rect(-152, -34, 304, 34), { fill: P.ink, lw: S.lw * .7 });
  shape(spline([[-250, 6], [-160, -14], [0, -18], [160, -14], [250, 6], [160, 30], [0, 36], [-160, 30]], true, 6), { fill: P.dark, lw: S.lw });
  pop();
  if (p.armR) arm([220, -300], p.armR, P.dark, 70);
  if (p.over) p.over();
  pop();
}
