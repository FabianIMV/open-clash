// ============================================================================
// Fighter heads, 16 x 16, facing right. The neck is the bottom center.
//   s S skin   h H i hair (base, dark, light)   a A accent   p P primary
//   m M n metal   k line   w white   g glow   r mouth
// ============================================================================

import type { FighterId } from '../types';

export interface HeadArt {
  calm: string[];
  /** Rows that change with the face, by row number. */
  shout: Record<number, string>;
  hurt: Record<number, string>;
}

export const HEADS: Record<FighterId, HeadArt> = {
  // Topknot and a headband that never sits still
  kairo: {
    calm: [
      '....hhh.........',
      '...hihhh........',
      '...HhhhH........',
      '....HhhhhhhH....',
      '..HhhiihhhhhhH..',
      '..hhiihhhhhhhhh.',
      '..hhhhhhhHhhHhh.',
      '..aaaaaaaaaaaaa.',
      '..AAaaaaaaaaaaA.',
      '..HhsSkkksskkk..',
      '..hssSwwkssswk..',
      '..HSsssskssssss.',
      '...SsssssssSss..',
      '...SSssssrrrs...',
      '....SSssssss....',
      '.....SSSss......',
    ],
    shout: { 12: '...Sssssrrrrs...', 13: '...SSsssrwwrs...', 14: '....SSssrrrs....' },
    hurt: { 9: '..HhsSssksssks..', 10: '..hssSkkssskks..', 11: '..HSsssskssssks.', 13: '...SSsssrrrrs...' },
  },
  // Iron helm with an ember crest, and a big beard
  bram: {
    calm: [
      '.....aaaaa......',
      '...aaagaaaa.....',
      '..AaaMMMMMaa....',
      '..AMmmmmmmmmM...',
      '..MmnnmmmmmmmM..',
      '..MmnmmmmmmmmM..',
      '..MmmmmmmmmmmmM.',
      '..MMMMMMMMMMMMM.',
      '..MmkkkkkmkkkkM.',
      '..MmSwwksmswksM.',
      '..MmSsssSssssS..',
      '..MhhhsssSShhh..',
      '..HhhhhhhhhhhH..',
      '..HhihhrrrhhhH..',
      '...HhhihhhhhH...',
      '....HHhhhhH.....',
    ],
    shout: { 12: '..HhhhhrrrhhhH..', 13: '..HhihrwwwrhhH..' },
    hurt: { 9: '..MmSkkssmkkssM.', 13: '..HhihrrrrrhhH..' },
  },
  // Neon hair to one side and a visor
  vesper: {
    calm: [
      '................',
      '....ihhhhh......',
      '..ihhhhhhhhhh...',
      '.ihhiihhhhhhhhh.',
      '.hhiihhhhhhhhhhH',
      'hhhhhhhhhhhhhhHH',
      'hhhhhhhhhHhhhHH.',
      'hhhhHhhhHsshHH..',
      'hhhHkkkkkkkkkkk.',
      'HhhHkgggggwggggk',
      'HhhSkgggggggggk.',
      '.HhSskkkkkkkkk..',
      '.HhSsssssssSss..',
      '..HHSsssssrrs...',
      '...H.SSsssss....',
      '......SSss......',
    ],
    shout: { 12: '.HhSsssssrrrs...', 13: '..HHSssssrwrs...' },
    hurt: { 9: 'HhhHkgkgkgkgkggk', 10: 'HhhSkggkgggkggk.', 13: '..HHSsssrrrrs...' },
  },
  // Coral crown and a long braid
  cora: {
    calm: [
      '......a...a.....',
      '...a..aa.aa.....',
      '...aa.aaaaa.a...',
      '....aaaagaaaa...',
      '...hhhhhhhhhhh..',
      '..hhiihhhhhhhhh.',
      '..hiihhhhhhhhhh.',
      '.hhhhhhhHhhhhhH.',
      '.hhhhHhhssshsh..',
      '.hhhhSkkksskkk..',
      '.HhhsSwwkssswk..',
      '.HhhSsssksssss..',
      '..HhSssssssSss..',
      '..HHSSssssaas...',
      '....SSssssss....',
      '......SSss......',
    ],
    shout: { 12: '..HhSsssrrrss...', 13: '..HHSSssrwrs....' },
    hurt: { 9: '.hhhhSssksssks..', 10: '.HhhsSkkssskks..', 13: '..HHSSssrrrs....' },
  },
  // Hood, white beard and a sun on his brow
  solis: {
    calm: [
      '.....PPPPP......',
      '...PPpppppP.....',
      '..PpppaapppP....',
      '.PppaaaaaappP...',
      '.PppPPPPPPPpppP.',
      'PpppPsssgggsPpP.',
      'PppPSssgwwwgsPP.',
      'PppPSsssgggssPP.',
      'PppPhhhhsshhhP..',
      'PppPSwwkssswkP..',
      'PppPSssssSsssP..',
      '.PpPhhssssShhP..',
      '.PpPhhhhhhhhh...',
      '..PPHhhrrrhhh...',
      '...PHihhhhhhH...',
      '.....HHhhhhH....',
    ],
    shout: { 12: '.PpPhhhrrrhhh...', 13: '..PPHhrwwrhhh...' },
    hurt: { 9: 'PppPSkkssskksP..', 13: '..PPHhrrrrhhh...' },
  },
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
  // Rumbo, from Open Realms: aviator cap, goggles and that same calm look
  rumbo: {
    calm: [
      '................',
      '.....pppppp.....',
      '...pppppppppp...',
      '..ppnnpppppppp..',
      '.Ppnnppppppppp..',
      '.PpnppppppppppP.',
      '.PPppppppppppPP.',
      '.PPaggggaagggga.',
      '.PPawwgkaawwgka.',
      '.PPawggkaawggka.',
      '.PPSaaaassaaaa..',
      '.PPSssssssssss..',
      '..PSsssssssSss..',
      '..PSSsssssrrs...',
      '...PSSssssss....',
      '.....SSSss......',
    ],
    shout: { 12: '..PSsssssrrrs...', 13: '..PSSssssrwrs...' },
    hurt: { 8: '.PPagkgkaagkgka.', 9: '.PPaggkgaaggkga.', 13: '..PSSsssrrrrs...' },
  },
};
