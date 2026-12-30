// ============================================================================
// Rumbo, painted again: the small explorer who came from Open Realms. The same
// aviator cap and goggles, now over a jacket with pockets and rolled sleeves,
// with everything he needs on his back: bag, bedroll, rope and a lantern.
// ============================================================================

import type { HeadArt } from '../heads';
import { along, dark, lerp, skirt, type Kit } from '../kit';
import { hex } from '../pixels';
import { BODY, ramp, type Pt, type Ramp } from '../rig';
import { dot, drape, fist, flat, legRows, seam, skull, torso, tube } from './details';
import type { RemadeArt } from './index';

const head: HeadArt = {
  calm: [
    '..................',
    '......ppppppp.....',
    '....ppnnnnpppPp...',
    '...ppnnnnppppPpp..',
    '..Pppnnppppppppp..',
    '..Pppnppppppmmmpp.',
    '..Ppppppppppmwmpp.',
    '..PPppppppppMMMpP.',
    '..PPPPPPPPPPPPPPP.',
    '..PbBaaaaaaaaaaaaa',
    '..PbaAwwggkAwwggkA',
    '..PbaAwgggkAwgggkA',
    '..PPBaagggaaagggaa',
    '..PppBaaaaSsaaaas.',
    '..PpmpSsssssSsss..',
    '...PppSSsssSSsss..',
    '....PPhSsssssss...',
    '......SSSsrrrs....',
    '........SSs.......',
  ],
  shout: {
    15: '...PppSSsssrrrss..',
    16: '....PPhSsssrwrs...',
    17: '......SSSssrrs....',
  },
  hurt: {
    10: '..PbaAggkgkAgkggkA',
    11: '..PbaAgggkgAggkggA',
    16: '....PPhSssrrrrs...',
  },
};

