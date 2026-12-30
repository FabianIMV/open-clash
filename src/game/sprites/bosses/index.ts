// ============================================================================
// The bosses that bring everything in a file of their own. See `BossArt` in `../art.ts`.
// ============================================================================

import type { BossArt } from '../art';
import { ascua } from './ascua';
import { bruma } from './bruma';
import { reves } from './reves';

export const BOSS_ART: Record<'reves' | 'bruma' | 'ascua', BossArt> = { reves, bruma, ascua };
