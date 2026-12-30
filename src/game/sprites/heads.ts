// ============================================================================
// Fighter heads, 16 x 16 (Zarek, 22), facing right. The neck is the bottom center.
//   s S skin   h H i hair (base, dark, light)   a A accent   p P primary
//   m M n metal   k line   w white   g glow   r mouth
// ============================================================================

import type { FighterId } from '../types';
import type { BOSS_ART } from './bosses';
import type { RemadeId } from './remade';

export interface HeadArt {
  calm: string[];
  /** Rows that change with the face, by row number. */
  shout: Record<number, string>;
  hurt: Record<number, string>;
}

/** The head of Zarek at phase 2: a lion, wider than the others. */
export const LION: HeadArt = {
  calm: [
    '....h...h...h.........',
    '.h..hh.hhh.hhh..h.....',
    '.hhhhhhhihhhihhhh.....',
    '..hhihhhhhhhhhhhhh....',
    'hhhihhhhhhSshhhhhhh...',
    '.hihhhhhhsSSshhhhh....',
    'hhhhhhhhhhsssshhhhh...',
    '.hhhhhhHhhhsssssssh...',
    'hhhhhhHhhhssssssssss..',
    '.hihhhHhhsskkkkssskkk.',
    'hhhhhhHhhssskggksskgk.',
    '.hhhhhHhhsssskksssksk.',
    'hhhhhhHhhhsssssssmmkkk',
    '.hhhhHhhhhSssssmmmmkkk',
    'hHhhhHhhhhSsssmmmmmmk.',
    '.HhhhHhhhhSSsskkkkkkk.',
    'hHhhHhhhhhSSmwmmwmwm..',
    '.HhhhHhhhhhSSmmmmmm...',
    'hhHhhhHhhhhhhhhhhh....',
    '..hHhhhhHhhhhhhHh.....',
    '.h..hHhhhhhhHh.hH.....',
    '...h..hHHhHh..h.......',
  ],
  shout: {
    15: '.HhhhHhhhhSSskwkkkwkw.',
    16: 'hHhhHhhhhhSSkrrrrrrk..',
    17: '.HhhhHhhhhhSkrrrrrk...',
    18: 'hhHhhhHhhhhSkwrrwk....',
    19: '..hHhhhhHhhhSmmmm.....',
  },
  hurt: { 10: 'hhhhhhHhhsssskkssskks.', 15: '.HhhhHhhhhSSsskwkwkwk.' },
};

