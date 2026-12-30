// ============================================================================
// What each fighter wears and carries, painted over the rig.
// ============================================================================

import type { FighterId } from '../types';
import { HEADS, LION } from './heads';
import { hex, mix, type RGBA } from './pixels';
import { BODY, OUTLINE, ramp, RigPainter, solve, type Body, type Bones, type FullPose, type Pt, type Ramp } from './rig';

export interface Colors {
  skin: string;
  hair: string;
  primary: string;
  secondary: string;
  accent: string;
  metal: string;
  boot: string;
  glow: string;
}

/** Two looks per fighter: the second is for mirror matches. */
export const COLORS: Record<FighterId, [Colors, Colors]> = {
  kairo: [
    { skin: '#eeb488', hair: '#2a2f4a', primary: '#1d7fd6', secondary: '#f3f6ff', accent: '#ffd23f', metal: '#c9d6ea', boot: '#d9c7a3', glow: '#8be4ff' },
    { skin: '#c98a5e', hair: '#5b2a2a', primary: '#1f9d63', secondary: '#fff3d6', accent: '#ff7a59', metal: '#c9d6ea', boot: '#d9c7a3', glow: '#a7ffc4' },
  ],
  bram: [
    { skin: '#dc9f74', hair: '#8a3b1c', primary: '#c8322f', secondary: '#8390a8', accent: '#ff9a2e', metal: '#a7b3c9', boot: '#4a3a3a', glow: '#ffd75a' },
    { skin: '#e2b08a', hair: '#d9d4c7', primary: '#2f5fa8', secondary: '#c79a4a', accent: '#56c8ff', metal: '#d9b46a', boot: '#33394f', glow: '#a5ecff' },
  ],
  vesper: [
    { skin: '#f3c6a8', hair: '#ff5fae', primary: '#7a35d8', secondary: '#2a2350', accent: '#22d3ee', metal: '#8a7bd1', boot: '#1c1a3a', glow: '#67f3ff' },
    { skin: '#a8704e', hair: '#7dff9a', primary: '#d6336c', secondary: '#33203a', accent: '#ffe14d', metal: '#c77b9d', boot: '#2a1a2e', glow: '#fff27a' },
  ],
  cora: [
    { skin: '#c98058', hair: '#12556b', primary: '#12a594', secondary: '#ffe1b3', accent: '#ff6f81', metal: '#d7f3ea', boot: '#1f4e8c', glow: '#8ffbe6' },
    { skin: '#efbf9a', hair: '#e8793a', primary: '#4a56c9', secondary: '#dfe8ff', accent: '#ffc44d', metal: '#f2ead3', boot: '#7a3b52', glow: '#b8c4ff' },
  ],
  solis: [
    { skin: '#c98a58', hair: '#fdf3d0', primary: '#e08a1e', secondary: '#7c2f1e', accent: '#ffd83d', metal: '#f7d774', boot: '#5a3218', glow: '#fff08a' },
    { skin: '#8f5b3c', hair: '#d8dcf0', primary: '#4b3f9e', secondary: '#1f1b4d', accent: '#9fd8ff', metal: '#cfd6ee', boot: '#2d2a55', glow: '#d3f1ff' },
  ],
  umbra: [
    { skin: '#aab4cc', hair: '#c3bfe0', primary: '#3d338f', secondary: '#1d1845', accent: '#ff3d63', metal: '#d1a04a', boot: '#2a2450', glow: '#c79bff' },
    { skin: '#c9c0b0', hair: '#d9c8b8', primary: '#8c2440', secondary: '#2e1020', accent: '#3df0c0', metal: '#b9c2d6', boot: '#3b1a2a', glow: '#8dffe0' },
  ],
  rumbo: [
    { skin: '#f2c08c', hair: '#5a3820', primary: '#38b2a4', secondary: '#f2b33d', accent: '#ff7051', metal: '#c9d3df', boot: '#6b4326', glow: '#8be9ff' },
    { skin: '#b67a4e', hair: '#2c2230', primary: '#e0527a', secondary: '#6aa7ff', accent: '#ffe066', metal: '#e8d7a0', boot: '#3c4a6b', glow: '#ffd1f0' },
  ],
  niva: [
    { skin: '#f4cdb6', hair: '#e4f2ff', primary: '#24458f', secondary: '#f4f9ff', accent: '#ff6f91', metal: '#a5e4f7', boot: '#35589f', glow: '#a9f0ff' },
    { skin: '#a86f52', hair: '#3b2350', primary: '#8c2f5a', secondary: '#ffeef4', accent: '#5ad1ff', metal: '#d3e9ff', boot: '#5d2148', glow: '#ffd7ec' },
  ],
  tambo: [
    { skin: '#8f5736', hair: '#33201f', primary: '#2f9455', secondary: '#f4c53a', accent: '#ff5a34', metal: '#f1dcb0', boot: '#5b3520', glow: '#fff27a' },
    { skin: '#d79a6c', hair: '#c9452e', primary: '#5b48b8', secondary: '#ff9f43', accent: '#38d6c0', metal: '#fbe9cf', boot: '#3a2c55', glow: '#c2fff2' },
  ],
  oriel: [
    { skin: '#e9d9ee', hair: '#3a1a4a', primary: '#c9d2ee', secondary: '#6a357c', accent: '#22c7b8', metal: '#f2f6ff', boot: '#7d4a90', glow: '#d2fff8' },
    { skin: '#cfe0d6', hair: '#7a1c30', primary: '#f0d9a8', secondary: '#26544a', accent: '#ff5f7a', metal: '#fff6df', boot: '#356b5f', glow: '#ffe3c2' },
  ],
  nadir: [
    { skin: '#3a3478', hair: '#ff8a3a', primary: '#2b2460', secondary: '#4a3d9e', accent: '#ffb545', metal: '#8d97ea', boot: '#211b4c', glow: '#ffdf9e' },
    { skin: '#5a2340', hair: '#58f0d0', primary: '#431632', secondary: '#7c2c58', accent: '#4fe8c8', metal: '#e08fb8', boot: '#32102a', glow: '#c9fff0' },
  ],
  zarek: [
    { skin: '#c98d62', hair: '#e9edf8', primary: '#a81f3a', secondary: '#2e2a4c', accent: '#f0a42a', metal: '#bfc6dc', boot: '#7a4226', glow: '#ffd23f' },
    { skin: '#7d5138', hair: '#54476f', primary: '#1f8a80', secondary: '#23304a', accent: '#d2d8ea', metal: '#c08a4e', boot: '#3a3f5c', glow: '#9ff0ff' },
  ],
  mirela: [
    { skin: '#f1cdb2', hair: '#2b2740', primary: '#f1ebdc', secondary: '#37325a', accent: '#e8432e', metal: '#c99a4e', boot: '#2f2b4a', glow: '#ff9a7a' },
    { skin: '#b87a55', hair: '#e6e3f2', primary: '#2f4a7d', secondary: '#f0e4c8', accent: '#f4b53a', metal: '#b9c9e4', boot: '#22355c', glow: '#ffe9a3' },
  ],
  boldo: [
    { skin: '#a58a63', hair: '#5f9c35', primary: '#6b4a30', secondary: '#7d8a83', accent: '#ffb347', metal: '#97a39b', boot: '#513a28', glow: '#e4ff8a' },
    { skin: '#c9b9a4', hair: '#d9702a', primary: '#5a4a5c', secondary: '#8a7f9c', accent: '#6fe0d0', metal: '#a79fb8', boot: '#443648', glow: '#a8fff0' },
  ],
  alba: [
    { skin: '#ffdcc4', hair: '#ffe6a3', primary: '#fff4ea', secondary: '#ff94ab', accent: '#ffb02e', metal: '#ffd166', boot: '#f2856f', glow: '#fff7c9' },
    { skin: '#c98a66', hair: '#ffffff', primary: '#a9c8ff', secondary: '#7a6be0', accent: '#ffe27a', metal: '#e6ecff', boot: '#5a4fc0', glow: '#eaf4ff' },
  ],
};

