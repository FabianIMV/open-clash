// ============================================================================
// Bram, painted again: a smith dressed for war. Half a suit of armor on the
// side of the hammer, a leather apron with its tools, and a braided beard.
// ============================================================================

import type { RemadeArt } from '.';
import { along, dark, lerp, skirt } from '../kit';
import { hex, mix, type RGBA } from '../pixels';
import { ramp, type Pt, type Ramp, type RigPainter } from '../rig';
import { flat } from './details';
import { dye, sole } from './dye';

/** A block of metal, turned. `paint` gets the place in it, along and across, and the light. */
function slab(p: RigPainter, at: Pt, deg: number, z: number, long: number, wide: number, paint: (l: number, w: number, lit: 0 | 1 | 2) => RGBA | null): void {
  const [ux, uy] = along([0, 0], deg, 1);
  const m = Math.hypot(long, wide) * z;
  for (let y = Math.floor(at[1] - m); y <= at[1] + m; y++) {
    for (let x = Math.floor(at[0] - m); x <= at[0] + m; x++) {
      const l = ((x - at[0]) * ux + (y - at[1]) * uy) / z;
      const w = ((y - at[1]) * ux - (x - at[0]) * uy) / z;
      if (Math.abs(l) > long || Math.abs(w) > wide) continue;
      const lit = (-uy * w * 0.45 - ux * w * 0.9) / wide;
      const c = paint(l, w, lit > 0.42 ? 2 : lit < -0.34 ? 0 : 1);
      if (c) p.px(x, y, c);
    }
  }
}

