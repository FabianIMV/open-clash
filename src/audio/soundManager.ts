// ============================================================================
// Expo Audio manager: caches synthesized WAV BGM & SFX with non-blocking synth.
// ============================================================================

import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import { Directory, File, Paths } from 'expo-file-system';
import { ALL_BGM, ALL_SFX, type BgmTrackId, type SfxId } from '../game/types';
import { SongSynth, WavEncoder } from './chiptune';
import { getSong } from './songs';
import { synthesizeSfxWav } from './wavSynth';

const CACHE_DIR = 'open_clash_audio_v1';

class ClashSoundManager {
  private initialized = false;
  private initPromise: Promise<void> | null = null;
  private dir: Directory | null = null;
  private sfxPlayers = new Map<SfxId, AudioPlayer>();
  private bgmFiles = new Map<BgmTrackId, File>();
  private bgmPlayers = new Map<BgmTrackId, AudioPlayer>();
  private pending: BgmTrackId[] = [];
  private synthBusy = false;
  private currentBgm: BgmTrackId | null = null;
  private soundEnabled = true;
  private musicEnabled = true;

  async init(): Promise<void> {
    if (this.initialized) return;
    if (this.initPromise) return this.initPromise;
    this.initPromise = (async () => {
      try {
        await setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'mixWithOthers' });
        const dir = new Directory(Paths.cache, CACHE_DIR);
        if (!dir.exists) dir.create({ idempotent: true });
        this.dir = dir;

        for (const id of ALL_SFX) {
          const f = new File(dir, `sfx_${id}.wav`);
          if (!f.exists) {
            f.create({ overwrite: true });
            f.write(synthesizeSfxWav(id));
          }
          const p = createAudioPlayer({ uri: f.uri }, { keepAudioSessionActive: true, updateInterval: 1000 });
          p.volume = 0.72;
          this.sfxPlayers.set(id, p);
        }

        for (const track of ALL_BGM) {
          const f = new File(dir, `bgm_${track}.wav`);
          if (f.exists) this.bgmFiles.set(track, f);
          else this.pending.push(track);
        }

        this.initialized = true;
        if (this.currentBgm) this.prioritize(this.currentBgm);
        this.pumpSynth();
      } catch {
        // Silent fallback on environments without audio
      }
    })();
    return this.initPromise;
  }

  private prioritize(track: BgmTrackId): void {
    const idx = this.pending.indexOf(track);
    if (idx > 0) {
      this.pending.splice(idx, 1);
      this.pending.unshift(track);
    }
  }

  private pumpSynth(): void {
    if (this.synthBusy || !this.dir || this.pending.length === 0) return;
    const track = this.pending.shift()!;
    this.synthBusy = true;
    const dir = this.dir;
    const synth = new SongSynth(getSong(track));
    let wav: WavEncoder | null = null;

    const step = () => {
      const slice = track === this.currentBgm ? 12 : 6;
      if (!synth.done) {
        synth.work(slice);
        setTimeout(step, track === this.currentBgm ? 12 : 35);
        return;
      }
      if (!wav) {
        wav = new WavEncoder(synth.out);
      }
      if (!wav.work(slice)) {
        setTimeout(step, track === this.currentBgm ? 12 : 35);
        return;
      }
      try {
        const f = new File(dir, `bgm_${track}.wav`);
        f.create({ overwrite: true });
        f.write(wav.bytes);
        this.bgmFiles.set(track, f);
        if (this.currentBgm === track && this.musicEnabled) {
          this.startBgmPlayer(track);
        }
      } catch {
        // Ignore cache write errors
      }
      this.synthBusy = false;
      setTimeout(() => this.pumpSynth(), 50);
    };
    setTimeout(step, 16);
  }

  private startBgmPlayer(track: BgmTrackId): void {
    for (const [k, p] of this.bgmPlayers) {
      if (k !== track) {
        try {
          p.pause();
        } catch {}
      }
    }
    let p = this.bgmPlayers.get(track);
    if (!p) {
      const f = this.bgmFiles.get(track);
      if (!f) return;
      p = createAudioPlayer({ uri: f.uri }, { keepAudioSessionActive: true, updateInterval: 1000 });
      p.loop = track !== 'victory';
      p.volume = 0.42;
      this.bgmPlayers.set(track, p);
    }
    try {
      p.seekTo(0);
      p.play();
    } catch {}
  }

  setConfig(sound: boolean, music: boolean): void {
    this.soundEnabled = sound;
    this.musicEnabled = music;
    if (!music) {
      for (const p of this.bgmPlayers.values()) {
        try {
          p.pause();
        } catch {}
      }
    } else if (this.currentBgm) {
      this.playBgm(this.currentBgm);
    }
  }

  playBgm(track: BgmTrackId): void {
    if (this.currentBgm === track && this.musicEnabled && this.bgmPlayers.get(track)?.playing) return;
    this.currentBgm = track;
    if (!this.initialized) {
      void this.init();
      return;
    }
    if (!this.musicEnabled) return;
    if (this.bgmFiles.has(track)) {
      this.startBgmPlayer(track);
    } else {
      this.prioritize(track);
      this.pumpSynth();
    }
  }

  playSfx(id: SfxId): void {
    if (!this.soundEnabled || !this.initialized) return;
    const p = this.sfxPlayers.get(id);
    if (!p) return;
    try {
      p.seekTo(0);
      p.play();
    } catch {}
  }
}

export const soundManager = new ClashSoundManager();
