// ============================================================================
// Solis, painted again: the old sun keeper. A hood with a gold rim, round
// spectacles and a long beard; a short mantle, two robes with rays at the hem,
// an astrolabe and a scroll at the belt.
// ============================================================================

import type { HeadArt } from '../heads';
import { along, dark, lerp, skirt, type Kit } from '../kit';
import { hex, mix, type RGBA } from '../pixels';
import { BODY, ramp, type Pt, type Ramp, type RigPainter } from '../rig';
import { dot, drape, fist, flat, fold, legRows, torso } from './details';
import type { RemadeArt } from './index';

const head: HeadArt = {
  calm: [
    '.......pqqqpp......',
    '.....ppqqqpppppp...',
    '...ppqqqpppppppppP.',
    '..ppqqppnnnnnnnnpP.',
    '.ppqppnnaaaaaaannnP',
    '.pqppnaTTTTTTTTTanP',
    '.pqpnaTTssgwgssTTn.',
    'ppppnaTSsgwwwgssTn.',
    'pqppnTSsssgggssssn.',
    'pqppnThhhhsssshhhh.',
    'ppPpnTShhhhsShhhhh.',
    'ppPpnTMwwkkMMwwkkM.',
    '.pPPnTMgwkkMsMgwkM.',
    '.pPPPnSMMMssSsMMMs.',
    '..PPPnShhhsSSShhhh.',
    '..PPPihhhihhhihhhi.',
    '...PPhihhrrrrhhih..',
    '....Hhhhihhhhihh...',
    '.....HhhihhihhH....',
    '......HhhihhhH.....',
    '........HhhH.......',
  ],
  shout: {
    9: 'pqppnThhhssssshhhh.',
    10: 'ppPpnThhShhsshhShh.',
    15: '..PPPihhrrrrrrhhhi.',
    16: '...PPhihrwwwwrhih..',
    17: '....Hhhhrrrrrihh...',
  },
  hurt: {
    8: 'pqppnTSssshsshsssn.',
    9: 'pqppnTShhhsssshhhs.',
    11: 'ppPpnTMkkwwMMwwkkM.',
    12: '.pPPnTMwwkkMsMkkwM.',
    16: '...PPhhrrrrrrrhhh..',
  },
};

