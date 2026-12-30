// ============================================================================
// What a fighter with a file of its own has to bring: the bosses of `bosses/`,
// the inverse forms of `inverse/`, and the bodies that were painted again, in
// `remade/`. Only shapes and small helpers: the files that gather them are the
// `index.ts` of each folder.
// ============================================================================

import type { HeadArt } from './heads';
import type { Colors, Kit } from './kit';
import { hash2, type RGBA } from './pixels';
import type { Pose, Pt } from './rig';

export interface FxArt {
  frames: number;
  w: number;
  h: number;
  /** Anchored by its base instead of its middle. */
  standing?: boolean;
  /** Color of a pixel, measured from the middle. Things that travel look right. */
  at: (n: number, x: number, y: number) => RGBA | null;
}

/** Five colors, from the brightest to the darkest. */
export type Tones = [string, string, string, string, string];

/** Poses by name. What is not in it comes from the base. */
export type Book = Record<string, Pose>;

/** `[last engine frame, sprite]`. */
export type Beat = [until: number, frame: string];

export interface AwakeLook {
  colors: Partial<Omit<Colors, 'glow' | 'skin'>>;
  /** Outer flame and inner flame. */
  aura: [string, string];
  /** Color of the outline, instead of black. */
  line?: string;
}

/** A body: the costume and the head over it. */
export interface BodyArt {
  kit: (c: Colors) => Kit;
  head: HeadArt;
  /** From the neck to where the head goes, in pixels: x forward, y down. */
  headAt?: Pt;
  /** Letters of the head with a color of their own, besides those of `heads.ts`. */
  palette?: (c: Colors) => Record<string, RGBA>;
  /** How far to the right and down the face is, in portraits (four pixels for each one of the body). */
  face?: Pt;
}

/** The other side of a fighter: one body for its three phases. */
export interface InverseArt extends BodyArt {
  colors: [Colors, Colors];
  aura: [[string, string], [string, string]];
  line: [string, string];
  tones: Tones;
  poses: Book;
  fx: {
    /** The mark that its claws, horns or teeth leave. Plays once, from frame 0 to the last. About 60 x 60. */
    slash: FxArt;
    /** The small beast, or the thing, that it sends flying to the right. Goes around. About 34 x 28. */
    shot: FxArt;
    /** What comes out of its mouth or its body: a puff of its breath. Plays once. About 48 x 48. */
    burst: FxArt;
    /** What rises from the floor under the rival: jaws, spikes, roots... Standing, plays once: comes out, stays, sinks. About 50 x 70. */
    fang: FxArt;
    /** What floats behind the back from phase 2 on. Four frames that go around. About 92 x 92. */
    crest: FxArt;
  };
}

/**
 * A fusion: the body of the form that commands, with what the other one leaves
 * on it. `lead` is that body, already in the colors of the fusion: take it as
 * it is, paint behind and over it, or bring another one.
 */
export interface FusionArt {
  colors: [Colors, Colors];
  aura: [[string, string], [string, string]];
  line: [string, string];
  tones: Tones;
  kit: (c: Colors, lead: Kit) => Kit;
  /** Without them, those of the form that commands. */
  head?: HeadArt;
  headAt?: Pt;
  palette?: (c: Colors) => Record<string, RGBA>;
  face?: Pt;
  /** On top of the poses of the form that commands. */
  poses: Book;
  fx: Record<FusionPiece, FxArt>;
}

/**
 * `edge`: the mark of its blows. `echo` and `second`: what its X and its down + X
 * leave behind. `best`: what its Super throws. `avatar`: what it has become, huge.
 * `crest`: what floats behind its back. The shape that each one needs depends on
 * the styles of the fusion: see `sprites/fusion/README.md`.
 */
export type FusionPiece = 'edge' | 'echo' | 'second' | 'best' | 'avatar' | 'crest';

/** A fighter that brings everything in one file. */
export interface BossArt extends BodyArt {
  colors: [Colors, Colors];
  poses: Book;
  /** Colors of the phases 1, 2 and 3, for each look. */
  phases: [[AwakeLook, AwakeLook], [AwakeLook, AwakeLook], [AwakeLook, AwakeLook]];
  tones: Tones;
  /** Four frames, measured from the chest. */
  crest: FxArt;
  ultra: FxArt;
  /** Effects of the awakened form, by the name that its file in `render/bosses/` uses. */
  fx: Record<string, FxArt>;
  /** What it throws before awakening, by the names of `SHOTS` in `types.ts`. */
  shots: Record<string, FxArt>;
  special: Beat[];
  skill: Beat[];
  super?: Beat[];
}

export const TAU = Math.PI * 2;
export const wrap = (v: number, n: number): number => ((v % n) + n) % n;
export const clamp = (v: number, a: number, b: number): number => Math.max(a, Math.min(b, v));

/** Distance to a segment. */
export function seg(x: number, y: number, x0: number, y0: number, x1: number, y1: number): number {
  const [dx, dy] = [x1 - x0, y1 - y0];
  const t = clamp(((x - x0) * dx + (y - y0) * dy) / (dx * dx + dy * dy || 1), 0, 1);
  return Math.hypot(x - x0 - dx * t, y - y0 - dy * t);
}

/** Color by steps: `t` 0 is the core, 1 the edge. */
export function steps(t: number, colors: RGBA[]): RGBA | null {
  if (t < 0 || t >= 1) return null;
  return colors[Math.floor(t * colors.length)];
}

/** Zigzag of a lightning bolt, or of a crack, at a height. */
export const zig = (y: number, n: number, width: number): number => {
  const k = Math.floor(y / 9);
  const t = y / 9 - k;
  const p = (i: number) => (hash2(i, n, 11) - 0.5) * width;
  return p(k) + (p(k + 1) - p(k)) * t;
};
