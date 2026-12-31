// The Rooster That Wakes the Sun: a chest where the colors of a dawn go from violet to white, a sun
// coming up where the comb would be, and a tail of long arcs of light. It crows, and it is day.

import { hex, mix, type PixelCanvas, type RGBA } from '../pixels';
import { clay, INK, limb, lump, plate, type Clay, type GiantArt, type Pt } from './kit';

const VIOLET: Clay = clay(hex('#b58cff'), hex('#6a35c8'), hex('#261058'));
const PLUM: Clay = clay(hex('#f08ad8'), hex('#a82c98'), hex('#421058'));
const ROSE: Clay = clay(hex('#ff9f9a'), hex('#dc3a66'), hex('#661240'));
const CORAL: Clay = clay(hex('#ffd49a'), hex('#ff7a45'), hex('#a02a3a'));
const GOLD: Clay = clay(hex('#fff8c4'), hex('#ffbe32'), hex('#b0501c'));
const CREAM: Clay = clay(hex('#ffffff'), hex('#ffeccc'), hex('#d08a78'));
const RED: Clay = clay(hex('#ff8a70'), hex('#d81e3c'), hex('#5e0a2c'));
const CLOUD: Clay = clay(hex('#ffe4d0'), hex('#f58fa6'), hex('#7c3478'));
const DAWN: Clay[] = [CREAM, GOLD, CORAL, ROSE, PLUM, VIOLET];
const WHITE = hex('#ffffff');

/** A long feather along a curve, with its shaft and a bright side. `w`: its widest half. */
function plume(pc: PixelCanvas, a: Pt, c: Pt, b: Pt, w: number, t5: Clay, tip?: RGBA, fat = 0.6): void {
  const n = Math.ceil((Math.hypot(c[0] - a[0], c[1] - a[1]) + Math.hypot(b[0] - c[0], b[1] - c[1])) * 1.5);
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = (1 - t) ** 2 * a[0] + 2 * t * (1 - t) * c[0] + t * t * b[0];
    const y = (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * c[1] + t * t * b[1];
    const dx = 2 * (1 - t) * (c[0] - a[0]) + 2 * t * (b[0] - c[0]);
    const dy = 2 * (1 - t) * (c[1] - a[1]) + 2 * t * (b[1] - c[1]);
    const l = Math.hypot(dx, dy) || 1;
    // The side that looks at the light
    const side = -dy * 0.5 - dx * 0.8 < 0 ? 1 : -1;
    const [nx, ny] = [(dy / l) * side, (-dx / l) * side];
    const r = w * (t < fat ? 0.45 + 0.55 * Math.sin((t / fat) * 1.57) : Math.sqrt(Math.max(0, 1 - ((t - fat) / (1 - fat)) ** 2)));
    for (let s = -r; s <= r; s += 0.6) {
      const k = s / Math.max(1, w);
      let col = k > 0.55 ? t5[1] : k > 0.12 ? t5[2] : k > -0.12 ? t5[0] : k > -0.6 ? t5[2] : t5[3];
      if (s < -r + 0.9) col = t5[4];
      if (tip && t > 0.84) col = s < -r + 0.9 ? t5[2] : tip;
      pc.set(Math.round(x + nx * s), Math.round(y + ny * s), col);
    }
  }
}

/** A round feather over what is painted: light in its edge, dark under it. */
function scale(pc: PixelCanvas, cx: number, cy: number, r: number, t5: Clay): void {
  for (let y = Math.floor(cy - r * 0.6); y <= cy + r + 1; y++) {
    for (let x = Math.floor(cx - r); x <= cx + r; x++) {
      if (pc.alpha(x, y) === 0) continue;
      const d = Math.hypot(x + 0.5 - cx, (y + 0.5 - cy) * (y < cy ? 1.6 : 0.95));
      if (d > r) continue;
      pc.set(x, y, d > r - 1 && y > cy ? t5[4] : d > r - 2.4 && y > cy ? t5[1] : y < cy + r * 0.15 ? t5[3] : t5[2]);
    }
  }
}

const quad = (a: number, b: number, k: number) => a + (b - a) * k;

