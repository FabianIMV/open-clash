// Stand-in while the art of a fusion is not there yet.
import { TAU, wrap, type FusionArt, type FxArt, type InverseArt } from '../art';
import { hex } from '../pixels';

export function stub(inverse: InverseArt, tones: FusionArt['tones']): FusionArt {
  const T = tones.map((c) => hex(c));
  const disc = (w: number, h: number, frames: number, standing = false, hole = 0): FxArt => ({
    frames, w, h, standing,
    at: (n, x, y) => {
      const d = Math.hypot(x / (w / 2 - 2), y / (h / 2 - 2));
      if (d > 1 || d < hole) return null;
      return T[Math.floor(wrap(d * 3 + (Math.atan2(y, x) / TAU) * 3 + n / frames, 1) * 5)];
    },
  });
  const [a, b] = inverse.colors;
  return {
    colors: [{ ...a, primary: tones[2], hair: tones[3], accent: tones[1] }, { ...b, primary: tones[3], hair: tones[2], accent: tones[1] }],
    aura: [[tones[2], tones[1]], [tones[3], tones[1]]],
    line: [tones[4], tones[4]],
    tones,
    kit: (_c, lead) => lead,
    poses: {},
    fx: { edge: disc(60, 60, 5), echo: disc(50, 60, 4, true), second: disc(50, 60, 4, true), best: disc(70, 70, 4, true), avatar: disc(110, 100, 4), crest: disc(94, 94, 4, false, 0.5) },
  };
}
