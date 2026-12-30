// ============================================================================
// Tambo, painted again: the drummer on the day of the feast. The great drum on
// his back, braids with beads, a shoulder piece of straw, painted stripes on the
// arms and the face, and a cloth of zigzags at the waist.
// ============================================================================

import type { HeadArt } from '../heads';
import { along, dark, lerp, skirt, type Kit } from '../kit';
import { hex, mix } from '../pixels';
import { ramp, type Pt, type Ramp } from '../rig';
import { dot, drape, fist, legRows, seam, skull, torso, tube } from './details';
import type { RemadeArt } from './index';

const head: HeadArt = {
  calm: [
    '....aa..aa..aa....',
    '...hhhhhhhhhhhh...',
    '..hhihHhihHhihHh..',
    '..hihHhihHhihHhih.',
    '.hhihHhihHhihHhihh',
    '.hhhhhhhhhhhhhhhhh',
    '.PpppppppppppppppP',
    '.PtptptptptptptptP',
    '.PPPPPPPPPPPPPPPPP',
    '.hhHSsssssssssss..',
    '.hhHskkksssskkks..',
    '.ahHssSwkssSwkss..',
    '.hhSssssssssssss..',
    '.hhSsssssSSssssss.',
    '.ahSaaasskksaaass.',
    '.hhSsttssssssttss.',
    '.hhSSsskssssskss..',
    '.a.SSSsskkkkkss...',
    '...hSSSsssssss....',
    '......SSSss.......',
  ],
  shout: {
    10: '.hhHsskkssskksss..',
    16: '.hhSSskkkkkkksss..',
    17: '.a.SSSskrrrrkss...',
    18: '...hSSSskkkkss....',
  },
  hurt: {
    10: '.hhHssskkskkssss..',
    11: '.ahHskkssssskkks..',
    16: '.hhSSssskkkkssss..',
    17: '.a.SSSsskrrksss...',
  },
};