export const ALBA: GiantArt = {
  tones: ['#ffffff', '#fff2a0', '#ffb52e', '#ff5f6e', '#6a2a9a'],
  body: {
    w: 116,
    h: 88,
    frames: 1,
    pivot: [58, 86],
    paint: (pc) => {
      // It stands on the first clouds of the morning
      for (const [x, y, r] of [[18, 84, 13], [98, 85, 13], [38, 80, 14], [80, 81, 14]]) lump(pc, x, y, r, r * 0.8, CLOUD, { grain: 0, seed: x });
      // Rump and chest, as proud as they can be
      lump(pc, 44, 50, 32, 28, PLUM, { deg: -18, grain: 0 });
      lump(pc, 66, 42, 31, 36, ROSE, { deg: -8, grain: 0 });
      // Dawn, from its feet to its neck
      for (let row = 9; row >= 0; row--) {
        const y = 10 + row * 7.4;
        const tones = DAWN[Math.min(5, Math.floor(row * 0.62))];
        for (let x = 12 + (row & 1) * 6; x < 104; x += 12) scale(pc, x, y + Math.abs(x - 68) * -0.1, 8.4, tones);
      }
      // Legs of gold, with claws that hold the cloud
      for (const x of [42, 74]) {
        limb(pc, [x, 70], [x + 1, 80], 5, 4, GOLD, { grain: 0 });
        for (const d of [-9, 1, 11]) limb(pc, [x + 1, 80], [x + d, 85], 3.4, 2.2, GOLD, { grain: 0 });
      }
      for (const [x, y, r] of [[58, 87, 12], [6, 88, 8], [109, 88, 8]]) lump(pc, x < 10 ? x + 4 : x > 100 ? x - 4 : x, y, r, r * 0.6, CLOUD, { grain: 0, seed: x });
      pc.outline(INK);
    },
  },
  neck: [66, 30],
  head: {
    w: 80,
    h: 76,
    frames: 2,
    pivot: [30, 66],
    paint: (pc, n) => {
      // The comb: a sun that comes up behind its head
      const [sx, sy] = [36, 27];
      const long = n ? 25 : 21;
      for (let i = 0; i < 9; i++) {
        const a = (-188 + i * 22) * (Math.PI / 180);
        const r = i % 2 ? long - 5 : long;
        const [ca, sa] = [Math.cos(a), Math.sin(a)];
        plate(pc, [[sx + ca * 9 - sa * 4.4, sy + sa * 9 + ca * 4.4], [sx + ca * r, sy + sa * r], [sx + ca * 9 + sa * 4.4, sy + sa * 9 - ca * 4.4]], n ? GOLD : i % 2 ? CORAL : RED, { light: 0.6, edge: 1.2, grain: 0 });
      }
      pc.disc(sx, sy, 12.5, RED[3]);
      pc.disc(sx, sy, 11, GOLD[2]);
      pc.disc(sx + 1, sy - 1, 8.6, n ? WHITE : GOLD[0]);
      // Neck, and the long feathers that fall from it
      limb(pc, [30, 60], [38, 42], 15, 11, GOLD, { grain: 0 });
      const wide = n ? 5 : 0;
      for (let i = 0; i < 7; i++) {
        const k = [0, 6, 1, 5, 2, 4, 3][i] / 6;
        plume(pc, [quad(29, 45, k), 40], [quad(12 - wide, 50, k), 50], [quad(8 - wide, 54 + wide * 0.6, k), quad(62, 66, Math.sin(k * 3.14)) + (n ? -2 : 2)], 4.6, i % 2 ? CORAL : GOLD, undefined, 0.4);
      }
      // Head
      lump(pc, 40, 38, 14, 12.5, CREAM, { grain: 0 });
      // Wattles
      const drop = n ? 5 : 0;
      lump(pc, 50, 53 + drop, 5, 8, RED, { grain: 0, deg: -8 });
      lump(pc, 43, 53 + drop * 0.6, 4, 7, RED, { grain: 0 });
      // The beak
      if (n) {
        // Open as a door: the day is inside
        plate(pc, [[44, 36], [70, 24], [74, 40], [66, 58], [46, 50]], CORAL, { light: 0.9, edge: 0.1, grain: 0 });
        lump(pc, 58, 41, 11, 9, [WHITE, WHITE, hex('#fff2a0'), hex('#ffd24a'), hex('#ff9a3a')], { grain: 0 });
        plate(pc, [[44, 25], [58, 16], [71, 12], [78, 17], [77, 27], [71, 24], [60, 30], [46, 37]], GOLD, { light: 0.62, edge: 2.2, grain: 0 });
        plate(pc, [[45, 47], [57, 52], [70, 53], [66, 60], [54, 61], [44, 54]], GOLD, { light: 0.42, edge: 1.8, grain: 0 });
      } else {
        plate(pc, [[46, 42], [66, 43], [60, 49], [47, 49]], GOLD, { light: 0.35, edge: 1.6, grain: 0 });
        plate(pc, [[46, 30], [58, 28], [69, 33], [74, 41], [72, 47], [66, 43], [46, 44]], GOLD, { light: 0.62, edge: 2.2, grain: 0 });
        for (let x = 48; x < 67; x++) pc.set(x, 43, GOLD[4]);
      }
      // A red mask, and in it a fierce and noble eye
      plate(pc, [[29, 32], [38, 28], [50, 29], [52, 38], [46, 46], [36, 45]], RED, { light: 0.5, edge: 1.6, grain: 0 });
      const up = n ? -1 : 0;
      for (let y = 32; y < 41; y++) for (let x = 35; x < 48; x++) {
        const d = Math.hypot((x + 0.5 - 41.5) / 6.4, (y + 0.5 - 36.5) / 4.4);
        if (d < 1) pc.set(x, y + up, d > 0.78 ? INK : n ? (d < 0.55 ? WHITE : hex('#fff2a0')) : hex('#ffe08a'));
      }
      if (!n) {
        pc.rect(41, 34, 4, 5, INK);
        pc.set(43, 34, WHITE);
        pc.set(44, 34, WHITE);
      }
      plate(pc, [[31, 28 + up], [38, 30 + up], [50, 34 + up], [50, 37 + up], [40, 34 + up], [31, 32 + up]], [WHITE, WHITE, CREAM[1], CREAM[2], CREAM[3]], { light: 0.7, edge: 0.8, grain: 0 });
      pc.outline(INK);
    },
  },
  mouth: [66, 39],
  // Long arcs of light, from gold to violet
  back: {
    w: 126,
    h: 118,
    frames: 1,
    pivot: [100, 104],
    at: [30, 56],
    sway: 2.5,
    paint: (pc) => {
      const list: Array<[Pt, Pt, number, Clay]> = [
        [[10, 60], [14, 104], 7, VIOLET],
        [[6, 34], [8, 82], 7.5, PLUM],
        [[116, -6], [92, 14], 7, VIOLET],
        [[14, 6], [12, 58], 8, ROSE],
        [[104, -20], [66, 10], 8, PLUM],
        [[34, -14], [22, 36], 8.5, CORAL],
        [[78, -26], [40, 18], 9, GOLD],
      ];
      for (const [c, b, w, tones] of list) plume(pc, [100, 104], c, b, w, tones, tones === GOLD ? WHITE : tones[0], 0.72);
      lump(pc, 100, 104, 9, 9, PLUM, { grain: 0 });
      pc.outline(INK);
    },
  },
  arms: {
    near: [44, 36],
    far: [86, 34],
    upper: {
      w: 36,
      h: 46,
      frames: 1,
      pivot: [20, 13],
      tip: [20, 36],
      paint: (pc) => {
        lump(pc, 20, 13, 13, 11, ROSE, { grain: 0 });
        limb(pc, [20, 14], [20, 35], 10, 8.6, ROSE, { grain: 0 });
        for (const [x, y] of [[12, 32], [20, 34], [28, 31], [15, 24], [25, 24], [11, 15], [20, 15], [28, 15]]) scale(pc, x, y, 6.4, y > 28 ? CORAL : ROSE);
        pc.outline(INK);
      },
    },
    fore: {
      w: 48,
      h: 56,
      frames: 1,
      pivot: [32, 10],
      tip: [32, 40],
      paint: (pc) => {
        // The feathers go behind the bone
        for (let i = 0; i < 4; i++) plume(pc, [32, 12 + i * 8], [22, 18 + i * 8], [8 + i * 2, 32 + i * 6.5], 5, i & 1 ? PLUM : ROSE, GOLD[1], 0.6);
        limb(pc, [32, 10], [32, 41], 8.4, 7, CORAL, { grain: 0 });
        for (let i = 0; i < 4; i++) scale(pc, 31, 12 + i * 8.5, 7, i & 1 ? GOLD : CORAL);
        pc.outline(INK);
      },
    },
    hand: {
      w: 62,
      h: 56,
      frames: 2,
      pivot: [32, 10],
      paint: (pc, n) => {
        // The big feathers, that open like fingers
        const open = n ? 1 : 0.62;
        for (const i of [0, 4, 1, 3, 2]) {
          const a = (92 + (i - 1.4) * 21 * open) * (Math.PI / 180);
          const l = 40 - Math.abs(i - 1.6) * 3;
          const [ca, sa] = [Math.cos(a), Math.sin(a)];
          plume(pc, [32, 11], [32 + ca * l * 0.5 + 2, 11 + sa * l * 0.5], [32 + ca * l, 11 + sa * l], 5.2, n ? GOLD : [ROSE, CORAL, GOLD, GOLD, CORAL][i], n ? WHITE : CREAM[0], 0.55);
        }
        lump(pc, 32, 11, 8.6, 8.4, n ? CREAM : GOLD, { grain: 0 });
        pc.outline(INK);
      },
    },
    rest: [[-34, 20], [28, 12]],
  },
  strikes: 'arm',
  shot: {
    w: 36,
    h: 40,
    frames: 2,
    pivot: [18, 20],
    paint: (pc, n) => {
      // A feather of light
      plume(pc, [18, 3], [n ? 24 : 12, 18], [18, 37], 8, n ? CORAL : GOLD, WHITE);
      pc.outline(mix(INK, hex('#a02a3a'), 0.4));
    },
  },
};
