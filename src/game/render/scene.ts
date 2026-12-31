// ============================================================================
// What the renderer remembers between frames: camera, trails, flashes and the
// bars that drain. Runs once per simulation step; drawing only reads it.
// ============================================================================

import { lookAlike, summoners } from '../mix';
import { isGone, type Look } from '../sprites/fightersArt';
import { GiantScene, isOut } from './giants';
import { formOf, isFusion, type FighterView, type MatchView } from '../types';

export const WORLD_W = 1080;

export interface Ghost {
  who: number;
  frameOf: FighterView;
  clock: number;
  age: number;
}

export class MatchScene {
  camX = WORLD_W / 2;
  zoom = 1;
  zoomX = WORLD_W / 2;
  /** Life bars that lag behind the real ones. */
  trail: [number, number] = [0, 0];
  /** White frames after a K.O. */
  flash = 0;
  /** How long the current banner has been up. */
  bannerAge = 0;
  banner = '';
  /** Frames since the super started. */
  superAge = 0;
  ghosts: Ghost[] = [];
  /** Last combo of each side, kept a moment after it ends. */
  combo = [
    { hits: 0, dmg: 0, age: 999 },
    { hits: 0, dmg: 0, age: 999 },
  ];
  looks: [Look, Look];
  giants = new GiantScene();
  /** The rival came in its inverse form, and never leaves it: it has no fusions. */
  readonly wild: boolean;
  /** Both are the same fighter, or two forged with the same head and body: `twins.ts` tells them apart. */
  readonly twins: boolean;
  private lastFusion: [number, number] = [0, 0];
  private hold: [number, number] = [0, 0];
  private hand: [boolean, boolean] = [false, false];
  private lastFrame: [number, number] = [0, 0];
  private started = false;

  constructor(first: MatchView) {
    const same = lookAlike(first.fighters[0].kind, first.fighters[1].kind);
    this.looks = [0, same ? 1 : 0];
    this.twins = same;
    this.wild = first.fighters[1].power > 0;
    this.trail = [first.fighters[0].hp, first.fighters[1].hp];
    this.update(first);
  }

  update(m: MatchView): void {
    const [a, b] = m.fighters;
    const mid = (a.x + b.x) / 2;
    if (!this.started) {
      this.started = true;
      this.camX = mid;
      this.zoomX = mid;
    }
    this.camX += (mid - this.camX) * 0.16;

    const owner = m.fighters[m.superOwner] ?? a;
    // The closer they fight, the closer the camera; a giant needs all of it
    const near = m.duel || m.giants.some(isOut) ? 1 : 1 + 0.17 * Math.max(0, Math.min(1, (430 - Math.abs(a.x - b.x)) / 230));
    this.giants.update(summoners(m));
    const wanted = m.superFreeze > 0 ? (m.giants.some(isOut) ? 1.08 : 1.24) : m.slowmo > 0 ? 1.34 : near;
    this.zoom += (wanted - this.zoom) * (wanted > near ? 0.2 : 0.045);
    this.zoomX += ((m.superFreeze > 0 ? owner.x : mid) - this.zoomX) * 0.2;

    this.superAge = m.superFreeze > 0 ? this.superAge + 1 : 0;
    if (m.banner !== this.banner) {
      this.banner = m.banner;
      this.bannerAge = 0;
    } else this.bannerAge++;
    if (this.flash > 0) this.flash--;
    if (m.events.includes('ko')) this.flash = 9;

    m.fighters.forEach((f, i) => {
      // The bar waits for the combo to end, then drains
      if (f.hp >= this.trail[i]) {
        this.trail[i] = f.hp;
        this.hold[i] = 24;
      } else if (f.comboTimer > 0 && f.comboHits > 0 && this.hold[i] > 0) this.hold[i]--;
      else this.trail[i] = Math.max(f.hp, this.trail[i] - 9);

      // Chained light attacks change hands
      if (f.action === 'light') {
        if (f.actionFrame < this.lastFrame[i]) this.hand[i] = !this.hand[i];
        this.lastFrame[i] = f.actionFrame;
      } else {
        this.hand[i] = false;
        this.lastFrame[i] = 0;
      }
      f.lightHand = this.hand[i];
      if (isFusion(formOf(f))) this.lastFusion[i] = formOf(f);
      f.lastFusion = this.lastFusion[i];

      const k = this.combo[i];
      if (f.comboHits >= 2 && f.comboTimer > 0) {
        if (f.comboHits !== k.hits) k.age = 0;
        else k.age++;
        k.hits = f.comboHits;
        k.dmg = f.comboDmg;
      } else k.age = Math.max(k.age + 1, 30);

      const fast =
        ((f.action === 'super' || f.action === 'ultra' || f.action === 'feral_super' || f.action === 'fused') && m.superFreeze === 0) || f.action === 'dash' || (f.action === 'air_power' && f.actionFrame >= 8 && f.y < 290) || ((f.action === 'skill' || f.action === 'feral' || f.action === 'feral_skill') && Math.abs(f.vx) > 3) || (f.action === 'special' && Math.abs(f.vx) > 5);
      if (fast && !isGone(f) && m.hitstop === 0 && m.frame % 3 === 0) this.ghosts.push({ who: i, frameOf: f, clock: m.frame, age: 0 });
    });
    for (const g of this.ghosts) g.age++;
    this.ghosts = this.ghosts.filter((g) => g.age < 12).slice(-10);
  }
}