/** The ones in `remade/` and `bosses/` carry their own. */
export const HEADS: Record<Exclude<FighterId, RemadeId | keyof typeof BOSS_ART>, HeadArt> = {
  // A porcelain and brass automaton that wears a gear as a crown
  umbra: {
    calm: [
      '...n...n...n....',
      '..nm.n.m.n.mn...',
      '..mmnmmmmmnmm...',
      '..MmmmMMMmmmM...',
      '...MMMMMMMMM....',
      '..PwwwwwwwwwwP..',
      '.PwwwwwwwwwwwwP.',
      '.PwwwwwwwwwwwwP.',
      '.PiwkkkkwwkkkkP.',
      '.PiwkgggkwkggkP.',
      '.PiwwkgkwwwkgwP.',
      '.PiiwwkwwwwwwP..',
      '..PiiwwwkwwwwP..',
      '..PPiiwkkkkwP...',
      '...PPiiwwwwP....',
      '.....PPiiP......',
    ],
    shout: { 12: '..PiiwwkkkkwwP..', 13: '..PPiiwkggkwP...', 14: '...PPiwkkkkP....' },
    hurt: { 9: '.PiwkkgkwwkgkkP.', 10: '.PiwwkwwwkwkwwP.', 11: '.PiiwwwwkwwwwP..' },
  },
  // Half a mask of mirror and a crown of shards
  oriel: {
    calm: [
      '..m...m...m.....',
      '..nm.mnm.mn..m..',
      '..mnmmnmmnm.mm..',
      '...mnmnmmnmmm...',
      '..hhhhhhhhhhhh..',
      '.hhihhhhhhhhhhh.',
      'hhihhhhnnhhhhhh.',
      'hhhhhHnnmsshhHh.',
      'hhhhHnnmmssssH..',
      'hhhhHnkkkskkkH..',
      'hhhHSngkmssgkS..',
      'hhhHSnmmmsssss..',
      'HhhHSSnmmsssS...',
      '.HhH.SSmaaas....',
      '..HH..SSsss.....',
      '......SSss......',
    ],
    shout: { 12: 'HhhHSSnmaaasS...', 13: '.HhH.SSarrra....' },
    hurt: { 9: 'hhhhHnkmmsssk...', 10: 'hhhHSnmkmskks...', 13: '.HhH.SSrrrrs....' },
  },
  // A head of night: horns like a crescent moon, hair on fire, two white eyes
  nadir: {
    calm: [
      '.m...........m..',
      'mm....h..h...mm.',
      'mn..h.hi.hh..nm.',
      'mnm.hhih.ih.mnm.',
      '.mnmhhihhihmnm..',
      '..mnmmnnnnmmm...',
      '..PMmmmmmmmmMP..',
      '.PpSSsssssssspP.',
      '.PpSssssssssssP.',
      '.PSkkkkssskkkkP.',
      '.PSkwwwksskwwwk.',
      '.PpSkkksssskkkP.',
      '.PpSSsssssssssP.',
      '..PSSskaakaakP..',
      '...PSSsssssSP...',
      '.....PPSSP......',
    ],
    shout: { 12: '.PpSSkaakaaksP..', 13: '..PSSkgaggagkP..', 14: '...PSkaakaakP...' },
    hurt: { 10: '.PSskwkssskwkkP.', 13: '..PSSskkkkkksP..' },
  },
  // A wild silver mane, a short beard and golden eyes. Bigger than the others
  zarek: {
    calm: [
      '..........h...........',
      '......h...hh..........',
      '......hh..hhh...h.....',
      '.h....ihh.ihhh..hh....',
      '.hh...iihhihhhh.hhh...',
      '..hhh..ihhhhhhhhhhh...',
      '..ihhhhhihhhhhhhhhhh..',
      'hh.iihhhhihhhHhhhhhH..',
      '.hhhhihhhhhhhhHhhHhH..',
      '..ihhhhhhHhhHhsHhsHh..',
      '..hhhhhhHhhHSssssssS..',
      '.hhhihhhHhHSssssssss..',
      'hhhihhhHhhSskkksskkk..',
      '..hhhhhHhhSsswgksswgk.',
      '.hhhhhhHhsSssssksssss.',
      'hhhhhhhHhSSsssskkssss.',
      '..hhhhHhhhSsssssssss..',
      '.hhhhhHhhhSSskkkkksS..',
      'hhh.hhHHhhhSShhhhh....',
      '.h..hHH.hHhhShhhh.....',
      '....hH...HHShhhH......',
      '.....h.....SShH.......',
    ],
    shout: { 16: '..hhhhHhhhSsskkkkkss..', 17: '.hhhhhHhhhSSwrrrrwS...', 18: 'hhh.hhHHhhhSSkrrrk....' },
    hurt: { 12: 'hhhihhhHhhSskssssskss.', 13: '..hhhhhHhhSssskkssskk.', 17: '.hhhhhHhhhSSkwkwkwkS..' },
  },
  // Hair like spilled ink, held up by a brush, and a red seal on her brow
  mirela: {
    calm: [
      '.........m......',
      '...hhh..mm......',
      '..hihhhmm.......',
      '..hhhhmaaa......',
      '...hmmhhhhhhh...',
      '..hhhhhhhhhhhh..',
      '.hhiihhhhhhhhhh.',
      '.hiihhhhhhHhhhh.',
      '.hhhhhhHhhsaaHh.',
      '.hhhhHkkkssakkk.',
      '.hhhHsswkssswks.',
      '.hhhHsaksssskss.',
      '.HhhHsssssssss..',
      '..HhHSssssaas...',
      '..HhH.SSssss....',
      '...HH..SSs......',
    ],
    shout: { 13: '..HhHSsssrrrs...', 14: '..HhH.SSsrrs....' },
    hurt: { 10: '.hhhHskkksskkk..', 11: '.hhhHsssssssss..', 13: '..HhHSsssrrrs...' },
  },
  // A stump with a sapling on it, two lights for eyes and a beard of moss
  boldo: {
    calm: [
      '.h..............',
      'hhh..ii.........',
      '.hh.iih...h.hh..',
      '..Ph.h...hhhih..',
      '...PPshhhhPhh...',
      '..hhhhhhihhhhh..',
      '.hhihhhhhhhihhh.',
      '.hSsssSsssssShh.',
      '.SssSkkkksskkkS.',
      '.SssSkggkskggkS.',
      '.SsssskksssskkS.',
      '.hSsSsssSSSsssh.',
      '.hhhhhhkkkkhhhh.',
      '.hihhhhhhhhhhhh.',
      '..hhhihhhhihhH..',
      '...HhhhHhhhH....',
    ],
    shout: { 11: '.hSsSsskkkkkssh.', 12: '.hhhhhkkggkkhhh.', 13: '.hihhhhkkkkhhhh.' },
    hurt: { 9: '.SssSkkkkskkkkS.', 10: '.SssssssSssssSS.', 12: '.hhhhhkkkkkkhhh.' },
  },
  // A crown of rays, hair like the first cloud and eyes that are only light
  alba: {
    calm: [
      '..m....m....m...',
      '..nm...nm...nm..',
      '...nm.mnm..mn...',
      '...mnmmnmmmnm...',
      '...mmaaaaaamm...',
      '..hhhhhhhhhhhh..',
      '.hihhiihhhhhhhh.',
      '.hihiihhhhhhhhH.',
      '.hihhhhhHhhsshH.',
      '.hhhhHsaaassaaa.',
      '.hhhHsswggssgw..',
      '.hihHssssssssss.',
      '.hhhHsasssssas..',
      '..HhHSsssspps...',
      '..HhH.SSssss....',
      '...HH..SSs......',
    ],
    shout: { 13: '..HhHSsssrrrs...', 14: '..HhH.SSsrrs....' },
    hurt: { 10: '.hhhHssaasssaa..', 11: '.hihHsssssssss..', 13: '..HhHSsssrrrs...' },
  },
};
