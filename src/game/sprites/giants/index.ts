// ============================================================================
// The giants, a file for each one, and how they are painted: a piece at a time,
// in the versus screen, so whoever calls it finds it ready.
// ============================================================================

import type { FighterId } from '../../types';
import { AtlasBuilder, type AtlasData } from '../atlas';
import { PixelCanvas } from '../pixels';
import { ALBA } from './alba';
import { ASCUA } from './ascua';
import { BOLDO } from './boldo';
import { BRAM } from './bram';
import { BRUMA } from './bruma';
import { CORA } from './cora';
import { KAIRO } from './kairo';
import type { GiantArt, Piece } from './kit';
import { MIRELA } from './mirela';
import { NADIR } from './nadir';
import { NIVA } from './niva';
import { ORIEL } from './oriel';
import { REVES } from './reves';
import { RUMBO } from './rumbo';
import { SOLIS } from './solis';
import { TAMBO } from './tambo';
import { UMBRA } from './umbra';
import { VESPER } from './vesper';
import { ZAREK } from './zarek';

export const GIANT_ART: Record<FighterId, GiantArt> = {
  kairo: KAIRO,
  bram: BRAM,
  vesper: VESPER,
  cora: CORA,
  solis: SOLIS,
  umbra: UMBRA,
  rumbo: RUMBO,
  niva: NIVA,
  tambo: TAMBO,
  oriel: ORIEL,
  nadir: NADIR,
  zarek: ZAREK,
  mirela: MIRELA,
  boldo: BOLDO,
  alba: ALBA,
  reves: REVES,
  bruma: BRUMA,
  ascua: ASCUA,
};

/** Its pieces by name, as they are in its sheet: `body0`, `head1`... */
export function piecesOf(art: GiantArt): Array<[string, Piece]> {
  const list: Array<[string, Piece | undefined]> = [
    ['body', art.body],
    ['head', art.head],
    ['back', art.back],
    ['upper', art.arms?.upper],
    ['fore', art.arms?.fore],
    ['hand', art.arms?.hand],
    ['link', art.whip?.link],
    ['tip', art.whip?.tip],
    ['shot', art.shot],
  ];
  return list.filter((p): p is [string, Piece] => p[1] !== undefined);
}

export class GiantJob {
  private ab = new AtlasBuilder();
  private todo: Array<[string, Piece, number]> = [];
  private total: number;

  constructor(readonly id: FighterId) {
    for (const [name, piece] of piecesOf(GIANT_ART[id])) for (let n = 0; n < piece.frames; n++) this.todo.push([name, piece, n]);
    this.total = this.todo.length;
  }

  get progress(): number {
    return 1 - this.todo.length / this.total;
  }

  step(ms: number): AtlasData | null {
    const end = Date.now() + ms;
    do {
      const next = this.todo.pop();
      if (!next) break;
      const [name, piece, n] = next;
      const pc = new PixelCanvas(piece.w, piece.h);
      piece.paint(pc, n);
      this.ab.add(`${name}${n}`, pc, piece.pivot[0], piece.pivot[1]);
    } while (Date.now() < end);
    return this.todo.length ? null : this.ab.build(256);
  }
}