export const bram: RemadeArt = {
  kit: (c) => {
    const skin = ramp(c.skin);
    const hair = ramp(c.hair);
    const pri = ramp(c.primary);
    const sec = ramp(c.secondary);
    const acc = ramp(c.accent);
    const metal = ramp(c.metal);
    const boot = ramp(c.boot);
    const wood = ramp('#7a5130');
    const glow: Ramp = [hex(c.glow), mix(hex(c.glow), hex('#ffffff'), 0.5), hex('#ffffff')];

    const leg = (p: RigPainter, knee: Pt, foot: Pt, z: number, far: boolean) => {
      const f = far ? dark : (r: Ramp) => r;
      // Greaves: a knee plate, a ridge and two straps
      dye(p, knee, foot, 5, z, f(metal), (d, s) => (d > 2 && d < 3.2 ? f(flat(metal[0])) : Math.abs(d - 6.6) < 0.6 ? f(boot) : d > 3 && Math.abs(s + 0.2) < 0.12 ? f(flat(metal[2])) : null));
      const [heel, toe] = sole(knee, foot, z);
      dye(p, heel, toe, 4.6, z, f(boot), (d, s) => (s > 0.5 ? f(flat(boot[0])) : d > 3 ? (d < 4 ? f(flat(metal[0])) : f(metal)) : null));
    };

    return {
      body: { legs: [9.5, 10], arms: [8.5, 8], legR: [5, 4.4, 3.4], armR: [3.9, 3.4, 3.4], torso: 14, waist: 7, chest: 9.4, shoulder: 6.6 },
      upper: skin,
      fore: metal,
      hand: boot,
      handR: 3.4,
      thigh: boot,
      shin: metal,
      boot,
      bootR: 3.4,
      // Red wool, a leather bib with a seam, and a steel collar
      trunk: (u, v) => {
        if (u > 0.86) return metal;
        const bib = 0.62 - u * 0.5;
        if (v > bib - 0.55 && u < 0.74) return v < bib - 0.4 ? acc : boot;
        return Math.floor(u * 7 - v * 2 + 9) % 4 === 0 ? flat(pri[0]) : pri;
      },
      over: (p, b, pose, ph) => {
        const z = b.zoom;
        leg(p, b.kneeF, b.footF, z, true);
        leg(p, b.kneeN, b.footN, z, false);
        dye(p, b.elbowF, b.handF, 4, z, dark(metal), (d) => (d < 1.4 ? dark(acc) : Math.floor(d) % 3 === 0 ? dark(flat(metal[0])) : null));
        // Wide breeches of red wool, with a trim
        skirt(p, b, 0.62, 5.4, pri);
        for (const [hip, knee] of [[b.hipF, b.kneeF], [b.hipN, b.kneeN]]) {
          const end = (Math.hypot(knee[0] - hip[0], knee[1] - hip[1]) / z) * 0.62 + 3;
          dye(p, hip, knee, 6.4, z, pri, (d, s) => (d > end + 1.2 ? flat(pri[0]) : d > end ? acc : d > 2 && Math.abs(s - 0.35 + d * 0.06) < 0.1 ? flat(pri[0]) : null));
        }
        // A short leather apron in front, seamed
        const from: Pt = [b.hip[0] + 5 * z, b.hip[1]];
        const to: Pt = [from[0] - pose.wind[0] * 0.1 * z, from[1] + 6 * z];
        p.limb(from, to, 1.8 * z, 2.6 * z, boot);
        p.end();
        dye(p, from, to, 3, z, boot, (d) => (d > 5.6 && d < 6.8 ? acc : null));
        // Belt, buckle and a pouch
        const y = b.hip[1] - 2 * z;
        p.limb([b.hip[0] - 5.6 * z, y - 0.4 * z], [b.hip[0] + 5.8 * z, y], 1.7 * z, 1.7 * z, boot);
        p.end();
        p.limb([b.hip[0] + 3 * z, y], [b.hip[0] + 5 * z, y], 1.5 * z, 1.5 * z, acc);
        p.end();
        p.limb([b.hip[0] - 6.6 * z, y + 1 * z], [b.hip[0] - 6.8 * z, y + 3 * z], 1.9 * z, 2.1 * z, wood);
        p.end();
        // Far shoulder: only leather and one plate
        p.ball([b.shoulderF[0], b.shoulderF[1] - 1 * z], 4.6 * z, dark(metal));
        p.end();
        // Two braids of beard, with a ring each
        for (const [x, l, c1] of [[4.6, 7, dark(hair)], [1.6, 9, hair]] as Array<[number, number, Ramp]>) {
          const top: Pt = [b.neck[0] + x * z, b.neck[1] + 3 * z];
          const end: Pt = [top[0] - (pose.wind[0] * 0.14 + Math.sin(ph) * 0.5) * z, top[1] + l * z];
          for (let k = 0; k < 4; k++) p.ball(lerp(top, end, k / 3.4), (2.4 - k * 0.2) * z, k % 2 ? c1 : [c1[0], c1[1], c1[1]]);
          p.limb(end, [end[0] - 0.4 * z, end[1] + 2 * z], 1.7 * z, 0.4 * z, c1);
          p.end();
          p.limb([end[0] - 1.2 * z, end[1] - 1 * z], [end[0] + 1.2 * z, end[1] - 1 * z], 0.9 * z, 0.9 * z, metal);
          p.end();
        }
      },
      front: (p, b) => {
        const z = b.zoom;
        // The gauntlet: a flared cuff, plates, and the heat of the forge along it
        dye(p, b.elbowN, b.handN, 4, z, metal, (d, s) => (Math.abs(s) < 0.16 && d > 3 ? glow : Math.abs(s) < 0.4 && d > 2.4 ? acc : Math.floor(d) % 3 === 2 ? flat(metal[0]) : null));
        p.limb(lerp(b.elbowN, b.handN, 0.04), lerp(b.elbowN, b.handN, 0.2), 4.4 * z, 3.8 * z, metal);
        p.end();
        dye(p, b.elbowN, b.handN, 4.6, z, metal, (d) => (d < 0.4 && d > -5 ? acc : null));
        dye(p, b.elbowN, b.handN, 4.2, z, boot, (d, s) => (d > 7 && d < 9.6 && s < 0.4 ? metal : null));
        // A pauldron of three plates, the upper one with a guard
        const at: Pt = [b.shoulderN[0] - 2.4 * z, b.shoulderN[1] + 0.4 * z];
        p.limb([at[0] - 1.2 * z, at[1] + 3.6 * z], [at[0] + 2.2 * z, at[1] + 3.4 * z], 4.4 * z, 4 * z, acc);
        p.end();
        p.limb([at[0] - 1.4 * z, at[1] + 0.8 * z], [at[0] + 1.6 * z, at[1] + 0.6 * z], 5 * z, 4.6 * z, metal);
        p.end();
        p.limb([at[0] - 5 * z, at[1] - 6 * z], [at[0] - 1.6 * z, at[1] - 2.6 * z], 0.8 * z, 3.8 * z, metal);
        p.limb([at[0] - 1.6 * z, at[1] - 2.2 * z], [at[0] + 1.4 * z, at[1] - 1.8 * z], 4 * z, 3.4 * z, metal);
        p.end();
        dye(p, [at[0] - 6 * z, at[1] + 1 * z], [at[0] + 6 * z, at[1] + 1 * z], 1.6, z, metal, (d, s) => (s > 0.2 && s < 0.8 && Math.floor(d) % 4 === 1 ? flat(acc[2]) : null));
      },
      weapon: (p, b, pose) => {
        const z = b.zoom;
        const a = b.turn(pose.weapon);
        const [low, high] = [along(b.handN, a, -9 * z), along(b.handN, a, 14 * z)];
        p.limb(low, high, 1.6 * z, 1.6 * z, wood);
        p.end();
        dye(p, low, high, 2, z, wood, (d, s) => (d > 1 && d < 12 && Math.floor(d + s * 1.2 + 8) % 3 === 0 ? boot : null));
        p.ball(low, 2.2 * z, acc);
        p.end();
        // The head, across the handle: two striking faces and a rune that is still hot
        slab(p, along(b.handN, a, 18 * z), a + 90, z, 11.6, 5.2, (l, w, lit) => {
          const [x, y] = [Math.abs(l), Math.abs(w)];
          if (x > 10.6 && y > 4) return null;
          if (x > 7) return x < 8 ? acc[0] : acc[lit];
          if (y > 4.4) return null;
          if (x > 5.8) return metal[lit];
          if (x + y < 1.4) return glow[2];
          if (Math.abs(x + y - 3.6) < 0.7 || (y < 0.6 && x > 3.4 && x < 5)) return glow[0];
          return sec[lit];
        });
        p.end();
      },
    };
  },
  // A crest of embers over a steel helm, and brows like two brushes
  head: {
    calm: [
      '.......a............',
      '....a.aaa..a........',
      '...aaaagaa.aa.......',
      '..aaggaaagaaaa......',
      '.aaagaMMMMMgaaa.....',
      '.AaaMMmmmmmMMaaa....',
      '.AaMmnnmmmmmmMaa....',
      '..AMnnmmmmmmmmMa....',
      '..MmnmmmmmmmmmmM....',
      '..aaaaaaaaaaaaaaa...',
      '..AAnAAAnAAAnAAAA...',
      '..MmmkkkkkmmkkkkM...',
      '..MmMHHHHkmmHHHkM...',
      '..MmMSwwksmswwks....',
      '..MnMssskssmsksS....',
      '..MnMsssssSssssS....',
      '..MMhhhhhsSSshhhh...',
      '..HhhihhhhhhhhihhH..',
      '..HhihhikkkkhhhihH..',
      '...HhhihhhhhhhihH...',
      '...HHhihhHhhihhH....',
      '....HnnnH.HnnnH.....',
      '.....HihH..HihH.....',
    ],
    shout: {
      17: '..HhhihhkkkkhhihhH..',
      18: '..HhihhkwwwwkhhihH..',
      19: '...HhhihkrrkhhihH...',
    },
    hurt: {
      13: '..MmMSkkssmskksS....',
      14: '..MnMskskksmkskS....',
      18: '..HhihhkwkwkhhhihH..',
    },
  },
  headAt: [0, 4],
  face: [2, 18],
  poses: {
    // Lying on the ground, not under it
    down: { hip: [0, 9], spin: -90, lean: 0, footN: [3, -11], footF: [-1, -10], handN: [3, 8], handF: [6, 9], face: 'hurt', wind: [2, 6], weapon: -62 },
  },
};
