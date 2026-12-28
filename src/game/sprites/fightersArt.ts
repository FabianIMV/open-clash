// ============================================================================
// Original 16-bit pixel-art fighter sprites & stage parallax backgrounds.
// Each of the 6 fighters has bespoke headgear/silhouettes, weapons, and
// 13 distinct combat poses (idle, walk, crouch, jump, block, light, heavy,
// special, super, hit, ko, win) + portraits.
// ============================================================================

import { FIGHTERS, type FighterMeta } from '../types';
import { AtlasBuilder, type AtlasData } from './atlas';
import { hex, mix, PixelCanvas, type RGBA } from './pixels';

export type PoseName =
  | 'idle0'
  | 'idle1'
  | 'walk0'
  | 'walk1'
  | 'crouch'
  | 'jump'
  | 'block'
  | 'light'
  | 'heavy'
  | 'special'
  | 'super'
  | 'hit'
  | 'ko'
  | 'win';

const OUTLINE = hex('#0c0a14');
const WHITE = hex('#ffffff');

function drawFighterPose(meta: FighterMeta, pose: PoseName): PixelCanvas {
  const pc = new PixelCanvas(44, 34);
  const p = meta.palette;
  const skin = hex(p.skin);
  const skinD = hex(p.skinShade);
  const pri = hex(p.primary);
  const priD = hex(p.primaryDark);
  const sec = hex(p.secondary);
  const acc = hex(p.accent);
  const hair = hex(p.hair);
  const boot = hex(p.boot);
  const wep = hex(p.weapon);

  // Base center x=18, ground y=31
  const cx = 17;
  const gy = 31;

  if (pose === 'ko') {
    // Flat on the ground
    pc.rect(6, 25, 22, 5, pri);
    pc.rect(8, 26, 18, 3, priD);
    pc.rect(28, 24, 7, 6, skin);
    pc.rect(28, 24, 7, 2, hair);
    pc.rect(3, 26, 4, 4, boot);
    pc.outline(OUTLINE);
    return pc;
  }

  const bob = pose === 'idle1' ? 1 : pose === 'walk0' ? -1 : 0;
  const crouchY = pose === 'crouch' ? 7 : 0;
  const leanX =
    pose === 'light' || pose === 'heavy' || pose === 'special' || pose === 'super'
      ? 2
      : pose === 'hit'
        ? -3
        : pose === 'block'
          ? -1
          : 0;

  const bx = cx + leanX;
  const by = gy + bob + crouchY;

  // Flowing scarf / cape / hair tail behind fighter
  const capeWave = pose === 'idle1' || pose === 'walk1' || pose === 'special' || pose === 'super' ? 2 : 0;
  if (meta.id === 'kairo' || meta.id === 'vesper' || meta.id === 'solis' || meta.id === 'umbra') {
    pc.rect(bx - 10 - capeWave, by - 19, 7 + capeWave, 3, acc);
    pc.rect(bx - 12 - capeWave, by - 16, 5, 2, priD);
  }

  // Legs
  const leftLegX = pose === 'walk0' ? bx - 5 : pose === 'walk1' ? bx - 1 : pose === 'jump' ? bx - 4 : bx - 4;
  const rightLegX =
    pose === 'walk0'
      ? bx + 2
      : pose === 'walk1'
        ? bx + 5
        : pose === 'special' && meta.id === 'kairo'
          ? bx + 10
          : bx + 2;
  const legTop = by - (pose === 'crouch' ? 7 : 10);
  const legH = pose === 'crouch' ? 5 : pose === 'jump' ? 6 : 8;

  // Back leg
  pc.rect(leftLegX, legTop, 4, legH, priD);
  pc.rect(leftLegX - 1, legTop + legH - 2, 5, 3, boot);
  // Front leg (or flying kick for Kairo special!)
  if (pose === 'special' && meta.id === 'kairo') {
    pc.rect(bx + 2, by - 14, 14, 4, pri);
    pc.rect(bx + 14, by - 15, 5, 5, boot);
    pc.line(bx + 10, by - 17, bx + 22, by - 13, wep);
    pc.line(bx + 12, by - 11, bx + 23, by - 11, WHITE);
  } else {
    pc.rect(rightLegX, legTop, 4, legH, pri);
    pc.rect(rightLegX, legTop + legH - 2, 5, 3, boot);
  }

  // Torso (Bram is wider & armored)
  const tw = meta.id === 'bram' ? 12 : 10;
  const tx = bx - Math.floor(tw / 2);
  const ty = by - (pose === 'crouch' ? 15 : 19);
  pc.rect(tx, ty, tw, 10, pri);
  pc.rect(tx + 1, ty + 1, tw - 2, 8, pri);
  pc.rect(tx, ty + 6, tw, 3, priD);
  // Belt / sash
  pc.rect(tx, ty + 8, tw, 2, acc);
  // Chest emblem / armor plate
  pc.rect(tx + 2, ty + 2, tw - 4, 4, sec);
  if (meta.id === 'umbra') {
    pc.disc(bx, ty + 4, 2, acc); // glowing clockwork core
  }

  // Head
  const hx = bx - 4;
  const hy = ty - 8;
  pc.rect(hx, hy, 8, 8, skin);
  pc.rect(hx, hy + 6, 8, 2, skinD);
  // Eyes
  const eyeColor = meta.id === 'umbra' ? acc : meta.id === 'vesper' ? hex('#22d3ee') : OUTLINE;
  if (pose === 'hit') {
    pc.set(hx + 5, hy + 3, OUTLINE);
    pc.set(hx + 6, hy + 4, OUTLINE);
  } else {
    pc.rect(hx + 5, hy + 3, 2, 2, eyeColor);
    pc.set(hx + 5, hy + 3, WHITE);
  }

  // Unique headgear / hair per fighter
  if (meta.id === 'kairo') {
    pc.rect(hx - 1, hy - 1, 10, 3, hair);
    pc.rect(hx - 1, hy + 1, 10, 2, acc); // wind headband
  } else if (meta.id === 'bram') {
    pc.rect(hx - 1, hy - 2, 10, 4, sec); // horned iron helm
    pc.rect(hx + 2, hy - 4, 4, 2, acc);
    pc.rect(hx + 4, hy + 2, 4, 2, priD);
  } else if (meta.id === 'vesper') {
    pc.rect(hx - 2, hy - 2, 11, 3, hair); // spiked cyber hair + visor
    pc.rect(hx + 3, hy + 2, 6, 2, hex('#22d3ee'));
  } else if (meta.id === 'cora') {
    pc.rect(hx - 1, hy - 2, 10, 4, hair); // sea crest crown
    pc.rect(hx + 2, hy - 4, 2, 2, acc);
    pc.rect(hx + 5, hy - 3, 2, 2, acc);
  } else if (meta.id === 'solis') {
    pc.rect(hx - 2, hy - 2, 12, 3, pri); // alchemist sun hood/halo
    pc.rect(hx, hy - 4, 8, 2, acc);
  } else {
    // Umbra automaton crown
    pc.rect(hx - 1, hy - 3, 10, 4, priD);
    pc.rect(hx + 1, hy - 5, 2, 2, acc);
    pc.rect(hx + 5, hy - 5, 2, 2, acc);
    pc.rect(hx + 1, hy + 1, 6, 5, pri);
    pc.rect(hx + 4, hy + 3, 3, 2, acc);
  }

  // Arms & Attacks
  if (pose === 'block') {
    // Crossed guard arms + glowing shield arc
    pc.rect(bx + 2, ty + 1, 5, 7, sec);
    pc.rect(bx + 3, ty + 2, 3, 5, acc);
  } else if (pose === 'win') {
    // Victory fist raised high!
    pc.rect(bx - 6, ty - 6, 4, 9, pri);
    pc.rect(bx - 6, ty - 8, 4, 3, skin);
    pc.rect(bx + 4, ty - 7, 4, 10, pri);
    pc.rect(bx + 4, ty - 9, 4, 3, acc);
  } else if (pose === 'light') {
    // Fast punch / jab forward
    pc.rect(bx + 3, ty + 2, 11, 3, skin);
    pc.rect(bx + 12, ty + 1, 4, 5, acc);
    pc.line(bx + 16, ty + 3, bx + 21, ty + 3, WHITE);
  } else if (pose === 'heavy') {
    // Big weapon swing or power strike
    pc.rect(bx + 3, ty + 1, 10, 4, pri);
    pc.rect(bx + 12, ty, 5, 5, skin);
    if (meta.id === 'cora') {
      // Long coral lance thrust
      pc.rect(bx + 8, ty + 2, 22, 2, wep);
      pc.rect(bx + 26, ty + 1, 6, 4, acc);
    } else if (meta.id === 'bram') {
      // Heavy forge hammer
      pc.rect(bx + 12, ty - 2, 12, 3, sec);
      pc.rect(bx + 20, ty - 6, 8, 10, acc);
      pc.rect(bx + 22, ty - 4, 4, 6, wep);
    } else {
      // Wide glowing slash arc
      pc.rect(bx + 14, ty - 4, 8, 11, wep);
      pc.rect(bx + 18, ty - 2, 6, 7, WHITE);
    }
  } else if (pose === 'special' || pose === 'super') {
    const glow = pose === 'super' ? WHITE : wep;
    pc.rect(bx + 3, ty + 1, 12, 4, acc);
    pc.disc(bx + 18, ty + 3, pose === 'super' ? 6 : 4, wep);
    pc.disc(bx + 18, ty + 3, pose === 'super' ? 3 : 2, glow);
    if (pose === 'super') {
      // Energetic super aura around body
      for (let i = 0; i < 6; i++) {
        pc.set(bx - 8 + i * 4, ty - 6 - (i % 2) * 3, acc);
        pc.set(bx - 6 + i * 4, by - 4, glow);
      }
    }
  } else {
    // Fighting guard stance arms
    pc.rect(bx - 6, ty + 2, 3, 6, priD);
    pc.rect(bx + 4, ty + 2, 4, 5, skin);
    pc.rect(bx + 6, ty + 1, 3, 4, acc);
  }

  pc.outline(OUTLINE);
  return pc;
}

