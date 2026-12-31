// ============================================================================
// The five realms, by their name.
// ============================================================================

import type { TitanId } from '../types';
import { ABISMA } from './abisma';
import { FRAGUA } from './fragua';
import type { RealmArt } from './kit';
import { MUSGAR } from './musgar';
import { OCASO } from './ocaso';
import { OSARIO } from './osario';

export const REALM_ART: Record<TitanId, RealmArt> = { musgar: MUSGAR, abisma: ABISMA, osario: OSARIO, fragua: FRAGUA, ocaso: OCASO };