const kit: RemadeArt['kit'] = (c): Kit => {
  const pri = ramp(c.primary);
  const sec = ramp(c.secondary);
  const acc = ramp(c.accent);
  const metal = ramp(c.metal);
  const hair = ramp(c.hair);
  const skin = ramp(c.skin);
  const wood = ramp('#8a5a2e');
  const glow: Ramp = [hex(c.glow), mix(hex(c.glow), hex('#ffffff'), 0.5), hex('#ffffff')];

  /** Rays that rise from a hem, over a darker band. */
  const rays = (s: number, t: number, n: number, from: number): RGBA | null => {
    if (t < from) return null;
    const k = (t - from) / (1 - from);
    return k > 0.82 || Math.abs(((s * n) % 1) - 0.5) * 2 < k * 0.6 ? acc[1] : pri[0];
  };

  /** A sleeve that hangs wide open from the forearm, with its lining. */
  const sleeve = (p: RigPainter, elbow: Pt, hand: Pt, z: number, cloth: Ramp, inside: Ramp, trim: Ramp) => {
    const d = Math.hypot(hand[0] - elbow[0], hand[1] - elbow[1]) || 1;
    let [nx, ny] = [-(hand[1] - elbow[1]) / d, (hand[0] - elbow[0]) / d];
    if (ny - nx * 0.6 < 0) [nx, ny] = [-nx, -ny];
    const wrist = lerp(elbow, hand, 0.9);
    const low = (q: Pt, far: number): Pt => [q[0] + nx * far * z, q[1] + (ny * far + 1.4) * z];
    drape(p, [[lerp(elbow, hand, -0.1), wrist], [low(lerp(elbow, hand, 0.1), 3.6), low(lerp(elbow, hand, 0.66), 7.4)]], (s, t) =>
      t > 0.82 ? trim[1] : s > 0.78 ? inside[1] : s < 0.3 ? cloth[0] : cloth[1]);
    p.end();
  };

  return {
    body: { ...BODY, torso: 14.5, legR: [4, 3.4, 2.6], armR: [3.2, 3.3, 3], waist: 5.4, chest: 6.8 },
    upper: pri,
    fore: pri,
    hand: skin,
    handR: 2.4,
    thigh: sec,
    shin: sec,
    boot: ramp(c.boot),
    bootR: 2.5,
    trunk: (u, v) => (v > 0.02 && v < 0.6 ? (v < 0.14 || v > 0.48 ? metal : Math.floor(u * 9) % 2 ? sec : dark(sec)) : pri),
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      // The sun he carries on his back: rays, a ring, and the engraved disc
      const at: Pt = [b.neck[0] - 5.4 * z, b.neck[1] - 7 * z];
      const n = pose.prop === 'sun' ? 14 : 10;
      const spin = 8 + Math.sin(ph) * 3;
      for (let i = 0; i < n; i++) {
        const a = (i * 360) / n + spin;
        p.limb(along(at, a, 9 * z), along(at, a, (i % 2 ? 15.5 : 12.5) * z), 1.7 * z, 0.4 * z, i % 2 ? acc : metal);
      }
      p.end();
      p.ball(at, 10 * z, metal);
      p.ball(at, 8 * z, sec);
      p.ball(at, 6.6 * z, metal);
      for (let i = 0; i < 12; i++) dot(p, along(at, i * 30 + 15, 9 * z), z, acc[0]);
      p.end();
      // The mantle flies behind, and the far sleeve hangs under its arm
      p.ribbon([b.neck[0] - 5 * z, b.neck[1] + 4 * z], [pose.wind[0] * 0.55, pose.wind[1] - 7], z, 15, 3.2, sec, ph + 1);
      p.end();
      sleeve(p, b.elbowF, b.handF, z, dark(pri), dark(sec), dark(metal));
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      const at = torso(b);
      const blow = pose.wind[0] * 0.32 + Math.sin(ph) * 0.8;
      // Red robe down to the ankles
      skirt(p, b, 1, 4, sec);
      drape(p, legRows(b, 1.62, 3.2, blow * 0.3), (s, t) => (t > 0.93 ? acc[0] : fold(s, 5, sec)), 2.8 * z);
      p.end();
      // And the one over it, open in front, with the sun at its hem
      skirt(p, b, 0.7, 4.4, pri);
      drape(p, legRows(b, 1.32, 4.6, blow), (s, t) => {
        const edge = 0.9 - t * 0.38;
        if (s > edge) return null;
        if (s > edge - 0.05) return metal[1];
        return rays(s / edge, t, 3, 0.7) ?? fold(s / edge, 3, pri);
      }, 2 * z);
      p.end();
      // A scroll at the back of the belt
      const [r0, r1] = [at(-0.5, -9), at(2.4, -2)];
      p.limb(r0, r1, 1.9 * z, 1.9 * z, hair);
      p.limb(lerp(r0, r1, 0.42), lerp(r0, r1, 0.5), 1.5 * z, 1.5 * z, acc);
      p.end();
      p.ball(r0, 1.5 * z, metal);
      p.end();
      // Belt, buckle and astrolabe
      p.limb(at(1.8, -5.2), at(1.6, 5.4), 1.3 * z, 1.3 * z, acc);
      p.end();
      const disc = at(-3.4, 1.6);
      p.ball([Math.round(disc[0]), Math.round(disc[1])], 3.4 * z, metal);
      p.ball([Math.round(disc[0]), Math.round(disc[1])], 2.3 * z, flat(sec[0]));
      dot(p, disc, z, acc[2]);
      p.end();
      // The mantle over the chest, and its collar
      drape(p, [[at(13.4, -5.4), at(13, 6)], [at(8.4, -7), at(8.6, 7.4)]], (s, t) => (t > 0.74 ? metal[1] : fold(s, 3, sec)));
      p.end();
      p.limb(at(13.4, -4.6), at(12.8, 5.4), 1.5 * z, 1.5 * z, metal);
      p.end();
    },
    front: (p, b) => {
      const z = b.zoom;
      sleeve(p, b.elbowN, b.handN, z, pri, sec, metal);
      fist(p, b.elbowN, b.handN, z, 2.3, skin);
      // The mantle over the near shoulder: gold rim, red cloth, a stud
      const s = b.shoulderN;
      p.limb([s[0] + 1 * z, s[1] + 1 * z], [s[0] - 1.4 * z, s[1] + 2 * z], 2.8 * z, 3.6 * z, metal);
      p.limb([s[0] + 1 * z, s[1]], [s[0] - 1.2 * z, s[1] + 0.8 * z], 2.8 * z, 3.4 * z, sec);
      p.end();
    },
    weapon: (p, b, pose) => {
      const z = b.zoom;
      const a = b.turn(pose.weapon);
      const on = (d: number) => along(b.handN, a, d * z);
      p.limb(on(-16), on(20), 1.2 * z, 1.2 * z, wood);
      p.limb(on(-16.6), on(-15.6), 1.4 * z, 1.2 * z, metal);
      p.limb(on(9), on(13), 1.6 * z, 1.6 * z, sec);
      p.limb(on(15), on(16), 1.6 * z, 1.8 * z, metal);
      p.end();
      // A crescent holds the sun at the top
      const top = on(24);
      for (let i = 0; i < 10; i++) p.limb(along(top, a + i * 36, 3.4 * z), along(top, a + i * 36, (i % 2 ? 5.2 : 7) * z), 1.2 * z, 0.4 * z, i % 2 ? metal : acc);
      p.end();
      p.ball(top, 4.2 * z, metal);
      p.ball(top, 2.9 * z, acc);
      p.ball([top[0] + 0.4 * z, top[1] - 0.4 * z], 1.8 * z, glow);
      p.end();
      if (pose.prop === 'ember' || pose.prop === 'sun') {
        // A small sun, with a tongue of fire that goes up
        const big = pose.prop === 'sun';
        const r = big ? 5.4 : 2.9;
        const o: Pt = [b.handF[0] + z, b.handF[1] - (big ? 7.4 : 5) * z];
        for (const [deg, far] of [[90, 2], [140, 1.5], [40, 1.5], [200, 1.4], [-20, 1.4]]) p.limb(along(o, deg, r * 0.6 * z), along(o, deg, (r * far + 0.6) * z), r * 0.5 * z, 0.4 * z, acc);
        p.ball(o, r * z, acc);
        p.ball(o, (r - 1) * z, glow);
        p.end(hex(c.secondary));
      }
    },
  };
};

export const solis: RemadeArt = {
  kit,
  head,
  headAt: [1, 5],
  face: [4, 14],
  palette: (c) => {
    const [pri, sec] = [ramp(c.primary), ramp(c.secondary)];
    return { q: pri[2], t: sec[1], T: sec[0] };
  },
  // The staff does not cross his face
  poses: {
    jump_top: { hip: [0, -1], lean: 8, footN: [-5, 9], footF: [7, 12], handN: [-7, 5], handF: [11, 0], weapon: 104, wind: [8, 0] },
    block: { hip: [-2, 2], lean: -3, footN: [-10, 0], footF: [6, 0], handN: [12, -1], handF: [11, -8], weapon: 82, tilt: -4 },
  },
};
