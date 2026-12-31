// ============================================================================
// The five titans: their names, their lands and what opens each one.
// ============================================================================

import type { BgmTrackId, SaveProgress } from '../types';
import type { TitanId } from './types';

export interface RealmMeta {
  id: TitanId;
  index: number;
  name: string;
  /** Who it is. */
  title: string;
  land: string;
  /** Said on the map. */
  story: string;
  /** Said when it falls. */
  end: string;
  accent: string;
  music: BgmTrackId;
}

export const REALMS: RealmMeta[] = [
  {
    index: 0,
    id: 'musgar',
    name: 'MUSGAR',
    title: 'The Hill That Woke Up',
    land: 'VALLEY OF FOOTPRINTS',
    story: 'It slept for so long that a forest grew on its back. Somebody ran over its hand.',
    end: 'Musgar lies down again, slowly, so that the birds do not notice.',
    accent: '#9bd24a',
    music: 'titan_chase',
  },
  {
    index: 1,
    id: 'abisma',
    name: 'ABISMA',
    title: 'The Tide That Walks',
    land: 'DROWNED CAUSEWAY',
    story: 'The sea went out one night to look for whoever had taken its light.',
    end: 'Abisma goes back to the deep, and leaves its lamp on for the ships.',
    accent: '#3fd6d0',
    music: 'titan_chase',
  },
  {
    index: 2,
    id: 'osario',
    name: 'OSARIO',
    title: 'What the Desert Kept',
    land: 'GLASS DUNES',
    story: 'The desert keeps everything. This time it put it together.',
    end: 'Osario falls apart bone by bone, and the caravans find their way again.',
    accent: '#ffce5a',
    music: 'titan_chase',
  },
  {
    index: 3,
    id: 'fragua',
    name: 'FRAGUA',
    title: 'The Mountain That Swallowed a Factory',
    land: 'BURNING STAIRS',
    story: 'It ate the foundry, the chimneys and the night shift. It is still hungry.',
    end: 'Fragua cools down with a sigh, and the whole range smells of rain.',
    accent: '#ff7a2e',
    music: 'titan_chase',
  },
  {
    index: 4,
    id: 'ocaso',
    name: 'OCASO',
    title: 'The Last Evening',
    land: 'ROOF OF THE SKY',
    story: 'Behind it there is no tomorrow. In front of it, there is only you.',
    end: 'Ocaso bows its head, and for the first time the sun comes up behind it.',
    accent: '#ff8fc0',
    music: 'titan_chase',
  },
];

export const realmOf = (id: TitanId): RealmMeta => REALMS.find((r) => r.id === id) ?? REALMS[0];

/** Stars won against each titan, from 0 to 3. */
export const starsOf = (id: TitanId, p: SaveProgress): number => Math.min(3, p.titans?.[id] ?? 0);

/** Each titan waits behind the one before. */
export const isOpen = (index: number, p: SaveProgress): boolean => index === 0 || starsOf(REALMS[index - 1].id, p) > 0;
export const fallen = (p: SaveProgress): number => REALMS.filter((r) => starsOf(r.id, p) > 0).length;