const kit: RemadeArt['kit'] = (c): Kit => {
  const pri = ramp(c.primary);
  const sec = ramp(c.secondary);
  const acc = ramp(c.accent);
  const metal = ramp(c.metal);
  const skin = ramp(c.skin);
  const hair = ramp(c.hair);
  const boot = ramp(c.boot);
  const wood = ramp('#a8713c');
  const glow: Ramp = [hex(c.glow), mix(hex(c.glow), hex('#ffffff'), 0.5), hex('#ffffff')];
  const shade: Ramp = [skin[0], skin[0], skin[1]];

  return {
    body: { legs: [9.5, 10], arms: [8.5, 8], legR: [4.5, 3.7, 3.1], armR: [4, 3.4, 2.9], torso: 14, waist: 6.2, chest: 8.8, shoulder: 6.2 },
    upper: skin,
    fore: skin,
    hand: skin,
    handR: 2.9,
    thigh: pri,
    shin: skin,
    boot,
    bootR: 2.7,
    // Bare chest, big and proud, under an open vest with a yellow edge
    trunk: (u, v) => {
      if (v < -0.2 || v > 0.86) return pri;
      if (v < -0.04) return sec;
      const pec = u > 0.5 && u < 0.58;
      return pec || (u < 0.5 && Math.abs(v - 0.4) < 0.08) ? shade : skin;
    },
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      // The great drum on his back: hoop, ropes, skin and its painted wheel
      const at: Pt = [b.neck[0] - 10.6 * z, b.neck[1] + 3 * z];
      p.ball(at, 11 * z, boot);
      p.end();
      p.ball(at, 10.2 * z, acc);
      for (let i = 0; i < 10; i++) dot(p, along(at, i * 36 + 8, 9.2 * z), z, sec[2], 0.9);
      p.ball(at, 7.8 * z, metal);
      for (let i = 0; i < 3; i++) p.limb(along(at, ph * 3 + i * 120, 1.4 * z), along(at, ph * 3 + i * 120 + 50, 5.6 * z), 1.4 * z, 0.5 * z, acc);
      p.end();
      // A braid behind the ear, with a bead at the end
      const root = skull(b, pose)(-7, 3);
      for (let i = 0; i <= 5; i++) {
        const t = i / 5;
        const q: Pt = [root[0] - pose.wind[0] * 0.7 * t * z, root[1] + (4.6 * t - pose.wind[1] * 0.5 * t + Math.sin(ph + t * 4) * t) * z];
        p.ball(q, (i === 5 ? 2.1 : 1.8) * z, i === 5 ? acc : i % 2 ? hair : [hair[0], hair[0], hair[2]]);
      }
      p.end();
      p.ribbon([b.hip[0] - 4 * z, b.hip[1] - 1 * z], [pose.wind[0] * 0.6, -6], z, 13, 2.4, sec, ph);
      p.end();
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      const at = torso(b);
      // Shins wrapped in cloth, and strong boots with a pale cuff
      for (const [k, f, far] of [[b.kneeF, b.footF, true], [b.kneeN, b.footN, false]] as Array<[Pt, Pt, boolean]>) {
        const g = (r: Ramp) => (far ? dark(r) : r);
        const d = Math.hypot(f[0] - k[0], f[1] - k[1]) || 1;
        const [ux, uy] = [(f[0] - k[0]) / d, (f[1] - k[1]) / d];
        const to = (down: number, fwd: number): Pt => [f[0] + (ux * down + uy * fwd) * z, f[1] + (uy * down - ux * fwd) * z];
        tube(p, lerp(k, f, 0.2), lerp(k, f, 0.8), 3.9 * z, 3.5 * z, (t) => g(t > 0.44 && t < 0.62 ? acc : sec));
        p.end();
        p.limb(to(-1.4, 0), to(0, 0), 3 * z, 3 * z, g(boot));
        p.limb(to(0, -0.8), to(0.2, 4), 2.9 * z, 2.5 * z, g(boot));
        seam(p, to(2.4, -2), to(2.2, 5), z, g(metal)[0]);
        p.end();
        p.limb(to(-4, -2), to(-4, 2.2), 1.4 * z, 1.4 * z, g(metal));
        p.end();
      }
      // The cloth at the waist, woven in zigzags
      skirt(p, b, 0.4, 4.8, pri);
      drape(p, legRows(b, 0.86, 5.4, pose.wind[0] * 0.2 + Math.sin(ph) * 0.5), (s, t) => {
        const tooth = Math.abs(((s * 3) % 1) - 0.5) * 2;
        const y = t + tooth * 0.3;
        const tone = s < 0.2 ? 0 : s > 0.75 ? 2 : 1;
        return (t > 0.86 ? acc : y > 0.6 && y < 0.82 ? sec : pri)[tone];
      }, 1.6 * z);
      p.end();
      // Harness across the chest, with its studs
      p.limb(at(12.6, -5), at(2.4, 5), 1.5 * z, 1.5 * z, boot);
      for (const k of [0.3, 0.55, 0.8]) dot(p, lerp(at(12.6, -5), at(2.4, 5), k), z, sec[2]);
      p.end();
      // Belt, and the drum he plays: hoops, ropes and the skin in front
      p.limb(at(1.4, -6), at(1, 6), 1.7 * z, 1.7 * z, sec);
      p.end();
      p.limb(at(0.4, 2.4), at(-0.4, 6.6), 4.5 * z, 4.4 * z, acc);
      for (const y of [-2.4, 1.2]) {
        seam(p, at(y + 0.4, 1.4), at(y + 2, 3.4), z, sec[1]);
        seam(p, at(y + 2, 3.4), at(y, 5.6), z, sec[1]);
      }
      p.end();
      p.limb(at(2.6, 7), at(-3.4, 6.8), 1.6 * z, 1.6 * z, boot);
      p.end();
      p.ball(at(-0.5, 8), 3.7 * z, metal);
      dot(p, at(-0.5, 8.4), z, acc[1], 1.5);
      p.end();
      // Big beads around the neck
      for (let i = 0; i < 6; i++) p.ball(at(12.2 - Math.sin((i / 5) * Math.PI) * 3.6, -4.4 + i * 2.1), 1.5 * z, i % 2 ? sec : acc);
      p.end();
    },
    weapon: (p, b, pose) => {
      const z = b.zoom;
      const a = b.turn(pose.weapon);
      const storm = pose.prop === 'storm';
      for (const [hand, deg] of [[b.handF, a - 14], [b.handN, a]] as Array<[Pt, number]>) {
        const on = (d: number) => along(hand, deg, d * z);
        p.limb(on(-3.4), on(12), 1.2 * z, 1.5 * z, wood);
        p.limb(on(3.6), on(4.6), 1.6 * z, 1.6 * z, pri);
        p.end();
        // The padded head, tied with a cord
        const top = on(14.8);
        if (storm) for (let i = 0; i < 6; i++) p.limb(top, along(top, deg + i * 60 + 20, (i % 2 ? 6.6 : 5.4) * z), 1.6 * z, 0.4 * z, sec);
        p.ball(top, (storm ? 4 : 3.3) * z, storm ? glow : acc);
        p.end(storm ? acc[1] : undefined);
        p.limb(on(11.2), on(11.6), 1.7 * z, 1.7 * z, sec);
        p.end();
      }
    },
    front: (p, b, pose) => {
      const z = b.zoom;
      const { shoulderN: s, elbowN: e, handN: h } = b;
      // Painted stripes on the arm
      tube(p, s, e, 4 * z, 3.5 * z, (t) => (t > 0.72 && t < 0.86 ? sec : skin));
      p.end();
      fist(p, e, h, z, 2.9, skin);
      // Beads at the wrist
      const d = Math.hypot(h[0] - e[0], h[1] - e[1]) || 1;
      const [nx, ny] = [-(h[1] - e[1]) / d, (h[0] - e[0]) / d];
      const wrist = lerp(e, h, 0.56);
      for (let i = -1; i <= 1; i++) p.ball([wrist[0] + nx * i * 2.2 * z, wrist[1] + ny * i * 2.2 * z], 1.6 * z, i ? sec : acc);
      p.end();
      // Straw over the shoulder, under a round guard
      const o: Pt = [s[0] - 0.6 * z, s[1] - 1.2 * z];
      const blow = pose.wind[0] * 0.8;
      for (let i = 0; i < 6; i++) {
        const deg = b.turn(-176 - blow + i * 22);
        p.limb(o, along(o, deg, (i % 2 ? 5.8 : 5) * z), 2.4 * z, 1.1 * z, sec);
      }
      for (let i = 0; i < 5; i++) seam(p, along(o, b.turn(-165 - blow + i * 22), 4 * z), along(o, b.turn(-165 - blow + i * 22), 5.4 * z), z, sec[0]);
      p.end();
      p.ball(o, 3.3 * z, pri);
      p.end();
      p.ball([o[0] - 0.2 * z, o[1] - 0.2 * z], 1.6 * z, metal);
      p.end();
    },
  };
};

