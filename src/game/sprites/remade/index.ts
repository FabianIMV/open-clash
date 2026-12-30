// ============================================================================
// Fighters whose body was painted again: the costume and the head of their file
// are used, and `costumes.ts` and `heads.ts` have none for them.
// ============================================================================

import type { FighterId } from '../../types';
import type { BodyArt, Book } from '../art';
import { tambo } from './tambo';
import { bram } from './bram';
import { cora } from './cora';
import { kairo } from './kairo';
import { niva } from './niva';
import { rumbo } from './rumbo';
import { solis } from './solis';
import { vesper } from './vesper';

export interface RemadeArt extends BodyArt {
  /** Poses that change. The others are still in `poses.ts`. */
  poses?: Book;
}

const all = { kairo, bram, vesper, cora, solis, rumbo, niva, tambo } satisfies Partial<Record<FighterId, RemadeArt>>;

export type RemadeId = keyof typeof all;
export const REMADE: Partial<Record<FighterId, RemadeArt>> = all;