interface Kit {
  body: Body;
  upper: Ramp; // upper arm
  fore: Ramp; // forearm
  hand: Ramp;
  handR: number;
  thigh: Ramp;
  shin: Ramp;
  boot: Ramp;
  bootR: number;
  trunk: (u: number, v: number) => Ramp;
  /** Before the body: capes, tails, halos. */
  behind?: (p: RigPainter, b: Bones, pose: FullPose, phase: number) => void;
  /** Over the trunk, under the head. */
  over?: (p: RigPainter, b: Bones, pose: FullPose, phase: number) => void;
  /** After the near arm. */
  front?: (p: RigPainter, b: Bones, pose: FullPose) => void;
  /** Weapon in the near hand, before that arm. */
  weapon?: (p: RigPainter, b: Bones, pose: FullPose) => void;
}

const RAD = Math.PI / 180;
const along = (a: Pt, deg: number, d: number): Pt => [a[0] + Math.cos(deg * RAD) * d, a[1] - Math.sin(deg * RAD) * d];
const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** Cloth over the thighs, from the hips to `k` of the way to the knees. */
function skirt(p: RigPainter, b: Bones, k: number, r: number, c: Ramp): void {
  const z = b.zoom;
  p.limb(b.hipN, lerp(b.hipN, b.kneeN, k), r * z, (r + 0.6) * z, c);
  p.limb(b.hipF, lerp(b.hipF, b.kneeF, k), r * z, (r + 0.4) * z, c);
  p.end();
}

/** The far arm and leg, in the shade. */
export function dark(c: Ramp): Ramp {
  const n = hex('#1b1035');
  return [mix(c[0], n, 0.35), mix(c[1], n, 0.32), mix(c[2], n, 0.38)];
}

/** A shoulder guard like a tusk, from the shoulder up and back. */
function tusk(p: RigPainter, at: Pt, z: number, deg: number, long: number, r: number, c: Ramp, rim: Ramp): void {
  const mid = along(at, deg, long * 0.55 * z);
  const tip = along(mid, deg - 26, long * 0.5 * z);
  p.limb(at, mid, r * z, r * 0.82 * z, rim);
  p.limb(mid, tip, r * 0.82 * z, 0.5 * z, rim);
  p.limb([at[0] + 0.5 * z, at[1] - 0.6 * z], [mid[0] + 0.6 * z, mid[1] - 0.4 * z], (r - 1.4) * z, (r * 0.82 - 1.3) * z, c);
  p.end();
}

/** Claws at the end of an arm. */
function claws(p: RigPainter, elbow: Pt, hand: Pt, z: number, long: number, c: Ramp): void {
  const a = Math.atan2(-(hand[1] - elbow[1]), hand[0] - elbow[0]) / RAD;
  for (const s of [-32, 0, 32]) p.limb(along(hand, a + s, 2.2 * z), along(hand, a + s * 0.55, long * z), 1.1 * z, 0.4 * z, c);
  p.end();
}

/** The body of Zarek from phase 2 on: a lion on two legs, wearing what is left of his armor. */
function lionKit(c: Colors): Kit {
  const hair = ramp(c.hair);
  const pri = ramp(c.primary);
  const fur = ramp(c.secondary);
  const metal = ramp(c.metal);
  const acc = ramp(c.accent);
  return {
    body: { legs: [10.5, 11], arms: [11, 10.5], legR: [5.4, 4, 3.2], armR: [4.6, 4, 4.2], torso: 16.5, waist: 6, chest: 10.6, shoulder: 7.4 },
    upper: fur,
    fore: fur,
    hand: fur,
    handR: 4.2,
    thigh: fur,
    shin: fur,
    boot: ramp(c.boot),
    bootR: 3.5,
    trunk: (u, v) => (v > 0.12 && u < 0.92 ? (Math.floor(u * 8) % 3 === 2 ? fur : metal) : u > 0.7 ? hair : fur),
    behind: (p, b, pose, ph) => {
      const z = b.zoom;
      tusk(p, [b.shoulderF[0] + 3 * z, b.shoulderF[1]], z, 50, 14, 4.6, dark(pri), dark(metal));
      // The tail, with its tuft
      const from: Pt = [b.hip[0] - 4 * z, b.hip[1] + 1 * z];
      const mid: Pt = [from[0] - (11 + pose.wind[0] * 0.3) * z, from[1] + (3 + Math.sin(ph) * 2) * z];
      const tip: Pt = [mid[0] - (6 + Math.sin(ph * 0.7) * 2) * z, mid[1] - (11 + pose.wind[1] * 0.2) * z];
      p.limb(from, mid, 2.2 * z, 1.6 * z, fur);
      p.limb(mid, tip, 1.6 * z, 1.4 * z, fur);
      p.end();
      p.limb(tip, along(tip, 105, 4.5 * z), 3.2 * z, 0.8 * z, hair);
      p.end();
      // What is left of the cape, and the mane down his back
      p.ribbon([b.neck[0] - 6 * z, b.neck[1] + 5 * z], [pose.wind[0] * 0.8, pose.wind[1] - 5], z, 18, 3.4, pri, ph + 1);
      p.end();
      for (const [k, len] of [[2, 15], [1, 18], [0, 16]]) {
        p.ribbon([b.neck[0] - (4 + k) * z, b.neck[1] - (7 - k * 4.5) * z], [pose.wind[0] * 0.75, pose.wind[1] - k * 3], z, len, 4.4, hair, ph + k);
        p.end();
      }
    },
    over: (p, b, pose, ph) => {
      const z = b.zoom;
      // A torn sash
      p.ribbon([b.hip[0] + 2 * z, b.hip[1] - 1 * z], [pose.wind[0] * 0.3 - 1, -9], z, 10, 2.2, pri, ph);
      p.end();
      p.limb([b.hip[0] - 5.4 * z, b.hip[1] - 2 * z], [b.hip[0] + 5.6 * z, b.hip[1] - 2 * z], 1.8 * z, 1.8 * z, pri);
      p.end();
      // The mane falls on the chest
      for (let k = 0; k < 6; k++) {
        const a = -168 + k * 31;
        const at = along([b.neck[0] + 1 * z, b.neck[1] - 1 * z], a, 6.5 * z);
        p.limb(at, along(at, a, (4.6 + Math.sin(ph + k * 2)) * z), 3.8 * z, 0.8 * z, k % 2 ? hair : [hair[0], hair[0], hair[1]]);
      }
      p.end();
    },
    front: (p, b) => {
      const z = b.zoom;
      claws(p, b.elbowN, b.handN, z, 8.6, ramp('#fff8e6'));
      p.limb(lerp(b.elbowN, b.handN, 0.42), lerp(b.elbowN, b.handN, 0.6), 4.7 * z, 4.7 * z, metal);
      p.end();
      tusk(p, [b.shoulderN[0] - 3 * z, b.shoulderN[1] + 0.6 * z], z, 148, 15, 5, pri, metal);
    },
    weapon: (p, b) => claws(p, b.elbowF, b.handF, b.zoom, 8, ramp('#fff8e6')),
  };
}