const kit: RemadeArt['kit'] = (c): Kit => {
  const pri = ramp(c.primary);
  const sec = ramp(c.secondary);
  const acc = ramp(c.accent);
  const metal = ramp(c.metal);
  const skin = ramp(c.skin);
  const boot = ramp(c.boot);
  const jeans = ramp('#3a5870');
  const wool = ramp('#f4ead2');

  return {
    body: { ...BODY, legs: [9, 9.5], torso: 12.5, legR: [3.8, 3.3, 2.8], armR: [3, 2.6, 2.3], waist: 5, chest: 6.4 },
    upper: sec,
    fore: skin,
    hand: boot,
    handR: 2.7,
    thigh: jeans,
    shin: jeans,
    boot,
    bootR: 3,
    // A yellow jacket, open over a striped shirt
    trunk: (u, v) => (v > 0.22 && v < 0.66 ? (Math.floor(u * 7) % 2 ? wool : pri) : sec),
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      const at = torso(b);
      const sway = Math.sin(ph) * 0.6 - pose.wind[0] * 0.12;
      // The lantern, that swings from the bag
      const hook = at(0, -12);
      const lamp: Pt = [hook[0] + sway * z, hook[1] + 4.4 * z];
      seam(p, hook, lamp, z, metal[0]);
      p.limb([lamp[0], lamp[1] + 1 * z], [lamp[0], lamp[1] + 3.4 * z], 2.3 * z, 2.3 * z, [sec[1], sec[2], hex('#ffffff')]);
      dot(p, [lamp[0], lamp[1] + 2.4 * z], z, hex('#ffffff'), 0.9);
      p.limb([lamp[0] - 1.6 * z, lamp[1]], [lamp[0] + 1.6 * z, lamp[1]], 0.9 * z, 0.9 * z, boot);
      p.limb([lamp[0] - 1.6 * z, lamp[1] + 5 * z], [lamp[0] + 1.6 * z, lamp[1] + 5 * z], 0.9 * z, 0.9 * z, boot);
      p.end();
      // The bag: two halves, a flap and its buckle
      p.limb(at(2.4, -10), at(10, -10.4), 5.2 * z, 5 * z, pri);
      p.end();
      p.limb(at(3.2, -13), at(4, -10), 2.4 * z, 2.6 * z, dark(pri));
      dot(p, at(4.2, -11.6), z, metal[2]);
      p.end();
      p.limb(at(9, -14), at(9.6, -7), 2 * z, 2.6 * z, boot);
      p.end();
      p.limb(at(7.6, -11), at(5.6, -11), 0.9 * z, 0.9 * z, metal);
      p.end();
      // Bedroll on top, tied twice, with its spiral
      const [r0, r1] = [at(14.8, -14.4), at(15.4, -6)];
      tube(p, r0, r1, 3.1 * z, 3.1 * z, (t) => (Math.abs(t - 0.36) < 0.09 || Math.abs(t - 0.8) < 0.09 ? boot : wool));
      p.end();
      p.ball(r0, 3 * z, acc);
      p.ball(r0, 1.8 * z, wool);
      dot(p, r0, z, acc[0]);
      p.end();
      // The scarf in the wind, with stripes near its end
      p.ribbon([b.neck[0] - 3 * z, b.neck[1] + 1 * z], pose.wind, z, 20, 2.4, acc, ph);
      p.end();
      p.ribbon([b.neck[0] - 3 * z, b.neck[1] + 2 * z], [pose.wind[0] * 0.7, pose.wind[1] - 5], z, 13, 2, dark(acc), ph + 2);
      p.end();
      // A long feather in the cap
      const cap = skull(b, pose);
      const [q0, q1, q2] = [cap(-5, 11), cap(-10.5, 16), cap(-15.5 - Math.sin(ph) * 0.6, 17)];
      p.limb(q0, q1, 1 * z, 2.3 * z, sec);
      p.limb(q1, q2, 2.3 * z, 0.5 * z, sec);
      p.limb(lerp(q1, q2, 0.62), q2, 1.6 * z, 0.5 * z, acc);
      seam(p, q0, lerp(q1, q2, 0.4), z, hex('#fffdf2'));
      p.end();
    },
    over: (p, b, pose) => {
      const z = b.zoom;
      const at = torso(b);
      // Boots with folded socks, a thick sole and a patch on the knee
      for (const [k, f, far] of [[b.kneeF, b.footF, true], [b.kneeN, b.footN, false]] as Array<[Pt, Pt, boolean]>) {
        const g = (r: Ramp) => (far ? dark(r) : r);
        const d = Math.hypot(f[0] - k[0], f[1] - k[1]) || 1;
        const [ux, uy] = [(f[0] - k[0]) / d, (f[1] - k[1]) / d];
        const on = (down: number, fwd: number): Pt => [f[0] + (ux * down + uy * fwd) * z, f[1] + (uy * down - ux * fwd) * z];
        p.limb(lerp(k, f, 0.5), f, 3.1 * z, 3 * z, g(boot));
        p.limb(f, on(0, 3.6), 3 * z, 2.7 * z, g(boot));
        p.limb(on(2.4, -2), on(2.4, 5), 0.8 * z, 0.8 * z, flat(g(metal)[0]));
        seam(p, on(-2, 1.4), on(-0.6, 2.8), z, g(sec)[2]);
        p.end();
        p.limb(on(-5.4, -1.8), on(-5.4, 1.8), 1.5 * z, 1.5 * z, g(wool));
        p.end();
      }
      // The skirt of the jacket, with a pocket at each side
      skirt(p, b, 0.24, 3.9, sec);
      drape(p, legRows(b, 0.62, 5, pose.wind[0] * 0.12), (s, t) => {
        if (s > 0.62 && s < 0.62 + t * 0.16) return null;
        if (t > 0.84) return sec[2];
        return t > 0.4 && t < 0.54 && s > 0.16 && s < 0.46 ? boot[0] : s < 0.12 ? sec[0] : sec[1];
      }, 1 * z);
      p.end();
      // Belt with a pouch and a buckle
      p.limb(at(1.4, -5), at(1.2, 5.2), 1.4 * z, 1.4 * z, boot);
      p.end();
      p.ball(at(1.2, 2.8), 1.7 * z, metal);
      dot(p, at(1.2, 2.8), z, boot[0]);
      p.end();
      // The strap of the bag, and the compass he wears on it
      p.limb(at(11, -2), at(3.4, 0.4), 1 * z, 1 * z, boot);
      p.end();
      // The scarf around the neck, with its knot
      p.limb(at(12.6, -4.4), at(11.6, 4), 2.4 * z, 2.3 * z, acc);
      seam(p, at(12, -3), at(10.8, 3), z, acc[0]);
      p.end();
    },
    weapon: (p, b, pose) => {
      if (pose.prop !== 'boomerang') return;
      const z = b.zoom;
      // Two arms with painted bands
      const elbow = along(b.handN, 60, 4 * z);
      for (const deg of [130, 20]) tube(p, elbow, along(elbow, deg, 9 * z), 2 * z, 1.4 * z, (t) => (t > 0.86 ? pri : t > 0.68 ? wool : t > 0.4 && t < 0.54 ? wool : acc));
      p.end();
    },
    front: (p, b, pose) => {
      const z = b.zoom;
      const { shoulderN: s, elbowN: e, handN: h } = b;
      // Rolled sleeve, with the lining in sight, and the cuff of the glove
      tube(p, s, e, 3.4 * z, 3 * z, (t) => (t > 0.62 && t < 0.84 ? pri : sec));
      p.end();
      p.limb(lerp(e, h, 0.66), lerp(e, h, 0.74), 2.9 * z, 3 * z, boot);
      p.end();
      fist(p, e, h, z, 2.6, boot);
      if (pose.prop !== 'drill') return;
      const a = b.turn(pose.weapon);
      const on = (far: number, side: number): Pt => along(along(h, a, far * z), a + 90, side * z);
      // Drill: a motor with its ring and bolts, and a cone that turns
      p.limb(on(0, 0), on(4, 0), 4.6 * z, 5 * z, acc);
      seam(p, on(0, 2.6), on(3, 2.8), z, acc[2]);
      p.end();
      p.limb(on(5, -4.6), on(5, 4.6), 1.3 * z, 1.3 * z, metal);
      for (const k of [-3, 0, 3]) dot(p, on(5, k), z, boot[0]);
      p.end();
      for (let i = 0; i <= 28; i++) {
        const t = i / 28;
        const r = 4.6 * (1 - t);
        const groove = (i + 1) % 7 < 2;
        for (let k = -r; k <= r; k += 0.5) p.limb(on(7 + t * 13, k), on(7.5 + t * 13 + k * 0.16, k), 0.5 * z, 0.5 * z, flat(groove ? metal[0] : k > r * 0.25 ? metal[2] : k < -r * 0.5 ? metal[0] : metal[1]));
      }
      p.end();
    },
  };
};

export const rumbo: RemadeArt = {
  kit,
  head,
  headAt: [1, 1],
  face: [4, 8],
  palette: (c) => {
    const boot = ramp(c.boot);
    return { b: boot[1], B: boot[0], n: ramp(c.primary)[2] };
  },
  // On his back he lies on the bag, a little higher
  poses: { down: { hip: [0, 11], spin: -84, lean: 0, footN: [4, -12], footF: [0, -11], handN: [-7, 4], handF: [6, 9], face: 'hurt', tilt: -8, wind: [2, 6] } },
};
