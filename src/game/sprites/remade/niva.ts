// ============================================================================
// Niva, painted again: the skater. A navy coat with white fur and silver frogs,
// a skirt in three layers like frozen petals, long gloves, a braid around her
// white hair with icicle pins, and boots with a crystal blade.
// ============================================================================

import type { HeadArt } from '../heads';
import { along, dark, lerp, skirt, type Kit } from '../kit';
import { hex, mix } from '../pixels';
import { BODY, ramp, type Pt, type Ramp } from '../rig';
import { dot, drape, fist, flat, legRows, seam, skull, torso, tube } from './details';
import type { RemadeArt } from './index';

const head: HeadArt = {
  calm: [
    '..........g.......',
    '......g...m...g...',
    '...g..m..gm..gm...',
    '...mg.mg.mm..mm...',
    '...ihHihHihHihHh..',
    '..hiHhiHhiHhiHhih.',
    '.HhHHhHHhHHhHHhHHH',
    '.hhhhhhhhhhhhhhhhh',
    'hhiihhhhhhHhhhhhhh',
    'hiihhhhhhHhhHhhhhH',
    'hihhhhHHsshHssHhhH',
    'hihhhHskkkksskkkhH',
    'hhihhHskwmksswmkhH',
    'hhhhhHsssgksssgkhH',
    'HhhhHHsssssssssshH',
    '.HhhhHSaassssssahH',
    '.hHhhHHSssssaasHh.',
    '..HhHhHSSsssssH...',
    '...HH.H.SSss.H....',
    '.........SS.......',
  ],
  shout: {
    15: '.HhhhHSaasssrrrahH',
    16: '.hHhhHHSsssrwwrHh.',
    17: '..HhHhHSSsssrrH...',
  },
  hurt: {
    11: 'hihhhHskssssssskhH',
    12: 'hhihhHsskkssskkshH',
    13: 'hhhhhHskkssssskkhH',
    16: '.hHhhHHSsssrrrsHh.',
  },
};