function kitOf(id: FighterId, c: Colors): Kit {
  const skin = ramp(c.skin);
  const hair = ramp(c.hair);
  const pri = ramp(c.primary);
  const sec = ramp(c.secondary);
  const acc = ramp(c.accent);
  const metal = ramp(c.metal);
  const boot = ramp(c.boot);
  const glow: Ramp = [hex(c.glow), mix(hex(c.glow), hex('#ffffff'), 0.5), hex('#ffffff')];

  switch (id) {
    case 'kairo':
      return {
        body: { ...BODY, armR: [2.9, 2.4, 2.1] },
        upper: skin,
        fore: sec,
        hand: skin,
        handR: 2.5,
        thigh: pri,
        shin: pri,
        boot,
        bootR: 2.2,
        // White gi open at the chest, yellow sash
        trunk: (u, v) => (u < 0.16 ? acc : v > 0.1 && u > 0.45 && v < 0.2 + (u - 0.45) * 1.3 ? skin : u > 0.84 ? pri : sec),
        behind: (p, b, pose, ph) => {
          const z = b.zoom;
          p.ribbon([b.neck[0] - 5 * z, b.neck[1] - 7 * z], pose.wind, z, 17, 1.5, acc, ph);
          p.end();
          p.ribbon([b.neck[0] - 5 * z, b.neck[1] - 6 * z], [pose.wind[0] * 0.8, pose.wind[1] - 5], z, 13, 1.4, dark(acc), ph + 2);
          p.end();
        },
        over: (p, b, pose, ph) => {
          const z = b.zoom;
          skirt(p, b, 0.42, 3.9, sec);
          p.limb([b.hip[0] - 4 * z, b.hip[1] - 1.6 * z], [b.hip[0] + 4.4 * z, b.hip[1] - 1.6 * z], 1.5 * z, 1.5 * z, acc);
          p.ribbon([b.hip[0] + 2 * z, b.hip[1]], [pose.wind[0] * 0.3 - 1, -9], z, 9, 1.3, acc, ph);
          p.end();
        },
      };
    case 'bram':
      return {
        body: { legs: [9.5, 10], arms: [8.5, 8], legR: [4.6, 3.9, 3.2], armR: [3.8, 3.3, 3], torso: 14, waist: 6.6, chest: 9, shoulder: 6.4 },
        upper: skin,
        fore: metal,
        hand: boot,
        handR: 3.2,
        thigh: ramp('#4b3b46'),
        shin: metal,
        boot,
        bootR: 3,
        trunk: (u, v) => (u < 0.14 ? boot : u < 0.24 ? acc : Math.abs(v - 0.25) < 0.12 && u > 0.3 ? acc : u > 0.3 && u < 0.36 ? dark(pri) : pri),
        over: (p, b) => {
          const z = b.zoom;
          skirt(p, b, 0.4, 5, pri);
          p.ball([b.shoulderF[0], b.shoulderF[1] - 1 * z], 4.8 * z, dark(metal));
          p.end();
        },
        front: (p, b) => {
          const z = b.zoom;
          // Pauldron with a hot rim
          p.ball([b.shoulderN[0] - 1.6 * z, b.shoulderN[1] + 0.6 * z], 4.7 * z, acc);
          p.ball([b.shoulderN[0] - 1.6 * z, b.shoulderN[1] - 0.4 * z], 4.2 * z, metal);
          p.end();
        },
        weapon: (p, b, pose) => {
          const z = b.zoom;
          const a = b.turn(pose.weapon);
          p.limb(along(b.handN, a, -9 * z), along(b.handN, a, 17 * z), 1.5 * z, 1.5 * z, ramp('#7a5130'));
          p.end();
          // The head of the hammer, across the handle
          const h = along(b.handN, a, 18 * z);
          p.limb(along(h, a + 90, -6 * z), along(h, a + 90, 6 * z), 4.6 * z, 4.6 * z, sec);
          p.limb(along(h, a + 90, -7.6 * z), along(h, a + 90, -7 * z), 4.4 * z, 4.4 * z, acc);
          p.limb(along(h, a + 90, 7 * z), along(h, a + 90, 7.6 * z), 4.4 * z, 4.4 * z, acc);
          p.ball(h, 1.8 * z, glow);
          p.end();
        },
      };
    case 'vesper':
      return {
        body: { ...BODY, legR: [3.3, 2.6, 2.1], armR: [2.4, 2, 1.8], waist: 3.9, chest: 5.4, shoulder: 3.8 },
        upper: pri,
        fore: sec,
        hand: acc,
        handR: 2.2,
        thigh: sec,
        shin: sec,
        boot: pri,
        bootR: 2.4,
        trunk: (u, v) => (u < 0.14 ? acc : u < 0.36 ? skin : v > 0.12 && v < 0.3 ? acc : pri),
        behind: (p, b, pose, ph) => {
          const z = b.zoom;
          p.ribbon([b.neck[0] - 3 * z, b.neck[1] + 1 * z], pose.wind, z, 21, 2, acc, ph);
          p.end();
        },
        over: (p, b, pose, ph) => {
          const z = b.zoom;
          // Neon stripe down the leg, collar, and the jacket's tail
          p.limb(lerp(b.hipN, b.kneeN, 0.3), lerp(b.hipN, b.kneeN, 0.9), 0.7 * z, 0.7 * z, acc);
          p.ribbon([b.hip[0] - 3 * z, b.hip[1] - 2 * z], [pose.wind[0] * 0.6, -6], z, 9, 2, pri, ph);
          p.end();
          p.limb([b.neck[0] - 3 * z, b.neck[1] + 0.6 * z], [b.neck[0] + 3 * z, b.neck[1] + 1.4 * z], 2 * z, 1.7 * z, acc);
          p.end();
        },
        weapon: (p, b, pose) => {
          const z = b.zoom;
          if (pose.prop === 'spark') {
            p.ball(b.handN, 4.4 * z, glow);
            p.end();
          }
          if (pose.prop !== 'blade') return;
          const a = b.turn(pose.weapon);
          for (const [hand, turn] of [[b.handF, a + 8], [b.handN, a]] as Array<[Pt, number]>) {
            p.limb(along(hand, turn, 2 * z), along(hand, turn, 14 * z), 1.6 * z, 0.6 * z, glow);
            p.end(hex(c.accent));
          }
        },
      };
    case 'cora':
      return {
        body: { ...BODY, legs: [10.5, 11], legR: [3.4, 2.7, 2.1], armR: [2.5, 2.1, 1.8], waist: 4, chest: 5.6, shoulder: 4 },
        upper: skin,
        fore: metal,
        hand: skin,
        handR: 2.2,
        thigh: skin,
        shin: metal,
        boot,
        bootR: 2.2,
        // Scale mail with a coral trim
        trunk: (u, v) => (u < 0.12 ? acc : u > 0.8 ? sec : (Math.floor(u * 9) + Math.floor((v + 1) * 3)) % 3 === 0 ? dark(pri) : pri),
        behind: (p, b, pose, ph) => {
          const z = b.zoom;
          // Braid, tied in coral
          p.ribbon([b.neck[0] - 5 * z, b.neck[1] - 6 * z], [pose.wind[0] * 0.7, pose.wind[1] - 4], z, 19, 2.6, hair, ph);
          p.end();
        },
        over: (p, b, pose, ph) => {
          const z = b.zoom;
          skirt(p, b, 0.55, 3.8, pri);
          p.ribbon([b.hip[0] - 2 * z, b.hip[1]], [pose.wind[0] * 0.7, -7], z, 12, 2.2, sec, ph);
          p.end();
          p.ball([b.shoulderF[0], b.shoulderF[1]], 2.9 * z, dark(acc));
          p.end();
        },
        front: (p, b) => {
          p.ball([b.shoulderN[0], b.shoulderN[1] - 0.4 * b.zoom], 3.4 * b.zoom, acc);
          p.end();
        },
        weapon: (p, b, pose) => {
          const z = b.zoom;
          const a = b.turn(pose.weapon);
          p.limb(along(b.handN, a, -13 * z), along(b.handN, a, 28 * z), 1.1 * z, 1.1 * z, sec);
          p.end();
          const tip = along(b.handN, a, 28 * z);
          p.limb(tip, along(tip, a + 30, 5 * z), 1.3 * z, 0.5 * z, acc);
          p.limb(tip, along(tip, a - 30, 5 * z), 1.3 * z, 0.5 * z, acc);
          p.limb(tip, along(tip, a, 11 * z), 2.5 * z, 0.4 * z, metal);
          p.end();
        },
      };
    case 'solis':
      return {
        body: { ...BODY, legR: [4, 3.4, 2.6], armR: [3, 3.2, 2.8], waist: 5.4, chest: 6.6 },
        upper: pri,
        fore: pri,
        hand: skin,
        handR: 2.3,
        thigh: sec,
        shin: sec,
        boot,
        bootR: 2.3,
        trunk: (u, v) => (u < 0.14 ? acc : v > 0.05 && v < 0.5 ? (Math.floor(u * 8) % 2 ? sec : dark(sec)) : pri),
        behind: (p, b, pose) => {
          const z = b.zoom;
          // The sun he carries on his back
          const at: Pt = [b.neck[0] - 4 * z, b.neck[1] - 6 * z];
          const n = pose.prop === 'sun' ? 12 : 8;
          for (let i = 0; i < n; i++) {
            const a = (i * 360) / n + 11;
            p.limb(along(at, a, 9 * z), along(at, a, (i % 2 ? 13.5 : 11.5) * z), 1.5 * z, 0.5 * z, acc);
          }
          p.ball(at, 9.4 * z, metal);
          p.end();
        },
        over: (p, b, pose, ph) => {
          const z = b.zoom;
          // Long robe, down to the shins
          p.ribbon([b.hip[0] - 3 * z, b.hip[1] + 2 * z], [pose.wind[0] * 0.5, -10], z, 14, 3.6, dark(pri), ph);
          p.end();
          skirt(p, b, 1.0, 4.4, pri);
          p.limb(lerp(b.hip, b.kneeF, 0.1), lerp(b.hip, b.kneeF, 1.1), 1.7 * z, 1.7 * z, sec);
          p.limb([b.hip[0] - 5 * z, b.hip[1] - 1.4 * z], [b.hip[0] + 5 * z, b.hip[1] - 1.4 * z], 1.4 * z, 1.4 * z, acc);
          p.end();
        },
        weapon: (p, b, pose) => {
          const z = b.zoom;
          const a = b.turn(pose.weapon);
          p.limb(along(b.handN, a, -16 * z), along(b.handN, a, 21 * z), 1.1 * z, 1.1 * z, ramp('#8a5a2e'));
          p.end();
          const top = along(b.handN, a, 24 * z);
          for (let i = 0; i < 8; i++) p.limb(along(top, i * 45, 3 * z), along(top, i * 45, 6 * z), 1 * z, 0.4 * z, acc);
          p.ball(top, 3.6 * z, metal);
          p.ball(top, 1.7 * z, glow);
          p.end();
          if (pose.prop === 'ember' || pose.prop === 'sun') {
            const at: Pt = [b.handF[0] + 1 * z, b.handF[1] - 5 * z];
            p.ball(at, (pose.prop === 'sun' ? 5.4 : 2.6) * z, glow);
            p.end(hex(c.accent));
          }
        },
      };
    case 'umbra':
      return {
        body: { legs: [11, 11.5], arms: [9, 9], legR: [3.4, 2.7, 2.4], armR: [2.6, 2.2, 2.6], torso: 14.5, waist: 4.2, chest: 7, shoulder: 5 },
        upper: metal,
        fore: pri,
        hand: metal,
        handR: 2.8,
        thigh: sec,
        shin: metal,
        boot,
        bootR: 2.7,
        // A glowing heart behind the ribs
        trunk: (u, v) => {
          const d = Math.hypot((u - 0.56) * 2.1, v - 0.2);
          if (d < 0.2) return glow;
          if (d < 0.36) return acc;
          if (d < 0.52) return metal;
          return u < 0.14 ? metal : Math.floor(u * 10) % 3 === 0 ? sec : pri;
        },
        behind: (p, b, pose, ph) => {
          const z = b.zoom;
          // Torn cape
          for (const [k, len] of [[0, 24], [1, 28], [2, 22], [3, 26]]) {
            p.ribbon([b.neck[0] - (1 + k * 1.6) * z, b.neck[1] + (1 + k * 1.5) * z], [pose.wind[0] * (0.55 + k * 0.12), pose.wind[1] - 7 + k * 2.2], z, len, 4, k % 2 ? pri : sec, ph + k);
          }
          p.end();
        },
        over: (p, b, pose, ph) => {
          const z = b.zoom;
          p.ribbon([b.hip[0] - 2 * z, b.hip[1]], [pose.wind[0] * 0.5, -9], z, 17, 3, pri, ph);
          p.end();
          p.ball([b.shoulderF[0], b.shoulderF[1] - 1 * z], 3.6 * z, dark(metal));
          p.end();
        },
        front: (p, b) => {
          const z = b.zoom;
          // A gear for a shoulder
          const at: Pt = [b.shoulderN[0] - 1.6 * z, b.shoulderN[1] + 0.8 * z];
          for (let i = 0; i < 8; i++) p.ball(along(at, i * 45, 3.9 * z), 1 * z, metal);
          p.ball(at, 3.5 * z, metal);
          p.ball(at, 1.4 * z, acc);
          p.end();
          // Claws
          for (const h of [b.handN]) {
            const a = Math.atan2(-(h[1] - b.elbowN[1]), h[0] - b.elbowN[0]) / RAD;
            for (const s of [-26, 0, 26]) p.limb(along(h, a + s, 1.5 * z), along(h, a + s * 0.6, 7 * z), 1 * z, 0.4 * z, ramp('#e8ecf7'));
          }
          p.end();
        },
        weapon: (p, b, pose) => {
          const z = b.zoom;
          const a = Math.atan2(-(b.handF[1] - b.elbowF[1]), b.handF[0] - b.elbowF[0]) / RAD;
          for (const s of [-24, 0, 24]) p.limb(along(b.handF, a + s, 1.5 * z), along(b.handF, a + s * 0.6, 6.5 * z), 1 * z, 0.4 * z, ramp('#c9cfe4'));
          p.end();
          if (pose.prop === 'gear') {
            const at = along(b.handN, a, 3 * z);
            for (let i = 0; i < 8; i++) p.ball(along(at, i * 45 + 10, 7 * z), 1.7 * z, glow);
            p.ball(at, 6.4 * z, ramp(c.glow));
            p.ball(at, 2.4 * z, acc);
            p.end();
          } else if (pose.prop === 'void') {
            p.ball(along(b.handF, a, 6 * z), 5.4 * z, ramp(c.glow));
            p.ball(along(b.handF, a, 6 * z), 3.4 * z, [OUTLINE, hex('#1a0f33'), hex('#1a0f33')]);
            p.end();
          }
        },
      };
    case 'niva':
      return {
        body: { ...BODY, legs: [11, 11], legR: [3.3, 2.6, 2.1], armR: [2.3, 2, 1.8], waist: 3.7, chest: 5.4, shoulder: 3.8 },
        upper: pri,
        fore: sec,
        hand: skin,
        handR: 2.1,
        thigh: ramp('#3b4f8a'),
        shin: ramp('#3b4f8a'),
        boot,
        bootR: 2.2,
        // Navy jacket with white fur down the front, tied in pink
        trunk: (u, v) => (u < 0.16 ? acc : u > 0.84 ? sec : v > 0.16 && v < 0.42 ? sec : pri),
        behind: (p, b, pose, ph) => {
          const z = b.zoom;
          p.ribbon([b.hip[0] - 3 * z, b.hip[1] - 2 * z], [pose.wind[0] * 0.9, pose.wind[1] - 1], z, 20, 1.6, acc, ph);
          p.end();
          p.ribbon([b.hip[0] - 3 * z, b.hip[1] - 1 * z], [pose.wind[0] * 0.75, pose.wind[1] - 5], z, 15, 1.5, dark(acc), ph + 2);
          p.end();
        },
        over: (p, b) => {
          const z = b.zoom;
          // Short skirt with a fur hem, and a blade under each boot
          skirt(p, b, 0.46, 4.4, pri);
          p.limb(lerp(b.hipF, b.kneeF, 0.46), lerp(b.hipN, b.kneeN, 0.46), 1.7 * z, 1.7 * z, sec);
          p.end();
          for (const [k, f] of [[b.kneeF, b.footF], [b.kneeN, b.footN]] as Array<[Pt, Pt]>) {
            const d = Math.hypot(f[0] - k[0], f[1] - k[1]) || 1;
            const [ux, uy] = [(f[0] - k[0]) / d, (f[1] - k[1]) / d];
            const at: Pt = [f[0] + ux * 2.6 * z, f[1] + uy * 2.6 * z];
            p.limb([at[0] - uy * -4 * z, at[1] + ux * -4 * z], [at[0] + uy * 7 * z, at[1] - ux * 7 * z], 0.9 * z, 0.4 * z, metal);
            p.limb(lerp(k, f, 0.42), lerp(k, f, 0.5), 2.9 * z, 2.9 * z, sec);
          }
          p.end();
          p.limb([b.neck[0] - 3.4 * z, b.neck[1] + 0.8 * z], [b.neck[0] + 3.4 * z, b.neck[1] + 1.4 * z], 2.2 * z, 2 * z, sec);
          p.end();
        },
        weapon: (p, b, pose) => {
          if (pose.prop !== 'ice') return;
          const z = b.zoom;
          for (let i = 0; i < 6; i++) p.limb(b.handN, along(b.handN, i * 60 + 12, 6 * z), 1.2 * z, 0.5 * z, glow);
          p.end(hex(c.metal));
        },
      };
    case 'tambo':
      return {
        body: { legs: [9.5, 10], arms: [8.5, 8], legR: [4.4, 3.7, 3], armR: [3.7, 3.1, 2.7], torso: 13.5, waist: 6.2, chest: 8, shoulder: 5.8 },
        upper: skin,
        fore: skin,
        hand: skin,
        handR: 2.8,
        thigh: pri,
        shin: sec,
        boot,
        bootR: 2.6,
        // Bare chest under an open vest
        trunk: (u, v) => (u < 0.16 ? acc : v > -0.12 && v < 0.62 ? skin : Math.floor(u * 9) % 3 === 0 ? sec : pri),
        behind: (p, b, pose, ph) => {
          const z = b.zoom;
          // The great drum on his back
          const at: Pt = [b.neck[0] - 8 * z, b.neck[1] + 4 * z];
          p.ball(at, 9.6 * z, acc);
          p.ball([at[0] - 0.6 * z, at[1]], 7.8 * z, metal);
          p.end();
          for (let i = 0; i < 3; i++) p.limb(along(at, ph * 3 + i * 120, 1 * z), along(at, ph * 3 + i * 120 + 50, 5.4 * z), 1.3 * z, 0.5 * z, acc);
          p.end();
          p.ribbon([b.hip[0] - 4 * z, b.hip[1] - 1 * z], [pose.wind[0] * 0.6, -6], z, 12, 2.2, sec, ph);
          p.end();
        },
        over: (p, b) => {
          const z = b.zoom;
          skirt(p, b, 0.34, 5, pri);
          // Small drum at the waist, and a string of beads
          p.limb([b.hip[0] + 2 * z, b.hip[1] - 0.6 * z], [b.hip[0] + 7 * z, b.hip[1] - 0.2 * z], 4.2 * z, 4.2 * z, acc);
          p.ball([b.hip[0] + 7.6 * z, b.hip[1]], 3.4 * z, metal);
          p.end();
          for (let i = 0; i < 6; i++) p.ball([b.neck[0] + (i - 2.2) * 1.9 * z, b.neck[1] + (3 + Math.sin((i / 5) * Math.PI) * 3) * z], 1.1 * z, i % 2 ? sec : acc);
          p.end();
        },
        weapon: (p, b, pose) => {
          const z = b.zoom;
          const a = b.turn(pose.weapon);
          for (const [hand, deg] of [[b.handF, a - 14], [b.handN, a]] as Array<[Pt, number]>) {
            p.limb(along(hand, deg, -3 * z), along(hand, deg, 13 * z), 1.2 * z, 1.5 * z, ramp('#a8713c'));
            p.end();
            p.ball(along(hand, deg, 14.5 * z), (pose.prop === 'storm' ? 4 : 2.9) * z, pose.prop === 'storm' ? glow : acc);
            p.end(pose.prop === 'storm' ? hex(c.accent) : undefined);
          }
        },
        front: (p, b) => {
          const z = b.zoom;
          p.limb(lerp(b.elbowN, b.handN, 0.55), lerp(b.elbowN, b.handN, 0.75), 3.3 * z, 3.3 * z, sec);
          p.end();
        },
      };
    case 'oriel':
      return {
        body: { legs: [11.5, 12], arms: [8.5, 8.5], legR: [3.4, 2.7, 2.1], armR: [2.3, 2, 1.8], torso: 14, waist: 3.7, chest: 5.8, shoulder: 4.2 },
        upper: sec,
        fore: metal,
        hand: skin,
        handR: 2.1,
        thigh: sec,
        shin: sec,
        boot,
        bootR: 2.2,
        // Every facet of the dress gives back another light
        trunk: (u, v) => {
          if (u < 0.12) return acc;
          const k = (Math.floor((u + v * 0.35) * 6) + Math.floor((v - u * 0.4 + 2) * 3)) % 4;
          return k === 0 ? sec : k === 1 ? metal : k === 2 ? glow : pri;
        },
        behind: (p, b, pose, ph) => {
          const z = b.zoom;
          // Shards that float behind her
          const at: Pt = [b.neck[0] - 5 * z, b.neck[1] - 1 * z];
          for (const [deg, far, long] of [[118, 15, 9], [146, 15, 11], [174, 15, 10], [202, 14, 8], [228, 13, 6]]) {
            const s = along(at, deg + Math.sin(ph + deg) * 3, far * z);
            const tip = along(s, deg, long * z);
            const low = along(s, deg + 180, long * 0.5 * z);
            p.limb(s, tip, 2.4 * z, 0.4 * z, deg % 3 ? pri : glow);
            p.limb(s, low, 2.4 * z, 0.4 * z, metal);
            p.end();
          }
          p.ribbon([b.neck[0] - 4 * z, b.neck[1] - 5 * z], [pose.wind[0] * 0.55, pose.wind[1] - 5], z, 19, 3, hair, ph);
          p.end();
        },
        over: (p, b, pose, ph) => {
          const z = b.zoom;
          // A long skirt of glass, open in front
          const low = lerp(b.kneeF, b.footF, 0.55);
          const back: Pt = [Math.min(b.hip[0] - 7 * z, low[0] - 2 * z) - pose.wind[0] * 0.35 * z, b.hip[1] + 17 * z + Math.sin(ph) * z];
          for (const [k, w] of [[0, sec], [1, metal], [2, pri]] as Array<[number, Ramp]>) {
            const to: Pt = [back[0] + k * 4.2 * z, back[1] - k * 1.4 * z];
            p.limb([b.hip[0] - (1.6 - k * 0.9) * z, b.hip[1]], to, 3.4 * z, 3.6 * z, w);
            p.end();
          }
          skirt(p, b, 0.62, 3.9, pri);
          p.limb([b.hip[0] - 4 * z, b.hip[1] - 1.4 * z], [b.hip[0] + 4.4 * z, b.hip[1] - 1.4 * z], 1.3 * z, 1.3 * z, acc);
          p.end();
        },
        front: (p, b) => {
          const z = b.zoom;
          p.limb([b.shoulderN[0] - 3 * z, b.shoulderN[1] - 3 * z], [b.shoulderN[0] + 1 * z, b.shoulderN[1] + 1 * z], 0.6 * z, 3 * z, metal);
          p.end();
        },
        weapon: (p, b, pose) => {
          const z = b.zoom;
          if (pose.prop !== 'shard') return;
          const a = b.turn(pose.weapon);
          for (const [hand, long] of [[b.handF, 10], [b.handN, 15]] as Array<[Pt, number]>) {
            p.limb(along(hand, a, 2 * z), along(hand, a, 7 * z), 0.6 * z, 2.6 * z, metal);
            p.limb(along(hand, a, 7 * z), along(hand, a, long * z), 2.6 * z, 0.4 * z, glow);
            p.end(hex(c.accent));
          }
        },
      };
    case 'nadir':
      return {
        body: { legs: [11.5, 12], arms: [10.5, 10], legR: [4.7, 3.9, 3.2], armR: [4, 3.5, 3.7], torso: 16.5, waist: 5.6, chest: 10, shoulder: 7.4 },
        upper: sec,
        fore: pri,
        hand: skin,
        handR: 3.7,
        thigh: pri,
        shin: sec,
        boot,
        bootR: 3.1,
        // A sky with its stars, and a dying sun where the heart would be
        trunk: (u, v) => {
          const d = Math.hypot((u - 0.62) * 1.9, v - 0.16);
          if (d < 0.17) return glow;
          if (d < 0.32) return acc;
          if (d < 0.4) return hair;
          const star = Math.floor(u * 11) * 7 + Math.floor((v + 1) * 6) * 13;
          return star % 17 === 0 ? glow : Math.abs(v + u * 0.6 - 0.1) < 0.1 ? metal : u > 0.45 ? sec : pri;
        },
        behind: (p, b, pose, ph) => {
          const z = b.zoom;
          // The night follows him, burning at the edge
          for (const [k, len] of [[3, 24], [2, 29], [1, 31], [0, 27]]) {
            const at: Pt = [b.neck[0] - (2 + k) * z, b.neck[1] + (1 + k * 2) * z];
            const wind: Pt = [pose.wind[0] * (0.95 - k * 0.2) - 1, pose.wind[1] - 1 - k * 5];
            p.ribbon(at, wind, z, len + 4, 3.4, hair, ph + k);
            p.ribbon(at, wind, z, len, 4.6, k % 2 ? sec : pri, ph + k);
            p.end();
          }
        },
        over: (p, b) => {
          const z = b.zoom;
          skirt(p, b, 0.36, 5.2, sec);
          p.limb([b.shoulderF[0], b.shoulderF[1] + 1 * z], [b.shoulderF[0] + 2 * z, b.shoulderF[1] - 6 * z], 3.8 * z, 0.6 * z, dark(metal));
          p.end();
        },
        front: (p, b) => {
          const z = b.zoom;
          // A crescent on the shoulder, and claws of light
          p.ball([b.shoulderN[0] - 1 * z, b.shoulderN[1] + 0.4 * z], 4.8 * z, metal);
          p.limb([b.shoulderN[0] - 4 * z, b.shoulderN[1] - 1 * z], [b.shoulderN[0] - 6 * z, b.shoulderN[1] - 9 * z], 2.6 * z, 0.4 * z, metal);
          p.end();
          const h = b.handN;
          const a = Math.atan2(-(h[1] - b.elbowN[1]), h[0] - b.elbowN[0]) / RAD;
          for (const s of [-30, 0, 30]) p.limb(along(h, a + s, 2.4 * z), along(h, a + s * 0.6, 7.6 * z), 1.2 * z, 0.4 * z, acc);
          p.end();
        },
        weapon: (p, b, pose) => {
          const z = b.zoom;
          const a = Math.atan2(-(b.handF[1] - b.elbowF[1]), b.handF[0] - b.elbowF[0]) / RAD;
          for (const s of [-28, 0, 28]) p.limb(along(b.handF, a + s, 2 * z), along(b.handF, a + s * 0.6, 7 * z), 1.1 * z, 0.4 * z, acc);
          p.end();
          if (pose.prop !== 'sun') return;
          const at = along(b.handN, a, 4 * z);
          p.ball(at, 7 * z, hair);
          p.ball(at, 5.4 * z, acc);
          p.ball(at, 3 * z, glow);
          p.end();
        },
      };
    case 'zarek':
      return {
        body: { legs: [10.5, 11], arms: [9, 8.5], legR: [4.3, 3.6, 2.8], armR: [3.5, 3, 2.9], torso: 14.5, waist: 4.9, chest: 8, shoulder: 5.8 },
        upper: skin,
        fore: metal,
        hand: skin,
        handR: 2.9,
        thigh: sec,
        shin: sec,
        boot: acc,
        bootR: 3,
        // Open breastplate over dark mail
        trunk: (u, v) => (u < 0.14 ? acc : u > 0.5 ? (v > 0.24 && v < 0.38 ? dark(metal) : v > -0.35 ? metal : sec) : Math.floor(u * 9) % 2 && v > 0 ? dark(sec) : sec),
        behind: (p, b, pose, ph) => {
          const z = b.zoom;
          tusk(p, [b.shoulderF[0] + 2 * z, b.shoulderF[1] + 1 * z], z, 52, 14, 4.4, dark(acc), dark(metal));
          p.ribbon([b.neck[0] - 5 * z, b.neck[1] + 3 * z], [pose.wind[0] * 0.75, pose.wind[1] - 6], z, 21, 3.4, pri, ph + 1);
          p.end();
          // The mane, down to the waist
          for (const [k, len] of [[2, 11], [1, 14], [0, 11]]) {
            p.ribbon([b.neck[0] - (4 + k * 0.6) * z, b.neck[1] - (9 - k * 4) * z], [pose.wind[0] * 0.7, pose.wind[1] - k * 3], z, len, 3.6, hair, ph + k);
            p.end();
          }
        },
        over: (p, b, pose, ph) => {
          const z = b.zoom;
          skirt(p, b, 0.34, 4.6, pri);
          p.ribbon([b.hip[0] + 1 * z, b.hip[1]], [pose.wind[0] * 0.25 - 1, -9], z, 10, 2.4, pri, ph);
          p.end();
          p.limb([b.hip[0] - 4.6 * z, b.hip[1] - 1.4 * z], [b.hip[0] + 5 * z, b.hip[1] - 1.4 * z], 1.7 * z, 1.7 * z, acc);
          p.end();
        },
        front: (p, b, pose) => {
          const z = b.zoom;
          tusk(p, [b.shoulderN[0] - 2 * z, b.shoulderN[1] + 0.6 * z], z, 146, 15, 4.6, acc, metal);
          claws(p, b.elbowN, b.handN, z, pose.prop === 'claw' ? 8.4 : 5.6, pose.prop === 'claw' ? glow : metal);
        },
        weapon: (p, b, pose) => claws(p, b.elbowF, b.handF, b.zoom, pose.prop === 'claw' ? 8 : 5.4, pose.prop === 'claw' ? glow : metal),
      };
    default:
      // Rumbo: the explorer of Open Realms, with his drill
      return {
        body: { ...BODY, legs: [9, 9.5], torso: 12.5, legR: [3.7, 3.2, 2.8], armR: [2.9, 2.6, 2.3], waist: 5, chest: 6.4 },
        upper: sec,
        fore: sec,
        hand: boot,
        handR: 2.7,
        thigh: ramp('#3a5870'),
        shin: ramp('#3a5870'),
        boot,
        bootR: 3,
        trunk: (u, v) => (u < 0.16 ? (v > 0.1 && v < 0.5 ? metal : boot) : v > 0.18 && v < 0.34 ? dark(sec) : sec),
        behind: (p, b, pose, ph) => {
          const z = b.zoom;
          // The scarf in the wind
          p.ribbon([b.neck[0] - 3 * z, b.neck[1] + 1 * z], pose.wind, z, 20, 2.4, acc, ph);
          p.end();
        },
        over: (p, b) => {
          const z = b.zoom;
          skirt(p, b, 0.2, 4, sec);
          p.limb([b.neck[0] - 4 * z, b.neck[1] + 1 * z], [b.neck[0] + 4 * z, b.neck[1] + 1.8 * z], 2.5 * z, 2.2 * z, acc);
          p.end();
          for (const [k, f] of [[b.kneeN, b.footN], [b.kneeF, b.footF]] as Array<[Pt, Pt]>) p.limb(lerp(k, f, 0.5), f, 3.1 * z, 3 * z, boot);
          p.end();
        },
        weapon: (p, b, pose) => {
          const z = b.zoom;
          if (pose.prop === 'boomerang') {
            const at = along(b.handN, 60, 4 * z);
            p.limb(at, along(at, 130, 8 * z), 1.7 * z, 1.2 * z, acc);
            p.limb(at, along(at, 20, 8 * z), 1.7 * z, 1.2 * z, acc);
            p.end();
          }
        },
        front: (p, b, pose) => {
          if (pose.prop !== 'drill') return;
          const z = b.zoom;
          const a = b.turn(pose.weapon);
          const base = along(b.handN, a, 1 * z);
          p.limb(base, along(base, a, 4 * z), 4.4 * z, 4.6 * z, acc);
          p.end();
          // Spiral cone
          for (let i = 0; i <= 14; i++) {
            const t = i / 14;
            const at = along(base, a, (5 + t * 14) * z);
            p.limb(along(at, a + 90, 4.4 * (1 - t) * z), along(at, a - 90, 4.4 * (1 - t) * z), 0.9 * z, 0.9 * z, i % 4 < 2 ? metal : [metal[0], metal[0], metal[1]]);
          }
          p.end();
        },
      };
    case 'mirela':
      return {
        body: { ...BODY, legs: [11, 11.5], legR: [3.3, 2.6, 2.1], armR: [2.6, 2.4, 2], waist: 4, chest: 5.4, shoulder: 3.9 },
        upper: pri,
        fore: pri,
        hand: skin,
        handR: 2.1,
        thigh: sec,
        shin: sec,
        boot,
        bootR: 2.1,
        // A robe of paper, crossed in ink, with a wide sash
        trunk: (u, v) => (u < 0.24 ? (u > 0.09 && u < 0.15 ? metal : acc) : Math.abs(v - 0.62 + u * 0.75) < 0.1 ? sec : u > 0.86 ? sec : pri),
        behind: (p, b, pose, ph) => {
          const z = b.zoom;
          // The poem she carries on her back, still open
          const at: Pt = [b.neck[0] - 7 * z, b.neck[1] + 6 * z];
          p.ribbon(at, [pose.wind[0] * 0.8, pose.wind[1] - 6], z, 21, 3.6, pri, ph + 1);
          p.end();
          p.limb([at[0] - 2 * z, at[1] - 6 * z], [at[0] + 3 * z, at[1] + 6 * z], 2.6 * z, 2.6 * z, sec);
          p.ball([at[0] - 2.6 * z, at[1] - 8 * z], 1.7 * z, metal);
          p.ball([at[0] + 3.6 * z, at[1] + 8 * z], 1.7 * z, metal);
          p.end();
          // Hair that ends like a stroke
          for (const [k, len] of [[1, 20], [0, 25]]) {
            p.ribbon([b.neck[0] - (4 + k) * z, b.neck[1] - (7 - k * 3) * z], [pose.wind[0] * 0.65, pose.wind[1] - 4 - k * 3], z, len, 3, hair, ph + k * 1.4);
            p.end();
          }
        },
        over: (p, b, pose, ph) => {
          const z = b.zoom;
          skirt(p, b, 0.8, 4.2, pri);
          p.ribbon([b.hip[0] - 4 * z, b.hip[1]], [pose.wind[0] * 0.55, -8], z, 16, 3, pri, ph);
          p.end();
          // The hem got wet with ink
          p.limb(lerp(b.hipN, b.kneeN, 0.72), lerp(b.hipN, b.kneeN, 0.92), 4.7 * z, 4.8 * z, sec);
          p.end();
          p.ribbon([b.hip[0] + 1 * z, b.hip[1] - 2 * z], [pose.wind[0] * 0.35 - 1, -9], z, 11, 1.8, acc, ph + 2);
          p.end();
        },
        front: (p, b) => {
          const z = b.zoom;
          // A long sleeve that hangs from the arm
          const from = lerp(b.elbowN, b.handN, 0.1);
          const to = lerp(b.elbowN, b.handN, 0.78);
          const low: Pt = [(from[0] + to[0]) / 2 - 1.4 * z, Math.max(from[1], to[1]) + 5.4 * z];
          p.limb(from, low, 2.4 * z, 1.6 * z, pri);
          p.limb(to, low, 2.6 * z, 1.6 * z, pri);
          p.limb(lerp(from, low, 0.75), low, 1.7 * z, 1.7 * z, sec);
          p.end();
        },
        weapon: (p, b, pose) => {
          const z = b.zoom;
          if (pose.prop === 'none') return;
          const a = b.turn(pose.weapon);
          // A brush as tall as she is
          p.limb(along(b.handN, a, -15 * z), along(b.handN, a, 17 * z), 1.1 * z, 1.2 * z, acc);
          p.end();
          p.limb(along(b.handN, a, 16 * z), along(b.handN, a, 19 * z), 2 * z, 2.3 * z, metal);
          p.end();
          const wet = pose.prop === 'ink';
          p.limb(along(b.handN, a, 20 * z), along(b.handN, a, 24 * z), 2.6 * z, 3.4 * z, pri);
          p.limb(along(b.handN, a, 24 * z), along(b.handN, a - 7, (wet ? 34 : 31) * z), (wet ? 3.8 : 3.3) * z, 0.4 * z, sec);
          p.end();
          if (wet) {
            for (const [d, off, r] of [[33, 26, 1.5], [37, 10, 1.1], [30, -26, 1.2]]) p.ball(along(b.handN, a + off, d * z), r * z, sec);
            p.end();
          }
        },
      };
    case 'boldo':
      return {
        body: { legs: [9.5, 10], arms: [11, 11], legR: [5.8, 5, 4.4], armR: [4.8, 4.6, 5], torso: 17, waist: 8.4, chest: 11, shoulder: 8 },
        upper: skin,
        fore: pri,
        hand: metal,
        handR: 4.6,
        thigh: pri,
        shin: skin,
        boot: metal,
        bootR: 3.7,
        // Bark in rings, with an amber heart and moss on the shoulders
        trunk: (u, v) => {
          const d = Math.hypot((u - 0.56) * 1.9, v - 0.22);
          if (d < 0.16) return glow;
          if (d < 0.3) return acc;
          if (d < 0.4) return dark(pri);
          if (u > 0.86 || (u > 0.74 && Math.floor((v + 1) * 5) % 2 === 0)) return hair;
          if (u < 0.12) return hair;
          return Math.floor(u * 13 + v * 2.4) % 4 === 0 ? pri : skin;
        },
        behind: (p, b, pose, ph) => {
          const z = b.zoom;
          // A tree has been growing on his back for a long time
          const at: Pt = [b.neck[0] - 8 * z, b.neck[1] + 3 * z];
          const sway = Math.sin(ph) * 2 - pose.wind[0] * 0.25;
          const fork = along(at, 118 + sway, 15 * z);
          p.limb(at, fork, 3.2 * z, 1.9 * z, pri);
          p.end();
          for (const [deg, long, r] of [[168, 10, 4.4], [112, 10, 5], [52, 9, 3.8]]) {
            const tip = along(fork, deg + sway * 1.6, long * z);
            p.limb(fork, tip, 1.8 * z, 1 * z, pri);
            p.end();
            p.ball(along(tip, deg - 60, 3.2 * z), r * 0.8 * z, dark(hair));
            p.ball(along(tip, deg + 70, 3 * z), r * 0.8 * z, hair);
            p.ball(tip, r * z, hair);
            p.end();
            p.ball(along(tip, deg + 200, 2 * z), 1 * z, acc);
            p.end();
          }
          // Vines
          p.ribbon([b.hip[0] - 6 * z, b.hip[1] - 3 * z], [pose.wind[0] * 0.5, -8], z, 14, 1.6, hair, ph);
          p.end();
        },
        over: (p, b, pose, ph) => {
          const z = b.zoom;
          p.ball([b.shoulderF[0], b.shoulderF[1] - 1 * z], 5.4 * z, dark(metal));
          p.end();
          // Leaves for a belt
          for (let k = 0; k < 6; k++) {
            const at: Pt = [b.hip[0] + (k * 2.8 - 7) * z, b.hip[1] - 1 * z];
            p.limb(at, [at[0] - pose.wind[0] * 0.15 * z, at[1] + (6.4 + Math.sin(ph + k) + (k % 2) * 1.6) * z], 2.3 * z, 0.5 * z, k % 2 ? hair : dark(hair));
          }
          p.end();
        },
        front: (p, b) => {
          const z = b.zoom;
          // A stone on the shoulder, with moss on top
          const at: Pt = [b.shoulderN[0] - 1.8 * z, b.shoulderN[1] - 0.4 * z];
          p.ball(at, 6 * z, metal);
          p.end();
          p.limb([at[0] - 3.4 * z, at[1] - 3.6 * z], [at[0] + 2.6 * z, at[1] - 4 * z], 2.2 * z, 1.8 * z, hair);
          p.end();
          // And a bracelet of vines
          p.limb(lerp(b.elbowN, b.handN, 0.32), lerp(b.elbowN, b.handN, 0.42), 5.2 * z, 5.2 * z, hair);
          p.end();
        },
        weapon: (p, b, pose) => {
          const z = b.zoom;
          if (pose.prop !== 'root') return;
          for (const [e, h] of [[b.elbowF, b.handF], [b.elbowN, b.handN]] as Array<[Pt, Pt]>) {
            const a = Math.atan2(-(h[1] - e[1]), h[0] - e[0]) / RAD;
            for (const s of [-34, 0, 34]) p.limb(along(h, a + s, 3 * z), along(h, a + s * 1.3, 11 * z), 1.8 * z, 0.5 * z, pri);
            p.end();
          }
        },
      };
    case 'alba':
      return {
        body: { legs: [12, 12.5], arms: [9, 9], legR: [3.4, 2.7, 2.2], armR: [2.4, 2.1, 1.9], torso: 14.5, waist: 3.8, chest: 6, shoulder: 4.4 },
        upper: skin,
        fore: metal,
        hand: skin,
        handR: 2.2,
        thigh: pri,
        shin: pri,
        boot,
        bootR: 2.2,
        // The colors of the sky a minute before the sun
        trunk: (u, v) => {
          if (u < 0.13) return acc;
          const d = Math.hypot((u - 0.7) * 1.7, v - 0.24);
          if (d < 0.14) return glow;
          if (d < 0.26) return acc;
          return u > 0.82 ? metal : v < -0.25 + u * 0.4 ? sec : pri;
        },
        behind: (p, b, pose, ph) => {
          const z = b.zoom;
          // Half a sun that rises behind her
          const at: Pt = [b.neck[0] - 4 * z, b.neck[1] - 2 * z];
          for (let i = 0; i < 11; i++) {
            const deg = 24 + i * 16.8 + Math.sin(ph) * 2;
            const long = i % 2 ? 24 : 19.5;
            p.limb(along(at, deg, 13 * z), along(at, deg, long * z), 1.7 * z, 0.5 * z, i % 2 ? metal : sec);
          }
          p.end();
          for (let i = 0; i <= 20; i++) p.ball(along(at, 14 + i * 9.4, 13 * z), 1.5 * z, metal);
          p.end();
          // Two veils
          for (const [k, c1, len] of [[1, sec, 26], [0, acc, 21]] as Array<[number, Ramp, number]>) {
            p.ribbon([b.neck[0] - (3 + k) * z, b.neck[1] + (3 + k * 4) * z], [pose.wind[0] * (0.7 + k * 0.15), pose.wind[1] - 3 - k * 4], z, len, 2.6, c1, ph + k * 2);
            p.end();
          }
        },
        over: (p, b, pose, ph) => {
          const z = b.zoom;
          // A dress like a flower that opens downwards
          const low = Math.max(b.kneeN[1], b.kneeF[1]) + 5 * z;
          for (const [k, c1] of [[0, sec], [1, pri], [2, sec], [3, pri]] as Array<[number, Ramp]>) {
            const x = b.hip[0] + (k * 4.6 - 9.4 - pose.wind[0] * 0.28 * (1 - k * 0.2)) * z;
            p.limb([b.hip[0] + (k - 1.6) * 1.6 * z, b.hip[1]], [x, low + Math.sin(ph + k) * z - k * 0.8 * z], 2.8 * z, 3.8 * z, c1);
            p.end();
          }
          skirt(p, b, 0.7, 3.8, pri);
          p.limb([b.hip[0] - 4 * z, b.hip[1] - 1.4 * z], [b.hip[0] + 4.4 * z, b.hip[1] - 1.4 * z], 1.5 * z, 1.5 * z, acc);
          p.end();
        },
        front: (p, b) => {
          const z = b.zoom;
          p.ball([b.shoulderN[0] - 0.6 * z, b.shoulderN[1] - 0.6 * z], 3.4 * z, metal);
          p.end();
        },
        weapon: (p, b, pose) => {
          const z = b.zoom;
          if (pose.prop === 'ray') {
            const a = b.turn(pose.weapon);
            p.limb(along(b.handN, a, -9 * z), along(b.handN, a, 24 * z), 0.6 * z, 1.8 * z, glow);
            p.limb(along(b.handN, a, 24 * z), along(b.handN, a, 32 * z), 1.8 * z, 0.4 * z, glow);
            p.end(hex(c.accent));
          } else if (pose.prop === 'sun') {
            const at: Pt = [b.handF[0], b.handF[1] - 4 * z];
            for (let i = 0; i < 8; i++) p.limb(along(at, i * 45, 5 * z), along(at, i * 45, 8.4 * z), 1.2 * z, 0.4 * z, acc);
            p.ball(at, 4.8 * z, glow);
            p.end(hex(c.accent));
          }
        },
      };
  }
}

