// ============================================================================
// Vesper, painted again: a courier of the neon streets. Cropped jacket with a
// high collar, one long boot and one short, spray cans on the belt, half the
// head shaved, and a visor that shows what her eyes do.
// ============================================================================

import type { RemadeArt } from '.';
import { along, dark, lerp } from '../kit';
import { hex, mix } from '../pixels';
import { BODY, ramp, type Pt, type Ramp, type RigPainter } from '../rig';
import { flat } from './details';
import { dye, sole } from './dye';

export const vesper: RemadeArt = {
  kit: (c) => {
    const skin = ramp(c.skin);
    const hair = ramp(c.hair);
    const pri = ramp(c.primary);
    const sec = ramp(c.secondary);
    const acc = ramp(c.accent);
    const metal = ramp(c.metal);
    const glow: Ramp = [hex(c.glow), mix(hex(c.glow), hex('#ffffff'), 0.5), hex('#ffffff')];

    // Boots with a sole of light
    const shoe = (p: RigPainter, knee: Pt, foot: Pt, z: number, far: boolean) => {
      const f = far ? dark : (r: Ramp) => r;
      const [heel, toe] = sole(knee, foot, z);
      dye(p, heel, toe, 3.6, z, f(pri), (d, s) => (s > 0.42 ? f(acc) : d > 1 && d < 2.2 ? f(sec) : null));
    };

    return {
      body: { ...BODY, legR: [3.6, 2.9, 2.5], armR: [3, 2.4, 2], waist: 4, chest: 5.7, shoulder: 4 },
      upper: pri,
      fore: sec,
      hand: acc,
      handR: 2.5,
      thigh: sec,
      shin: sec,
      boot: pri,
      bootR: 2.7,
      // A cropped jacket, open over a dark top, and a bare waist
      trunk: (u, v) => {
        if (u < 0.12) return sec;
        if (u < 0.38) return v > 0.2 && v < 0.36 ? flat(skin[0]) : skin;
        if (u < 0.47) return acc;
        if (v > 0.12 && v < 0.62) return v < 0.26 ? acc : sec;
        return Math.floor(u * 8 + v * 2 + 8) % 3 === 0 ? flat(pri[0]) : pri;
      },
      behind: (p, b, pose, ph) => {
        const z = b.zoom;
        const at: Pt = [b.neck[0] - 3 * z, b.neck[1] + 1 * z];
        p.ribbon(at, [pose.wind[0] * 0.85, pose.wind[1] - 5], z, 15, 1.7, dark(acc), ph + 2);
        p.end();
        p.ribbon(at, pose.wind, z, 21, 2.1, acc, ph);
        p.end();
      },
      over: (p, b, pose, ph) => {
        const z = b.zoom;
        // The far arm has no sleeve, only a band on the wrist
        dye(p, b.elbowF, b.handF, 3, z, dark(sec), (d) => (d > 4.6 ? null : dark(skin)));
        dye(p, b.kneeF, b.footF, 3.4, z, dark(sec), (d) => (d > 6 && d < 7.4 ? dark(acc) : null));
        shoe(p, b.kneeF, b.footF, z, true);
        // Near leg: a stripe of neon, and the long boot up to the knee
        dye(p, b.hipN, b.kneeN, 4, z, sec, (d, s) => (d > 2 && d < 7.6 && Math.abs(s - 0.1) < 0.2 ? acc : null));
        dye(p, b.kneeN, b.footN, 4, z, sec, (d) => (d < -1.2 ? null : d < 0.2 ? acc : Math.abs(d - 4.6) < 0.6 ? sec : pri));
        shoe(p, b.kneeN, b.footN, z, false);
        // The longer side of the jacket flies, with its piping
        const hem: Pt = [b.hip[0] - 3.4 * z, b.hip[1] - 4 * z];
        p.ribbon(hem, [pose.wind[0] * 0.7, -6], z, 13, 2.5, acc, ph);
        p.ribbon([hem[0], hem[1] - 1 * z], [pose.wind[0] * 0.7, -6], z, 12, 2, pri, ph);
        p.end();
        // Belt and spray cans
        const y = b.hip[1] - 1.4 * z;
        p.limb([b.hip[0] - 3.6 * z, y - 0.4 * z], [b.hip[0] + 3.8 * z, y], 1.3 * z, 1.3 * z, metal);
        p.end();
        for (const [x, c1] of [[-4, hair], [-0.4, glow]] as Array<[number, Ramp]>) {
          const top: Pt = [b.hip[0] + x * z, y + 0.6 * z];
          const low: Pt = [top[0] - pose.wind[0] * 0.05 * z, top[1] + 3.6 * z];
          p.limb([top[0], top[1] - 1.4 * z], top, 0.6 * z, 0.6 * z, metal);
          p.limb([top[0], top[1] + 1 * z], low, 1.6 * z, 1.6 * z, c1);
          p.end();
        }
        // A collar that covers the nape
        p.limb([b.neck[0] - 5 * z, b.neck[1] - 3.4 * z], [b.neck[0] - 3 * z, b.neck[1] + 2.4 * z], 1.8 * z, 2.6 * z, sec);
        p.limb([b.neck[0] - 3 * z, b.neck[1] + 2.4 * z], [b.neck[0] + 4 * z, b.neck[1] + 1.8 * z], 2.4 * z, 1.8 * z, sec);
        p.end();
        dye(p, [b.neck[0] - 4 * z, b.neck[1] + 1 * z], [b.neck[0] + 5 * z, b.neck[1] + 0.4 * z], 1, z, sec, () => acc);
        dye(p, [b.neck[0] - 6.6 * z, b.neck[1] - 4 * z], [b.neck[0] - 5.4 * z, b.neck[1] + 3 * z], 1.2, z, sec, () => acc);
      },
      front: (p, b) => {
        const z = b.zoom;
        // The sleeve is wide, with two bands and a cuff
        const low = lerp(b.shoulderN, b.elbowN, 0.8);
        p.limb([b.shoulderN[0] - 0.4 * z, b.shoulderN[1]], low, 3.5 * z, 3.2 * z, pri);
        p.end();
        dye(p, b.shoulderN, b.elbowN, 3.8, z, pri, (d) => (Math.abs(d - 1.4) < 0.6 ? acc : d > 6.6 && d < 7.8 ? acc : null));
        // A long glove without fingers
        dye(p, b.elbowN, b.handN, 3, z, sec, (d, s) => (d > 5 && d < 6.2 ? acc : Math.abs(s) < 0.16 && d < 5 ? flat(sec[2]) : null));
        const tip: Pt = [b.handN[0] * 1.4 - b.elbowN[0] * 0.4, b.handN[1] * 1.4 - b.elbowN[1] * 0.4];
        dye(p, b.elbowN, tip, 3, z, acc, (d, s) => (d > 8.6 ? (Math.abs(Math.abs(s) - 0.3) < 0.15 ? flat(skin[0]) : skin) : null));
      },
      weapon: (p, b, pose) => {
        const z = b.zoom;
        if (pose.prop === 'spark') {
          for (let i = 0; i < 6; i++) p.limb(along(b.handN, i * 60 + 15, 3 * z), along(b.handN, i * 60 + 15, (i % 2 ? 8.4 : 6.4) * z), 1.3 * z, 0.4 * z, acc);
          p.ball(b.handN, 4.4 * z, glow);
          p.end(hex(c.accent));
        }
        if (pose.prop !== 'blade') return;
        const a = b.turn(pose.weapon);
        for (const [hand, turn] of [[b.handF, a + 8], [b.handN, a]] as Array<[Pt, number]>) {
          // Light around, white inside, and the guard it comes out of
          p.limb(along(hand, turn, 2 * z), along(hand, turn, 9 * z), 1.9 * z, 1.9 * z, acc);
          p.limb(along(hand, turn, 9 * z), along(hand, turn, 15.4 * z), 1.9 * z, 0.4 * z, acc);
          p.limb(along(hand, turn, 2 * z), along(hand, turn, 13.4 * z), 1.1 * z, 0.5 * z, flat(glow[2]));
          p.end(hex(c.accent));
          p.limb(along(along(hand, turn, 2.6 * z), turn + 90, 2.4 * z), along(along(hand, turn, 2.6 * z), turn - 90, 2.4 * z), 0.8 * z, 0.8 * z, metal);
          p.end();
        }
      },
    };
  },
  // All the hair to one side. The visor draws her eyes
  head: {
    calm: [
      '............hh.hh.....',
      '......hhhhihhhhhhh.h..',
      '...hhhhhiihhhhhhhhhhh.',
      '..hhhhiihhhhiihhhhhhh.',
      '.hhhiihhhhiihhhhhhhhhh',
      'hhhiihhhiihhhhhhhHhhhh',
      '.hhihhhhihhhhhhHhhhhHh',
      '..HHhhhhhhhhhHHhhhHhhh',
      '..HHHHHhhhHHssHhhhHhh.',
      '..HSHHHHHHssssHhhH.hh.',
      '..HHSHkkkkkkkkkkkkkh..',
      '..HHHamgggggggggggkh..',
      '..HSHnmgkkkkggkkkgkH..',
      '..HHHnmggkkkgggkkgkH..',
      '..HHHnmgggggggggggk...',
      '...HHSkkkkkkkkkkkk....',
      '...hhSsssssssssS......',
      '..hhH.SssssssSs.......',
      '..hH..SSsssrrs........',
      '.hh....SSssss.........',
      '.h.......SSs..........',
    ],
    shout: {
      11: '..HHHamgkkgggggkkgkh..',
      12: '..HSHnmgkkkkgkkkkgkH..',
      13: '..HHHnmgggkkgkkgggkH..',
      17: '..hhH.SssssrrrS.......',
      18: '..hH..SSssrwwr........',
      19: '.hh....SSssrr.........',
    },
    hurt: {
      11: '..HHHamgkgkgggkgkgkh..',
      12: '..HSHnmggkgggggkggkH..',
      13: '..HHHnmgkgkgggkgkgkH..',
      18: '..hH..SSssrrrr........',
    },
  },
  face: [4, 14],
  poses: {
    // Lying on the ground, not under it
    down: { hip: [0, 12], spin: -90, lean: 0, footN: [3, -14], footF: [-1, -13], handN: [3, 8], handF: [6, 9], face: 'hurt', wind: [2, 6] },
  },
};