export const tambo: RemadeArt = {
  kit,
  head,
  headAt: [0, 1],
  palette: (c) => ({ t: ramp(c.secondary)[1] }),
  face: [0, 12],
  // The sticks up in front of him, away from his smile
  poses: {
    stand: { hip: [0, 3], lean: 3, footN: [-11, 0], footF: [10, 0], handN: [6, 6], handF: [14, 1], weapon: 56 },
    crouch: { hip: [-1, 10], lean: 14, footN: [-9, 0], footF: [9, 0], handN: [6, 6], handF: [13, 2], weapon: 48 },
    dash: { hip: [3, 2], lean: 32, footN: [-14, 4], footF: [8, 0], handN: [-9, 6], handF: [7, 6], weapon: 168, tilt: 12, wind: [13, 3] },
    hit_a: { hip: [-3, 1], lean: -18, tilt: -16, footN: [-9, 0], footF: [8, 0], handN: [-7, 2], handF: [9, -5], weapon: 128, face: 'hurt', wind: [-8, -2] },
    power_b: { hip: [0, -3], lean: -8, tilt: -14, footN: [-9, 2], footF: [10, 3], handN: [-13, 3], handF: [13, 2], weapon: 112, face: 'shout', wind: [2, -16] },
    // On his back he lies on the drum, a little higher
    down: { hip: [0, 11], spin: -84, lean: 0, footN: [4, -12], footF: [0, -11], handN: [-6, 5], handF: [6, 9], weapon: -56, face: 'hurt', tilt: -8, wind: [2, 6] },
  },
};