function headPalette(c: Colors, id: FighterId): Record<string, RGBA> {
  const skin = ramp(c.skin);
  const hair = ramp(c.hair);
  const acc = ramp(c.accent);
  const pri = ramp(c.primary);
  const metal = ramp(c.metal);
  const porcelain = ramp('#e9ecf8');
  return {
    s: skin[1],
    S: skin[0],
    h: hair[1],
    H: hair[0],
    i: id === 'umbra' ? porcelain[0] : hair[2],
    a: acc[1],
    A: acc[0],
    p: pri[1],
    P: pri[0],
    m: metal[1],
    M: metal[0],
    n: id === 'rumbo' ? pri[2] : metal[2],
    k: hex('#1a1326'),
    w: id === 'umbra' ? porcelain[1] : hex('#ffffff'),
    g: id === 'umbra' ? hex(c.accent) : hex(c.glow),
    r: hex('#8c2f39'),
  };
}

export const FRAME_W = 116;
export const FRAME_H = 88;
/** Where the feet are inside a frame. */
export const FOOT: Pt = [52, 80];

/** Who does not only change color from phase 2 on: these have another body. */
export const TRANSFORMS: readonly FighterId[] = ['zarek'];

/**
 * Paints a fighter in a pose. With `zoom` 2 or 4, the frame is that much bigger.
 * `beast` is the body of phase 2 and above, for those in `TRANSFORMS`.
 */
