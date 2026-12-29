// ============================================================================
// The story: ten chapters, each one a match with a few lines before and after.
// Who fights, where and what they say; the screens are in `ui/StoryScreen.tsx`.
// ============================================================================

import { FIGHTERS, STAGES, type FighterId, type FighterMeta, type SaveProgress, type StageId } from './types';

/** Who speaks: the hero (a), the rival (b) or nobody in particular (n). */
export type Line = ['a' | 'b' | 'n', string];

export interface Chapter {
  title: string;
  hero: FighterId;
  rival: FighterId;
  stage: StageId;
  /** The rival awakens soon, and the hero can from the first bell. */
  boss?: boolean;
  synopsis: string;
  before: Line[];
  after: Line[];
}

/** Winning this chapter lets you play as its boss. */
export const ORIEL_CHAPTER = 7;

// Saves keep how many chapters are won: new ones always go at the end.
export const CHAPTERS: Chapter[] = [
  {
    title: 'The Wind Stops',
    hero: 'kairo',
    rival: 'niva',
    stage: 'sky_pagoda',
    synopsis: 'The great clock of Umbra has gone silent. On the Sky Pagoda, dawn is late, and it is snowing.',
    before: [
      ['n', 'With no clock to count the hours, one night forgot to end.'],
      ['a', 'No wind. No bells. And snow, up here?'],
      ['b', 'What a lovely floor! Nobody has danced on it yet.'],
      ['a', 'You came out of nowhere. Which world is this snow from?'],
      ['b', 'Mine. It fell through a crack in the sky, and so did I. Will you dance?'],
    ],
    after: [
      ['b', 'You lean before you fall. That is good dancing.'],
      ['a', 'Show me that crack. The wind left through it.'],
    ],
  },
  {
    title: 'The Frozen Bell',
    hero: 'niva',
    rival: 'bram',
    stage: 'frozen_carillon',
    synopsis: 'Niva takes Kairo home. The biggest bell of the carillon is inside a block of ice, and somebody is hitting it.',
    before: [
      ['b', 'I forged this bell to be heard. Stand aside, girl.'],
      ['a', 'Hit it like that and you will hear it once.'],
      ['b', 'Without it, nobody here will know when it is morning.'],
      ['a', 'Then ask the ice nicely. Or ask me.'],
    ],
    after: [
      ['b', 'Hm. The ice has an echo. Something is behind it, looking at us.'],
      ['a', 'That is only your reflection.'],
      ['b', 'My reflection does not smile.'],
    ],
  },
  {
    title: 'Uninvited Thunder',
    hero: 'rumbo',
    rival: 'tambo',
    stage: 'storm_festival',
    synopsis: 'Rumbo opened a door in Root Village and came out in the middle of a festival, on top of the main drum.',
    before: [
      ['b', 'You are standing on my drum.'],
      ['a', 'Sorry! The door used to go to the bakery.'],
      ['b', 'The doors are all wrong since the clock stopped. The thunder is, too.'],
      ['a', 'Who could put a door on a drum?'],
      ['b', 'I ask the questions with these. Keep the beat!'],
    ],
    after: [
      ['b', 'Ha! You have terrible rhythm and very good legs.'],
      ['a', 'I saw something when I fell. A palace with no windows. Only mirrors.'],
    ],
  },
  {
    title: 'Somebody With My Face',
    hero: 'vesper',
    rival: 'vesper',
    stage: 'cyber_rooftop',
    synopsis: 'Someone has been signing the walls of the city as Vesper. The letters are backwards.',
    before: [
      ['a', 'Nice jacket. Where did you steal it?'],
      ['b', 'From you. Every night, when you walked past a window.'],
      ['a', 'You talk too much to be me.'],
      ['b', 'And you are too slow to be me.'],
    ],
    after: [
      ['n', 'The other Vesper broke into pieces of glass. All of them pointed the same way.'],
      ['a', 'So that is how you came in. Let us see who holds the mirror.'],
    ],
  },
  {
    title: 'The Tide Without a Moon',
    hero: 'cora',
    rival: 'solis',
    stage: 'coral_harbor',
    synopsis: 'The sea has left the harbor. Solis is on the pier with a machine that wants to take the place of the moon.',
    before: [
      ['a', 'You took my tide.'],
      ['b', 'I borrowed it. If I make a moon, I may be able to make a morning.'],
      ['a', 'And if it falls on the harbor?'],
      ['b', 'Then we will learn a great deal.'],
    ],
    after: [
      ['b', 'You are right. It is no use lighting a lamp if somebody drinks the light.'],
      ['a', 'Who?'],
      ['b', 'I saw it through the telescope. It has no name yet. It has our sky.'],
    ],
  },
  {
    title: 'The Broken Dome',
    hero: 'solis',
    rival: 'tambo',
    stage: 'amber_observatory',
    synopsis: 'Thunder has come in through the roof of the observatory, and Tambo has come in after it.',
    before: [
      ['a', 'My dome! My lenses! Do you know how long it took?'],
      ['b', 'Your lenses called my storm. It has been following them for days.'],
      ['a', 'Thunder does not follow lenses.'],
      ['b', 'This one does. It is scared. Hit the drum with me and listen!'],
    ],
    after: [
      ['a', 'Fascinating. It was not a storm. It was a warning.'],
      ['b', 'I told you. There is a queen who knows more. She lives where the light bounces.'],
    ],
  },
  {
    title: 'The Queen of the Mirrors',
    hero: 'vesper',
    rival: 'oriel',
    stage: 'mirror_palace',
    boss: true,
    synopsis: 'All the pieces of glass led here. Oriel has been collecting reflections, and hers is the only one missing.',
    before: [
      ['b', 'Come in, come in. I already know you: I have you on every wall.'],
      ['a', 'You sent me a bad copy.'],
      ['b', 'I sent copies of everybody. He asked for faces, and I gave him faces. Better yours than mine.'],
      ['a', 'He? Who is he?'],
      ['b', 'What is left when nobody counts the hours. Now hold still.'],
    ],
    after: [
      ['b', 'Enough. My mirrors are tired, and so am I.'],
      ['b', 'His name is Nadir. He eats the end of the night. Only the clock ever kept him out.'],
      ['a', 'Then somebody has to go and wake up the clockmaker.'],
    ],
  },
  {
    title: 'The King of the Clock',
    hero: 'rumbo',
    rival: 'umbra',
    stage: 'clockwork_sanctum',
    boss: true,
    synopsis: 'Umbra sits in front of his great clock, with its last gear in his hand. He has not moved since he was defeated.',
    before: [
      ['a', 'Good evening! Could you turn the time back on?'],
      ['b', 'You all came here to stop it. You were very convincing.'],
      ['a', 'We wanted you to stop ruling the hours. Not the hours to stop!'],
      ['b', 'I built this clock as a wall, little explorer. You took me for the jailer. Show me that you can hold the door.'],
    ],
    after: [
      ['b', 'You hold on well. Better than I did.'],
      ['a', 'So will you help?'],
      ['b', 'The clock is not enough any more. I kept something else out of it. Something of mine.'],
    ],
  },
  {
    title: 'Against His Own Hours',
    hero: 'umbra',
    rival: 'umbra',
    stage: 'clockwork_sanctum',
    synopsis: 'Inside the clock waits the king that Umbra used to be: the one who never wanted to share a single minute.',
    before: [
      ['b', 'You gave my gears to strangers.'],
      ['a', 'I gave them the hours. They were always theirs.'],
      ['b', 'You are nothing without the crown.'],
      ['a', 'I made the bells out of it. They sound better.'],
    ],
    after: [
      ['n', 'The old king turned to dust, and the dust was made of minutes. The great clock moved one tooth.'],
      ['a', 'It is one minute to dawn. Somebody quick has to push it.'],
    ],
  },
  {
    title: 'The Longest Night',
    hero: 'kairo',
    rival: 'nadir',
    stage: 'edge_of_night',
    boss: true,
    synopsis: 'Where the worlds end there is a black sun, and somebody sitting under it, waiting for the last light to go out.',
    before: [
      ['b', 'You are late. So is everybody. Sit down. It does not hurt.'],
      ['a', 'I came for the morning.'],
      ['b', 'There is no more. I have been so hungry, and it was so small.'],
      ['a', 'The wind has come this far with me. It has never been tired.'],
      ['b', 'Then let it be the last thing I put out.'],
    ],
    after: [
      ['b', 'What... is that? It is warm.'],
      ['a', 'It is a sunrise. You always left before it started.'],
      ['n', 'Bram, Niva and Tambo rang the bells. Solis let go of the light, and Cora of the tide. Umbra pushed the last gear with one finger.'],
      ['n', 'The first morning came to all the worlds at once, and Nadir watched it to the end, sitting next to Oriel, without touching it.'],
      ['n', 'Since then nights last what they should. Except one a year, so that he can say good evening.'],
    ],
  },
];

export const fighterIndex = (id: FighterId): number => FIGHTERS.findIndex((f) => f.id === id);
export const stageIndex = (id: StageId): number => STAGES.findIndex((s) => s.id === id);

/**
 * How clever the rival of a chapter plays (the `rung` of the engine). It goes
 * up every two chapters; Oriel, the first boss, takes a step back.
 */
export const rungOf = (at: number): number => (at === ORIEL_CHAPTER - 1 ? 1 : Math.floor(at / 2));

/** How to win each boss for yourself. */
export const BOSS_HINTS: Partial<Record<FighterId, string>> = {
  umbra: 'Clear the arcade to play as Umbra',
  oriel: 'Beat Oriel in the story to play as her',
  nadir: 'Finish the story to play as Nadir',
};

export function isUnlocked(f: FighterMeta, p: SaveProgress): boolean {
  if (f.id === 'umbra') return p.umbraUnlocked;
  if (f.id === 'oriel') return p.storyChapter >= ORIEL_CHAPTER;
  if (f.id === 'nadir') return p.storyChapter >= CHAPTERS.length;
  return true;
}