function drawPortrait(meta: FighterMeta): PixelCanvas {
  const pc = new PixelCanvas(28, 28);
  const p = meta.palette;
  const bg0 = hex(p.primaryDark);
  const bg1 = hex(p.primary);
  for (let y = 0; y < 28; y++) {
    pc.rect(0, y, 28, 1, mix(bg0, bg1, y / 28));
  }
  const skin = hex(p.skin);
  const skinD = hex(p.skinShade);
  const hair = hex(p.hair);
  const acc = hex(p.accent);
  const sec = hex(p.secondary);
  // Shoulders
  pc.rect(4, 20, 20, 8, hex(p.primaryDark));
  pc.rect(7, 21, 14, 7, sec);
  // Head
  pc.rect(8, 7, 12, 13, skin);
  pc.rect(8, 17, 12, 3, skinD);
  // Hair/helm
  pc.rect(6, 4, 16, 5, hair);
  pc.rect(6, 7, 16, 2, acc);
  // Eyes
  const eye = meta.id === 'umbra' ? acc : meta.id === 'vesper' ? hex('#22d3ee') : OUTLINE;
  pc.rect(10, 12, 3, 2, eye);
  pc.rect(16, 12, 3, 2, eye);
  pc.set(10, 12, WHITE);
  pc.set(16, 12, WHITE);
  // Border
  pc.rect(0, 0, 28, 1, acc);
  pc.rect(0, 27, 28, 1, acc);
  pc.rect(0, 0, 1, 28, acc);
  pc.rect(27, 0, 1, 28, acc);
  return pc;
}