export function paintFighter(id: FighterId, look: 0 | 1, pose: FullPose, phase = 0, zoom = 1, c: Colors = COLORS[id][look], beast = false): RigPainter {
  const kit = beast ? lionKit(c) : kitOf(id, c);
  const p = new RigPainter(FRAME_W * zoom, FRAME_H * zoom);
  const ground: Pt = [FOOT[0] * zoom, FOOT[1] * zoom];
  const b = solve(pose, kit.body, ground, zoom);
  const z = zoom;
  const { legR, armR } = kit.body;

  const arm = (s: Pt, e: Pt, h: Pt, far: boolean) => {
    const f = far ? dark : (r: Ramp) => r;
    p.limb(s, e, armR[0] * z, armR[1] * z, f(kit.upper));
    p.end();
    p.limb(e, h, armR[1] * z, armR[2] * z, f(kit.fore));
    p.end();
    p.ball(h, kit.handR * z, f(kit.hand));
    p.end();
  };
  const leg = (h: Pt, k: Pt, f: Pt, far: boolean) => {
    const g = far ? dark : (r: Ramp) => r;
    const dx = f[0] - k[0];
    const dy = f[1] - k[1];
    const d = Math.hypot(dx, dy) || 1;
    p.limb(h, k, legR[0] * z, legR[1] * z, g(kit.thigh));
    p.limb(k, f, legR[1] * z, legR[2] * z, g(kit.shin));
    p.end();
    p.limb([f[0] - (dy / d) * z, f[1] + (dx / d) * z], [f[0] + (dy / d) * 3.6 * z, f[1] - (dx / d) * 3.6 * z], kit.bootR * z, kit.bootR * 0.85 * z, g(kit.boot));
    p.end();
  };

  kit.behind?.(p, b, pose, phase);
  arm(b.shoulderF, b.elbowF, b.handF, true);
  leg(b.hipF, b.kneeF, b.footF, true);
  leg(b.hipN, b.kneeN, b.footN, false);
  p.trunk(b, kit.body, kit.trunk);
  p.end();
  kit.over?.(p, b, pose, phase);
  const art = beast ? LION : HEADS[id];
  const swap = pose.face === 'calm' ? {} : art[pose.face];
  const rows = art.calm.map((r, i) => (swap as Record<number, string>)[i] ?? r);
  const face = headPalette(c, id);
  if (beast) {
    // Fur instead of skin
    [face.S, face.s] = ramp(c.secondary);
  }
  p.head(rows, face, [b.neck[0] + (beast ? 2 * z : id === 'zarek' ? -3 * z : 0), b.neck[1] + (beast ? 3 : 1) * z], pose.spin + pose.tilt + pose.lean * 0.35, z);
  p.end();
  kit.weapon?.(p, b, pose);
  arm(b.shoulderN, b.elbowN, b.handN, false);
  kit.front?.(p, b, pose);
  p.outline();
  for (const a of pose.arcs) p.arc(a, ground, z, hex(a.color ?? c.glow));
  return p;
}
