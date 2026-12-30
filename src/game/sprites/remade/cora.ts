// ============================================================================
// Cora, painted again: scale mail with an edge of foam, a guard of living coral
// on the shoulder, a wet braid with shells in it, and a pearl on the lance.
// ============================================================================

import type { RemadeArt } from '.';
import { along, dark, lerp, RAD, skirt } from '../kit';
import { hex, mix } from '../pixels';
import { BODY, ramp, type Pt, type Ramp, type RigPainter } from '../rig';
import { flat } from './details';
import { dye, sole } from './dye';

/** Fish scales: rows of half circles, each one over the gap of the row below. */
function scale(row: number, col: number, c: Ramp): Ramp {
  const r = Math.floor(row);
  const x = col + (r % 2) / 2;
  const [fx, fy] = [Math.abs(x - Math.floor(x) - 0.5) * 2, row - r];
  return Math.hypot(fx * 0.9, 1 - fy) > 0.98 ? flat(c[0]) : c;
}

export const cora: RemadeArt = {
  kit: (c) => {
    const skin = ramp(c.skin);
    const hair = ramp(c.hair);
    const pri = ramp(c.primary);
    const sec = ramp(c.secondary);
    const acc = ramp(c.accent);
    const metal = ramp(c.metal);
    const boot = ramp(c.boot);
    const pearl: Ramp = [hex(c.glow), mix(hex(c.glow), hex('#ffffff'), 0.6), hex('#ffffff')];

    const leg = (p: RigPainter, knee: Pt, foot: Pt, z: number, far: boolean) => {
      const f = far ? dark : (r: Ramp) => r;
      // Greaves of shell: a round knee, ribs, and a strap over the boot
      dye(p, knee, foot, 4, z, f(metal), (d, s) => (d > 1.4 && d < 2.6 ? f(flat(metal[0])) : d > 7 ? f(boot) : d > 6 ? f(acc) : d > 2.6 && Math.abs(Math.abs(s) - 0.34) < 0.12 ? f(flat(metal[0])) : null));
      const [heel, toe] = sole(knee, foot, z);
      dye(p, heel, toe, 3.4, z, f(boot), (d, s) => (s > 0.42 ? f(flat(boot[0])) : d > 3.4 ? f(flat(boot[2])) : null));
    };

    return {
      body: { ...BODY, legs: [10.5, 11], legR: [3.6, 3.1, 2.4], armR: [2.7, 2.4, 2.1], waist: 4.1, chest: 5.9, shoulder: 4.2 },
      upper: skin,
      fore: metal,
      hand: skin,
      handR: 2.4,
      thigh: skin,
      shin: metal,
      boot,
      bootR: 2.5,
      trunk: (u, v) => (u > 0.86 ? sec : u > 0.78 ? acc : scale(u * 3.6, (v + 1) * 1.4, pri)),
      behind: (p, b, pose, ph) => {
        const z = b.zoom;
        const [wx, wy] = pose.wind;
        // A fin that opens behind the waist, with its rays
        const hip: Pt = [b.hip[0] - 2 * z, b.hip[1] - 1 * z];
        const open = 206 - wy * 1.6 + Math.sin(ph) * 4;
        const ray = (k: number, long: number): Pt => {
          const [x, y] = along(hip, open + k * 17, (long + wx * 0.3 - k * 0.8) * z);
          return [x, Math.min(y, b.ground[1] - 1 * z)];
        };
        for (let k = 0; k < 4; k++) p.limb(hip, ray(k, 13), 1.4 * z, 2.7 * z, k % 2 ? pri : dark(pri));
        for (let k = 0; k < 4; k++) p.limb(lerp(hip, ray(k, 13), 0.25), ray(k, 15.6), 0.6 * z, 0.5 * z, acc);
        p.end();
        // The braid: one strand over the other, shells, and a tuft tied in coral
        const root: Pt = [b.neck[0] - 7 * z, b.neck[1] - 8 * z];
        const at = (t: number): Pt => [root[0] - (wx * 0.7 * 2.1 * t + 1) * z, root[1] - ((wy - 4) * 1.5 * t + Math.sin(t * 5 + ph) * 2.2 * t + t * t * 5 - t * 3) * z];
        p.limb(at(0.86), at(1.16), 2.4 * z, 0.5 * z, hair);
        p.end();
        for (let k = 7; k >= 0; k--) {
          const [q, w] = [at(k / 8), at((k + 1) / 8)];
          const up = (k % 2 ? 1 : -1) * 0.7 * z;
          p.limb([q[0], q[1] + up], [w[0], w[1] - up * 0.4], (3.2 - k * 0.12) * z, (2.8 - k * 0.12) * z, k % 2 ? hair : [hair[0], hair[1], hair[2]]);
        }
        p.end();
        for (const t of [0.3, 0.62]) p.ball([at(t)[0], at(t)[1] - 1 * z], 1.2 * z, sec);
        p.limb([at(0.9)[0], at(0.9)[1] - 1.6 * z], [at(0.9)[0], at(0.9)[1] + 1.6 * z], 1 * z, 1 * z, acc);
        p.end(hair[0]);
      },
      over: (p, b, _, ph) => {
        const z = b.zoom;
        leg(p, b.kneeF, b.footF, z, true);
        leg(p, b.kneeN, b.footN, z, false);
        dye(p, b.elbowF, b.handF, 3, z, dark(metal), (d) => (d < 1 ? dark(acc) : d > 5.6 && d < 6.8 ? dark(flat(metal[0])) : null));
        // The knife of a diver, strapped to the shin
        const shin = Math.atan2(b.kneeN[1] - b.footN[1], b.footN[0] - b.kneeN[0]) / RAD;
        const knife = along(lerp(b.kneeN, b.footN, 0.3), shin - 90, 1.6 * z);
        p.limb(knife, along(knife, shin, 4.4 * z), 1.3 * z, 0.7 * z, boot);
        p.limb(knife, along(knife, shin + 180, 2.6 * z), 0.8 * z, 0.9 * z, acc);
        p.end();
        // A skirt of scales that ends in a wave
        skirt(p, b, 0.56, 4, pri);
        for (const [hip, knee] of [[b.hipF, b.kneeF], [b.hipN, b.kneeN]]) {
          const end = (Math.hypot(knee[0] - hip[0], knee[1] - hip[1]) / z) * 0.56 + 2.8;
          dye(p, hip, knee, 4.8, z, pri, (d, s) => {
            const wave = end + Math.sin(s * 5 + ph) * 0.9;
            return d > wave + 1.3 ? flat(pri[0]) : d > wave ? sec : scale((40 - d) * 0.27, (s + 1) * 1.1, pri);
          });
        }
        // A belt of coral and a shell to close it
        p.limb([b.hip[0] - 3.8 * z, b.hip[1] - 1.8 * z], [b.hip[0] + 4 * z, b.hip[1] - 1.8 * z], 1.5 * z, 1.5 * z, acc);
        p.end();
        p.ball([b.hip[0] + 2 * z, b.hip[1] - 1.4 * z], 1.8 * z, sec);
        p.end();
        p.ball([b.shoulderF[0], b.shoulderF[1] - 0.4 * z], 3.3 * z, dark(acc));
        p.end();
      },
      front: (p, b) => {
        const z = b.zoom;
        // Vambrace with a fin on the outside
        const a = Math.atan2(b.elbowN[1] - b.handN[1], b.handN[0] - b.elbowN[0]) / RAD;
        dye(p, b.elbowN, b.handN, 3, z, metal, (d, s) => (d < 1.2 ? acc : d > 6 ? flat(metal[0]) : Math.abs(s - 0.1) < 0.18 ? flat(metal[2]) : null));
        dye(p, b.elbowN, along(b.handN, a, 3 * z), 3, z, skin, (d, s) => (d > 9.4 && Math.abs(Math.abs(s) - 0.3) < 0.15 ? flat(skin[0]) : null));
        dye(p, b.shoulderN, b.elbowN, 3, z, skin, (d) => (d > 5 && d < 6.2 ? sec : null));
        // Living coral on the shoulder: two plates and its branches
        const at: Pt = [b.shoulderN[0] - 1 * z, b.shoulderN[1] - 0.4 * z];
        for (const [deg, long] of [[160, 7.4], [124, 7.6]]) {
          const knot = along(at, deg, long * 0.62 * z);
          p.limb(at, along(at, deg, long * z), 1.6 * z, 0.8 * z, acc);
          p.limb(knot, along(knot, deg + 48, 2.4 * z), 0.8 * z, 0.6 * z, acc);
        }
        p.end();
        p.limb([at[0] - 0.6 * z, at[1] + 1.8 * z], [at[0] + 1 * z, at[1] + 1.8 * z], 3.4 * z, 3.2 * z, sec);
        p.end();
        p.ball(at, 3.6 * z, acc);
        p.end();
        dye(p, [at[0] - 4 * z, at[1]], [at[0] + 4 * z, at[1]], 3.6, z, acc, (d, s) => (Math.hypot(d - 3.4, s * 3.6 - 0.6) < 0.8 || Math.hypot(d - 5.6, s * 3.6 + 1.4) < 0.6 ? flat(acc[2]) : null));
      },
      weapon: (p, b, pose) => {
        const z = b.zoom;
        const a = b.turn(pose.weapon);
        const [end, neck] = [along(b.handN, a, -13 * z), along(b.handN, a, 25 * z)];
        p.limb(end, neck, 1.2 * z, 1.2 * z, sec);
        p.end();
        dye(p, end, neck, 2, z, sec, (d, s) => ((d > 8 && d < 18 && Math.floor(d + s + 8) % 3 === 0) || (d > 27 && d < 28.2) ? acc : null));
        p.limb(along(end, a + 180, 3 * z), end, 0.4 * z, 1.8 * z, metal);
        p.end();
        // Guard of coral, the pearl, and a blade with an edge on each side
        const top = along(b.handN, a, 27 * z);
        for (const s of [-1, 1]) {
          const elbow = along(top, a + s * 78, 3.6 * z);
          p.limb(top, elbow, 1.3 * z, 1.1 * z, acc);
          p.limb(elbow, along(elbow, a + s * 14, 4 * z), 1.1 * z, 0.5 * z, acc);
          p.limb(elbow, along(elbow, a + s * 130, 2 * z), 0.9 * z, 0.5 * z, acc);
        }
        p.end();
        p.limb(along(top, a, 1 * z), along(top, a, 5 * z), 1.4 * z, 2.9 * z, metal);
        p.limb(along(top, a, 5 * z), along(top, a, 13 * z), 2.9 * z, 0.4 * z, metal);
        p.end();
        dye(p, along(top, a, 3 * z), along(top, a, 13 * z), 3, z, metal, (d, s) => (Math.abs(s) < 0.18 && d < 8 ? flat(metal[0]) : null));
        p.ball(top, 1.9 * z, pearl);
        p.end();
      },
    };
  },
  // A crown of coral over wet hair, and two pearls by the ears
  head: {
    calm: [
      '.......a....a.......',
      '...a...aa..aa..a....',
      '...aa..aa.aaa.aa....',
      '....aa.aaaaaa.a.....',
      '....AaaaagaaaaA.....',
      '...hAAaAaAaAaAhh....',
      '..hhiihhhhiihhhhh...',
      '.hhiihhhhiihhhhhhh..',
      '.hiihhhHhhhhhHhhhh..',
      '.hhhhhHhhhhsHhhhHhh.',
      'hhhhhHHhHssHHsHHHhH.',
      '.hhhhsSkkkkssskkkhh.',
      '.HhhsSswwpkssswpkh..',
      '.hHhnSsswpssSswpsh..',
      '.HhhmSsssssssssss...',
      '..HhhSsssssssSss....',
      '..hHhSSsssslls......',
      '.hh.HhSSssssss......',
      '.h...h..SSSs........',
    ],
    shout: {
      16: '..hHhSSssskkks......',
      17: '.hh.HhSSssrwwr......',
      18: '.h...h..SSSrr.......',
    },
    hurt: {
      11: '.hhhhsSkkssssskkshh.',
      12: '.HhhsSssskksskksssh.',
      13: '.hHhnSskksssSsskkh..',
      16: '..hHhSSsssrrrr......',
    },
  },
  face: [0, 10],
  palette: (c) => ({ l: mix(hex(c.skin), hex('#e0405a'), 0.6) }),
  poses: {
    // Lying on the ground, not under it
    down: { hip: [0, 12], spin: -90, lean: 0, footN: [3, -14], footF: [-1, -13], handN: [3, 8], handF: [6, 9], face: 'hurt', wind: [2, 6], weapon: -82 },
  },
};