export function buildClashAtlas(): AtlasData {
  const ab = new AtlasBuilder();
  const poses: PoseName[] = [
    'idle0',
    'idle1',
    'walk0',
    'walk1',
    'crouch',
    'jump',
    'block',
    'light',
    'heavy',
    'special',
    'super',
    'hit',
    'ko',
    'win',
  ];
  for (const f of FIGHTERS) {
    for (const pose of poses) {
      ab.addMirrored(`f_${f.id}_${pose}`, drawFighterPose(f, pose));
    }
    ab.add(`portrait_${f.id}`, drawPortrait(f));
  }
  return ab.build(512);
}

/** Procedural pixel-art mid-ground silhouette layer for each of the 6 stages. */
export function buildStageBackdrops(): Array<{ name: string; pc: PixelCanvas }> {
  const W = 256;
  const H = 96;
  const out: Array<{ name: string; pc: PixelCanvas }> = [];

  // 0. Sky Pagoda: distant cloud peaks + tiered crimson pagoda silhouettes
  {
    const pc = new PixelCanvas(W, H);
    for (let x = 0; x < W; x++) {
      const mh = 34 + Math.round(Math.sin(x * 0.04) * 14 + Math.cos(x * 0.09) * 8);
      pc.rect(x, H - mh, 1, mh, hex('#1e3a8a'));
      pc.rect(x, H - mh, 1, 2, hex('#60a5fa'));
    }
    for (const px of [44, 176]) {
      for (let tier = 0; tier < 4; tier++) {
        const tw = 34 - tier * 6;
        const ty = H - 22 - tier * 13;
        pc.rect(px - Math.floor(tw / 2), ty, tw, 9, hex('#7f1d1d'));
        pc.rect(px - Math.floor(tw / 2) - 4, ty - 2, tw + 8, 3, hex('#b91c1c'));
        pc.rect(px - 2, ty + 2, 4, 5, hex('#fde047'));
      }
    }
    out.push({ name: 'bg_sky_pagoda', pc });
  }

  // 1. Molten Anvil: volcanic crags, hanging chains & glowing lava falls
  {
    const pc = new PixelCanvas(W, H);
    for (let x = 0; x < W; x++) {
      const vh = 40 + Math.round(Math.abs(Math.sin(x * 0.035)) * 28);
      pc.rect(x, H - vh, 1, vh, hex('#291512'));
    }
    for (const lx of [58, 148, 218]) {
      pc.rect(lx, 24, 8, H - 24, hex('#ea580c'));
      pc.rect(lx + 2, 24, 4, H - 24, hex('#fde047'));
    }
    for (const cx of [24, 108, 192]) {
      for (let y = 0; y < 44; y += 4) pc.rect(cx, y, 2, 3, hex('#78716c'));
    }
    out.push({ name: 'bg_molten_anvil', pc });
  }

  // 2. Cyber Rooftop: neon skyscraper skyline with lit cyan/magenta windows
  {
    const pc = new PixelCanvas(W, H);
    const buildings = [
      [4, 28, 66], [36, 22, 52], [62, 34, 78], [100, 26, 60],
      [130, 32, 82], [168, 24, 56], [196, 36, 74], [234, 20, 48],
    ];
    for (const [bx, bw, bh] of buildings) {
      pc.rect(bx, H - bh, bw, bh, hex('#0f172a'));
      pc.rect(bx, H - bh, bw, 2, hex('#22d3ee'));
      for (let wy = H - bh + 6; wy < H - 8; wy += 7) {
        for (let wx = bx + 4; wx < bx + bw - 4; wx += 6) {
          if ((wx + wy) % 3 !== 0) {
            pc.rect(wx, wy, 3, 3, (wx * 7 + wy) % 2 === 0 ? hex('#e879f9') : hex('#38bdf8'));
          }
        }
      }
    }
    out.push({ name: 'bg_cyber_rooftop', pc });
  }

  // 3. Coral Harbor: reef arches, distant lighthouse & sail masts
  {
    const pc = new PixelCanvas(W, H);
    pc.rect(0, H - 22, W, 22, hex('#0369a1'));
    for (let x = 0; x < W; x += 12) pc.rect(x, H - 20 + (x % 24 === 0 ? 0 : 2), 8, 2, hex('#7dd3fc'));
    // Lighthouse
    pc.rect(198, H - 72, 16, 52, hex('#f8fafc'));
    pc.rect(198, H - 62, 16, 8, hex('#ef4444'));
    pc.rect(198, H - 44, 16, 8, hex('#ef4444'));
    pc.rect(200, H - 80, 12, 8, hex('#fde047'));
    // Coral arches
    pc.disc(66, H - 22, 26, hex('#fb7185'));
    pc.disc(66, H - 18, 16, hex('#0369a1'));
    out.push({ name: 'bg_coral_harbor', pc });
  }

  // 4. Amber Observatory: golden star domes & spinning brass astrolabe rings
  {
    const pc = new PixelCanvas(W, H);
    for (const dx of [64, 192]) {
      pc.disc(dx, H - 20, 32, hex('#78350f'));
      pc.rect(dx - 32, H - 20, 64, 20, hex('#451a03'));
      pc.rect(dx - 2, H - 56, 4, 24, hex('#facc15'));
    }
    // Starry sky sparkles
    for (let i = 0; i < 24; i++) {
      pc.set((i * 47 + 11) % W, (i * 23 + 7) % 52, hex('#fef08a'));
    }
    out.push({ name: 'bg_amber_observatory', pc });
  }

  // 5. Clockwork Sanctum: colossal brass & violet cathedral gears
  {
    const pc = new PixelCanvas(W, H);
    for (const [gx, gy, gr] of [[52, 54, 30], [128, 38, 36], [208, 56, 28]]) {
      pc.disc(gx, gy, gr, hex('#312e81'));
      pc.disc(gx, gy, gr - 6, hex('#1e1b4b'));
      pc.disc(gx, gy, 8, hex('#f43f5e'));
      for (let k = 0; k < 8; k++) {
        const ang = (k * Math.PI) / 4;
        const tx = Math.round(gx + Math.cos(ang) * (gr + 2));
        const ty = Math.round(gy + Math.sin(ang) * (gr + 2));
        pc.rect(tx - 3, ty - 3, 6, 6, hex('#6366f1'));
      }
    }
    out.push({ name: 'bg_clockwork_sanctum', pc });
  }

  return out;
}
