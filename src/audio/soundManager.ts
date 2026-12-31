// ============================================================================
// Expo Audio manager: synthesizes music and effects once, a few milliseconds
// at a time, and keeps them as WAV files in the cache folder.
// ============================================================================

import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import { Directory, File, Paths } from 'expo-file-system';
import { ALL_BGM, ALL_SFX, type BgmTrackId, type SfxId } from '../game/types';
import { SongSynth, WavEncoder } from './chiptune';
import { getSong } from './songs';
import { synthesizeSfxWav } from './wavSynth';

const CACHE_DIR = 'open_clash_audio_v2';

/** The song that should be sounding goes faster than the rest. */
const SLICE_NOW_MS = 8;
const GAP_NOW_MS = 12;
const SLICE_LATER_MS = 4;
const GAP_LATER_MS = 40;
const SFX_SLICE_MS = 5;
const SFX_GAP_MS = 25;

/** Effects that overlap take turns between several players. */
const POOL_SIZES: Partial<Record<SfxId, number>> = {
  whoosh_light: 3,
  whoosh_heavy: 2,
  hit_light: 3,
  hit_heavy: 3,
  hit_super: 3,
  block: 2,
  projectile: 2,
  burst: 3,
  thud: 2,
  land: 2,
  dash: 2,
  menu_move: 2,
  spark: 3,
  titan_step: 2,
  smash: 2,
  titan_slam: 2,
};

const SFX_VOLUME: Partial<Record<SfxId, number>> = { land: 0.5, whoosh_light: 0.55, menu_move: 0.55, spark: 0.45, titan_step: 0.55 };

class ClashSoundManager {
  private initialized = false;
  private initPromise: Promise<void> | null = null;
  private dir: Directory | null = null;
  private sfxPools = new Map<SfxId, { players: AudioPlayer[]; cursor: number }>();
  private sfxQueue: SfxId[] = [];
  private lastSfxAt = new Map<SfxId, number>();
  private bgmFiles = new Map<BgmTrackId, File>();
  private bgmPlayers = new Map<BgmTrackId, AudioPlayer>();
  private pending: BgmTrackId[] = [];
  private synthBusy = false;
  private currentBgm: BgmTrackId | null = null;
  /** The song told to play. The player itself says it isn't while it loads. */
  private startedBgm: BgmTrackId | null = null;
  /** Goes up with every change: a start still waiting for its seek gives up. */
  private bgmTurn = 0;
  private soundEnabled = true;
  private musicEnabled = true;
  private paused = false;

