// ============================================================================
// The fusions: one file for each fighter, with its two. The first one is that
// of the inverse form in command; the second one, that of the awakening. See
// `FusionArt` in `../art.ts` and the `README.md` of this folder.
// ============================================================================

import type { FighterId } from '../../types';
import type { FusionArt } from '../art';
import { alba } from './alba';
import { ascua } from './ascua';
import { boldo } from './boldo';
import { bram } from './bram';
import { bruma } from './bruma';
import { cora } from './cora';
import { kairo } from './kairo';
import { mirela } from './mirela';
import { nadir } from './nadir';
import { niva } from './niva';
import { oriel } from './oriel';
import { reves } from './reves';
import { rumbo } from './rumbo';
import { solis } from './solis';
import { tambo } from './tambo';
import { umbra } from './umbra';
import { vesper } from './vesper';
import { zarek } from './zarek';

export const FUSION_ART: Record<FighterId, [inverseFirst: FusionArt, awakeFirst: FusionArt]> = { kairo, bram, vesper, cora, solis, umbra, rumbo, niva, tambo, oriel, nadir, zarek, mirela, boldo, alba, reves, bruma, ascua };
