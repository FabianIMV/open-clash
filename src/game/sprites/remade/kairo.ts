// ============================================================================
// Kairo, painted again: a gi torn by the wind, bandages from the elbow to the
// knuckles and from the knee to the shoe, and the mark of the gale on his belt.
// ============================================================================

import type { RemadeArt } from '.';
import { clamp } from '../art';
import { along, dark, lerp, RAD } from '../kit';
import { BODY, ramp, type Pt, type Ramp, type RigPainter } from '../rig';
import { flat } from './details';
import { dye, sole, stamp } from './dye';

export const kairo: RemadeArt = {
  kit: (c) => {
    const skin = ramp(c.skin);
    const pri = ramp(c.primary);
    const sec = ramp(c.secondary);
    const acc = ramp(c.accent);
    const metal = ramp(c.metal);
    const boot = ramp(c.boot);
    const fold: Ramp = [sec[0], metal[1], sec[1]];
    const gap: Ramp = [metal[0], metal[0], metal[1]];

    // Bandages: a gap every three pixels, at a slant
    const wrap = (d: number, side: number): Ramp => (Math.floor(d + side * 1.2 + 30) % 3 === 0 ? gap : sec);
    // An edge torn by the wind
    const torn = (side: number): number => [2.2, 0, 1.4, 3, 0.6][clamp(Math.floor((side + 1) * 2.5), 0, 4)];

    const leg = (p: RigPainter, hip: Pt, knee: Pt, foot: Pt, z: number, far: boolean) => {
      const f = far ? dark : (r: Ramp) => r;
      // The gi over the thigh, with its shadow
      dye(p, hip, knee, 5, z, f(pri), (d, s) => {
        const end = 5.6 + torn(s);
        if (d > end + 1) return null;
        return d > end ? f(flat(pri[0])) : Math.abs(s * 2 + 0.3 - d * 0.12) < 0.24 ? f(fold) : f(sec);
      });
      // Trousers gathered under the knee, and bandages down to the shoe
      dye(p, knee, foot, 4.6, z, f(pri), (d, s) => (d > 4 ? f(wrap(d, s)) : d > 2.8 ? f(flat(pri[0])) : null));
      const [heel, toe] = sole(knee, foot, z);
      dye(p, heel, toe, 3.4, z, f(boot), (d, side) => (side > 0.4 ? f(flat(boot[0])) : d > 0.4 && d < 1.8 ? f(acc) : null));
    };

    return {
      body: { ...BODY, legR: [4.6, 4.1, 2.6], armR: [3.2, 2.7, 2.5], waist: 4.8, chest: 6.8 },
      upper: skin,
      fore: sec,
      hand: skin,
      handR: 2.8,
      thigh: pri,
      shin: pri,
      boot,
      bootR: 2.5,
      // A gi crossed at the chest, with its blue edge and its folds
      trunk: (u, v) => {
        const edge = 0.02 + (u - 0.4) * 1.15;
        if (u > 0.4 && v > 0.55 - edge && v < 0.3 + edge) return u < 0.66 && v > 0.25 && v < 0.4 ? flat(skin[0]) : skin;
        if (u > 0.3 && Math.abs(v - (0.42 - edge)) < 0.14) return pri;
        if (u > 0.4 && v > 0.3 + edge && v < 0.52 + edge) return pri;
        return Math.floor(u * 9 + v * 2.2 + 9) % 3 === 0 && v < 0.2 ? fold : sec;
      },
      behind: (p, b, pose, ph) => {
        const z = b.zoom;
        const [wx, wy] = pose.wind;
        // The headband, that never sits still
        const knot: Pt = [b.neck[0] - 7 * z, b.neck[1] - 8 * z];
        p.ribbon(knot, [wx * 0.8, wy - 6], z, 15, 1.4, dark(acc), ph + 2);
        p.end();
        p.ribbon(knot, [wx, wy + 1], z, 20, 1.7, acc, ph);
        p.end();
        // The back of the gi, in rags, with the mark of the gale
        const from: Pt = [b.hip[0] - 3 * z, b.hip[1]];
        const to: Pt = [from[0] - (wx * 0.75 + 1) * z, Math.min(b.ground[1], from[1] + (12 + wy * 0.4 + Math.sin(ph)) * z)];
        const a = Math.atan2(-(to[1] - from[1]), to[0] - from[0]) / RAD;
        const mid = lerp(from, to, 0.6);
        p.limb(from, mid, 2.6 * z, 3.9 * z, sec);
        for (const [s, long] of [[-2.6, 6], [0.4, 4.6], [2.8, 7.4]]) {
          const [x, y] = along(along(mid, a - 90, s * 1.2 * z), a, long * z);
          p.limb(along(mid, a - 90, s * z), [x, Math.min(y, b.ground[1] + 2 * z)], 1.7 * z, 0.4 * z, sec);
        }
        p.end();
        stamp(p, mid, z, ['.xxx.', 'x...x', '..x.x', '....x', 'xxxx.'], pri[1]);
      },
      over: (p, b, pose, ph) => {
        const z = b.zoom;
        dye(p, b.elbowF, b.handF, 3.4, z, dark(sec), (d, s) => dark(wrap(d, s)));
        leg(p, b.hipF, b.kneeF, b.footF, z, true);
        leg(p, b.hipN, b.kneeN, b.footN, z, false);
        // A thick sash, its two ends and its knot
        const wx = pose.wind[0] * 0.35 - 1;
        const at: Pt = [b.hip[0] + 3 * z, b.hip[1] - 1.4 * z];
        p.ribbon(at, [wx + 3, -7], z, 8, 1.3, dark(acc), ph + 2);
        p.ribbon(at, [wx, -9], z, 12, 1.4, acc, ph);
        p.end();
        const [l, r]: [Pt, Pt] = [[b.hip[0] - 4.2 * z, b.hip[1] - 2 * z], [b.hip[0] + 4.4 * z, b.hip[1] - 2 * z]];
        p.limb(l, r, 1.9 * z, 1.9 * z, acc);
        p.end();
        dye(p, l, r, 2.4, z, acc, (d, s) => (Math.abs(s + 0.5 - d * 0.1) < 0.2 ? flat(acc[0]) : null));
        p.ball(at, 1.9 * z, acc);
        p.end(acc[0]);
      },
      front: (p, b) => {
        const z = b.zoom;
        dye(p, b.elbowN, b.handN, 3.4, z, sec, wrap);
        // The bandage goes on around the palm, and the fingers are out
        dye(p, b.elbowN, along(b.handN, Math.atan2(b.elbowN[1] - b.handN[1], b.handN[0] - b.elbowN[0]) / RAD, 3 * z), 3.4, z, skin, (d, s) => (d > 5 && d < 8.6 ? wrap(d, s) : d > 9 && Math.abs(Math.abs(s) - 0.28) < 0.14 ? flat(skin[0]) : null));
        // What is left of the sleeve
        dye(p, b.shoulderN, b.elbowN, 3.6, z, skin, (d, s) => {
          const end = 1.4 + torn(s) * 0.4;
          return d < end - 1 ? sec : d < end ? pri : null;
        });
      },
    };
  },
  // A tail of hair full of wind, and locks that fall over the headband
  head: {
    calm: [
      '....hh..............',
      '.hh..hih............',
      '..hhhhiihh..........',
      '....hhhiihh.........',
      '.hhhhihhiih.........',
      '...HHhhhhhaa........',
      '......HHaaA..h......',
      '....hhhhhhhhhh.hh...',
      '..hhhiihhhhiihhhh...',
      'hhhhiihhhhiihhihhh..',
      '..hhihhhHhihhhihhhh.',
      '.HhhhhhHhhhhHhhHhhH.',
      '..aaaaaahaahhahhaha.',
      '.aAAaaaahhaahhaaha..',
      '.aAhhsSHhHHsshHHH...',
      '..hhsssskkkksskkk...',
      '...HssSswwpksswpk...',
      '...HSsSsswpssswps...',
      '....Sssssssssssss...',
      '....SSsssssSsss.....',
      '.....SSssssrrs......',
      '......SSsssss.......',
      '.......SSSs.........',
    ],
    shout: {
      19: '....SSssssSkkks.....',
      20: '.....SSsssrwwr......',
      21: '......SSssrrr.......',
    },
    hurt: {
      15: '..hhssskkksssskks...',
      16: '...HssSsskkksskkk...',
      17: '...HSsSskkssskkss...',
      20: '.....SSsssrrrr......',
    },
  },
  face: [2, 25],
  poses: {
    // Lying on the ground, not under it
    down: { hip: [0, 12], spin: -90, lean: 0, footN: [3, -14], footF: [-1, -13], handN: [3, 8], handF: [6, 9], face: 'hurt', wind: [2, 6] },
    // A fist up, and the other hand at rest
    win_b: { hip: [0, 0], lean: -5, tilt: -4, footN: [-7, 0], footF: [7, 0], handN: [-5, 8], handF: [14, -11], face: 'shout', wind: [11, -3] },
  },
};