  async init(): Promise<void> {
    if (this.initialized) return;
    if (this.initPromise) return this.initPromise;
    this.initPromise = (async () => {
      try {
        await setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'mixWithOthers' });
        const dir = new Directory(Paths.cache, CACHE_DIR);
        if (!dir.exists) dir.create({ idempotent: true });
        this.dir = dir;
        this.sfxQueue = [...ALL_SFX];
        setTimeout(() => this.warmSfx(), 200);
        for (const track of ALL_BGM) {
          const f = new File(dir, `bgm_${track}.wav`);
          if (f.exists) this.bgmFiles.set(track, f);
          else this.pending.push(track);
        }
        this.initialized = true;
        if (this.currentBgm) {
          if (this.bgmFiles.has(this.currentBgm)) this.startBgm(this.currentBgm);
          else this.prioritize(this.currentBgm);
        }
        this.pumpSynth();
      } catch {
        // No audio here: the game goes on in silence
      }
    })();
    return this.initPromise;
  }

  private sfxPool(id: SfxId): { players: AudioPlayer[]; cursor: number } | null {
    const have = this.sfxPools.get(id);
    if (have) return have;
    if (!this.dir) return null;
    const f = new File(this.dir, `sfx_${id}.wav`);
    if (!f.exists) {
      f.create({ overwrite: true });
      f.write(synthesizeSfxWav(id));
    }
    const players: AudioPlayer[] = [];
    for (let i = 0; i < (POOL_SIZES[id] ?? 1); i++) {
      const p = createAudioPlayer({ uri: f.uri }, { keepAudioSessionActive: true, updateInterval: 1000 });
      p.volume = SFX_VOLUME[id] ?? 0.72;
      players.push(p);
    }
    const pool = { players, cursor: 0 };
    this.sfxPools.set(id, pool);
    return pool;
  }

  private warmSfx(): void {
    const t0 = Date.now();
    while (this.sfxQueue.length > 0 && Date.now() - t0 < SFX_SLICE_MS) {
      try {
        this.sfxPool(this.sfxQueue.shift()!);
      } catch {
        // One effect less; the others go on
      }
    }
    if (this.sfxQueue.length > 0) setTimeout(() => this.warmSfx(), SFX_GAP_MS);
  }

  private prioritize(track: BgmTrackId): void {
    const i = this.pending.indexOf(track);
    if (i > 0) {
      this.pending.splice(i, 1);
      this.pending.unshift(track);
    }
  }

  private pumpSynth(): void {
    if (this.synthBusy || !this.dir || this.pending.length === 0) return;
    const track = this.pending.shift()!;
    this.synthBusy = true;
    let synth: SongSynth | null = null;
    let wav: WavEncoder | null = null;
    const later = () => {
      setTimeout(slice, this.currentBgm === track ? GAP_NOW_MS : GAP_LATER_MS);
    };
    const slice = () => {
      const now = this.currentBgm === track;
      if (!now && this.currentBgm && this.pending[0] === this.currentBgm) {
        // The song that should be sounding goes first; this one waits
        this.pending.push(track);
        this.synthBusy = false;
        this.pumpSynth();
        return;
      }
      const ms = now ? SLICE_NOW_MS : SLICE_LATER_MS;
      try {
        if (!synth) synth = new SongSynth(getSong(track));
        if (!wav) {
          if (synth.done) wav = new WavEncoder(synth.out);
          else synth.work(ms);
          return later();
        }
        if (!wav.work(ms)) return later();
        if (this.dir) {
          const f = new File(this.dir, `bgm_${track}.wav`);
          f.create({ overwrite: true });
          f.write(wav.bytes);
          this.bgmFiles.set(track, f);
          if (this.currentBgm === track) this.startBgm(track);
        }
      } catch {
        // One song less; the others go on
      }
      this.synthBusy = false;
      setTimeout(() => this.pumpSynth(), 300);
    };
    setTimeout(slice, 40);
  }

  private bgmPlayer(track: BgmTrackId): AudioPlayer | null {
    const have = this.bgmPlayers.get(track);
    if (have) return have;
    const f = this.bgmFiles.get(track);
    if (!f) return null;
    const p = createAudioPlayer({ uri: f.uri }, { keepAudioSessionActive: true, updateInterval: 1000 });
    p.loop = track !== 'victory';
    p.volume = 0.42;
    this.bgmPlayers.set(track, p);
    return p;
  }

  private startBgm(track: BgmTrackId, fromStart = true): void {
    this.stopAll();
    if (this.paused || !this.musicEnabled) return;
    try {
      const p = this.bgmPlayer(track);
      if (!p) return;
      this.startedBgm = track;
      if (!fromStart) {
        p.play();
        return;
      }
      const turn = this.bgmTurn;
      const play = () => {
        if (turn === this.bgmTurn) p.play();
      };
      void p.seekTo(0).then(play, play);
    } catch {
      this.startedBgm = null;
    }
  }

  private stopAll(): void {
    this.bgmTurn++;
    this.startedBgm = null;
    for (const p of this.bgmPlayers.values()) {
      try {
        p.pause();
      } catch {
        // Already gone
      }
    }
  }

  setConfig(sound: boolean, music: boolean): void {
    this.soundEnabled = sound;
    this.musicEnabled = music;
    if (!music) this.stopAll();
    else if (this.currentBgm && this.startedBgm !== this.currentBgm) this.startBgm(this.currentBgm);
  }

  playBgm(track: BgmTrackId): void {
    if (this.currentBgm === track && this.startedBgm === track && track !== 'victory') return;
    this.currentBgm = track;
    if (!this.initialized) {
      void this.init();
      return;
    }
    if (this.bgmFiles.has(track)) {
      this.startBgm(track);
    } else {
      this.stopAll();
      this.prioritize(track);
      this.pumpSynth();
    }
  }

  /** Pause menu or app in the background: the song waits where it was. */
  setPaused(paused: boolean): void {
    if (paused === this.paused) return;
    this.paused = paused;
    if (paused) this.stopAll();
    else if (this.currentBgm && this.bgmFiles.has(this.currentBgm)) this.startBgm(this.currentBgm, false);
  }

  playSfx(id: SfxId): void {
    if (!this.soundEnabled || !this.initialized) return;
    const now = Date.now();
    if (now - (this.lastSfxAt.get(id) ?? 0) < 35) return;
    this.lastSfxAt.set(id, now);
    try {
      const pool = this.sfxPool(id);
      if (!pool) return;
      const p = pool.players[pool.cursor];
      pool.cursor = (pool.cursor + 1) % pool.players.length;
      void p.seekTo(0).then(
        () => p.play(),
        () => {}
      );
    } catch {
      // The effect is lost, not the match
    }
  }
}

export const soundManager = new ClashSoundManager();