const kit: RemadeArt['kit'] = (c): Kit => {
  const pri = ramp(c.primary);
  const sec = ramp(c.secondary);
  const acc = ramp(c.accent);
  const metal = ramp(c.metal);
  const hair = ramp(c.hair);
  const boot = ramp(c.boot);
  const white = hex('#ffffff');
  const glow: Ramp = [hex(c.glow), mix(hex(c.glow), white, 0.5), white];

  return {
    body: { ...BODY, legs: [11, 11], legR: [3.3, 2.6, 2.1], armR: [2.5, 2.1, 1.9], torso: 13.5, waist: 3.7, chest: 5.4, shoulder: 3.8 },
    upper: pri,
    fore: sec,
    hand: sec,
    handR: 2.1,
    thigh: boot,
    shin: boot,
    boot,
    bootR: 2.2,
    // The coat, with fur down the front
    trunk: (_, v) => (v > 0.14 && v < 0.5 ? sec : pri),
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      // Two long ribbons and the bow they come from
      const knot: Pt = [b.hip[0] - 3.4 * z, b.hip[1] - 2 * z];
      p.ribbon(knot, [pose.wind[0] * 0.75, pose.wind[1] - 6], z, 17, 1.6, dark(acc), ph + 2);
      p.end();
      p.ribbon(knot, [pose.wind[0] * 0.95, pose.wind[1]], z, 21, 1.9, acc, ph);
      p.end();
      // A loose tail of hair, tied low
      const nape = skull(b, pose)(-5, 5);
      p.ribbon(nape, [pose.wind[0] * 0.6, pose.wind[1] - 5], z, 14, 2.3, hair, ph + 1);
      p.end();
      p.ball(nape, 2 * z, acc);
      p.end();
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      const at = torso(b);
      const blow = pose.wind[0] * 0.3 + Math.sin(ph) * 0.6;
      // Boots: laces, fur at the top and a crystal blade
      for (const [k, f, far] of [[b.kneeF, b.footF, true], [b.kneeN, b.footN, false]] as Array<[Pt, Pt, boolean]>) {
        const g = (r: Ramp) => (far ? dark(r) : r);
        const d = Math.hypot(f[0] - k[0], f[1] - k[1]) || 1;
        const [ux, uy] = [(f[0] - k[0]) / d, (f[1] - k[1]) / d];
        const on = (down: number, fwd: number): Pt => [f[0] + (ux * down + uy * fwd) * z, f[1] + (uy * down - ux * fwd) * z];
        p.limb(on(3.2, -3), on(3.2, 4.4), 0.8 * z, 0.8 * z, g(metal));
        p.limb(on(3, 4.4), on(1.4, 7.6), 0.8 * z, 0.4 * z, g(glow));
        p.end();
        p.limb(lerp(k, f, 0.5), f, 2.6 * z, 2.5 * z, g(pri));
        p.limb(f, on(0.2, 3.4), 2.4 * z, 1.9 * z, g(pri));
        for (const y of [-4.6, -2.8, -1]) dot(p, on(y, 1.3), z, g(metal)[2]);
        p.end();
        p.limb(on(-6.6, -1.6), on(-6.6, 1.6), 1.7 * z, 1.7 * z, g(sec));
        p.end();
      }
      // The skirt: petals of ice below, then navy, then a short one with fur
      const petals = (long: number, pad: number, n: number, c1: Ramp, tip: Ramp, deep: number) => {
        drape(p, legRows(b, long, pad, blow), (s, t) => {
          const k = Math.abs(((s * n + 0.1) % 1) - 0.5) * 2; // 0 in the middle of a petal
          const end = 1 - k * k * deep;
          if (t > end) return null;
          return t > end - 0.2 ? tip[1] : k > 0.82 || s < 0.14 ? c1[0] : s > 0.72 ? c1[2] : c1[1];
        }, 1.4 * z);
        p.end();
      };
      petals(1.02, 5, 3, metal, glow, 0.36);
      skirt(p, b, 0.36, 3.7, pri);
      petals(0.66, 5.2, 3, pri, sec, 0.24);
      // Sash, and its bow at the back
      p.limb(at(1.6, -3.8), at(1.4, 4), 1.4 * z, 1.4 * z, acc);
      p.end();
      p.limb(at(1.6, -4), at(4, -7.4), 0.8 * z, 1.7 * z, acc);
      p.limb(at(1.2, -4), at(-0.6, -7.6), 0.8 * z, 1.6 * z, acc);
      p.end();
      // Fur on the chest with three silver frogs
      p.limb(at(3.4, 1.8), at(10.4, 2), 1.5 * z, 1.8 * z, sec);
      for (const y of [4, 6.6, 9.2]) seam(p, at(y, 0.4), at(y, 3.4), z, metal[0]);
      p.end();
      // The collar
      p.limb(at(12.4, -4), at(11.6, 4), 2.4 * z, 2.1 * z, sec);
      p.end();
      p.ball(at(10.6, 2.4), 1.5 * z, acc);
      dot(p, at(10.8, 2.6), z, acc[2]);
      p.end();
    },
    front: (p, b) => {
      const z = b.zoom;
      const { shoulderN: s, elbowN: e, handN: h } = b;
      // A short puffed sleeve with fur, and a glove over the elbow
      tube(p, lerp(s, e, 0.6), h, 2.3 * z, 1.9 * z, (t) => (t < 0.16 || (t > 0.66 && t < 0.76) ? metal : sec));
      p.end();
      fist(p, e, h, z, 2, sec);
      p.limb(lerp(s, e, 0.1), lerp(s, e, 0.52), 3.3 * z, 3.4 * z, pri);
      seam(p, lerp(s, e, 0), lerp(s, e, 0.4), z, metal[1]);
      p.end();
      const cuff = lerp(s, e, 0.66);
      const a = Math.atan2(e[1] - s[1], e[0] - s[0]) + Math.PI / 2;
      const [cx, cy] = [Math.cos(a) * 2.2 * z, Math.sin(a) * 2.2 * z];
      p.limb([cuff[0] - cx, cuff[1] - cy], [cuff[0] + cx, cuff[1] + cy], 1.5 * z, 1.5 * z, sec);
      p.end();
    },
    weapon: (p, b, pose) => {
      if (pose.prop !== 'ice') return;
      const z = b.zoom;
      // A snowflake
      for (let i = 0; i < 6; i++) {
        const deg = i * 60 + 12;
        p.limb(b.handN, along(b.handN, deg, 8 * z), 1.2 * z, 0.5 * z, glow);
        p.ball(along(b.handN, deg, 5 * z), 1.5 * z, glow);
      }
      p.ball(b.handN, 2 * z, flat(white));
      p.end(pri[1]);
    },
  };
};

export const niva: RemadeArt = {
  kit,
  head,
  headAt: [0, 1],
  face: [0, 14],
  // Both arms open, so that the snowflakes do not cover her face
  poses: { win_b: { hip: [0, -1], lean: 2, tilt: -8, footN: [-2, 0], footF: [3, 11], handN: [-12, -11], handF: [11, -12], prop: 'ice', wind: [9, -8] } },
};
