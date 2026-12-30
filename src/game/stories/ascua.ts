// ============================================================================
// The Last Egg: Bram finds a stone that keeps the heat by itself, and half the
// worlds want it. It opens after the longest night.
// ============================================================================

import type { Chapter } from '../story';

export const ASCUA_CHAPTERS: Chapter[] = [
  {
    title: 'The Stone That Stays Warm',
    hero: 'bram',
    rival: 'solis',
    stage: 'molten_anvil',
    synopsis: 'With a bell in every world and the nights back in order, Bram has time to dig under the forge. He has found a stone that keeps the heat by itself.',
    before: [
      ['n', 'Three broken hammers, and not a scratch. The forge went out at night. The stone did not.'],
      ['b', 'Stop hitting it! It has a pulse! I saw it through the telescope!'],
      ['a', 'Stones do not have a pulse.'],
      ['b', 'Exactly! Let me cut a window in it. A tiny one.'],
      ['a', 'You tell me to stop hitting it, and you bring a saw.'],
    ],
    after: [
      ['n', 'They both stopped to breathe. In the silence, from inside the stone, somebody knocked twice.'],
      ['b', 'It is an egg, my friend. I have only seen one in books, in the chapter of things that are gone.'],
      ['a', 'I hit an egg forty times.'],
      ['b', 'It seems to have slept through it.'],
    ],
  },
  {
    title: 'It Knocks When I Purr',
    hero: 'zarek',
    rival: 'vesper',
    stage: 'moonlit_savanna',
    synopsis: 'Somebody left the door of the forge open. Now the egg is on the savanna, under the paw of Zarek, who has not explained himself to anybody.',
    before: [
      ['b', 'Do you know what people pay for heat, up on the thirtieth floor?'],
      ['a', 'It is not a stove.'],
      ['b', 'It is not a cushion either. What do you want it for?'],
      ['a', 'It knocks when I purr.'],
      ['b', 'Oh, no. Now I am going to feel bad about stealing it.'],
    ],
    after: [
      ['b', 'Keep it. But touch it. It was warmer when I got here.'],
      ['a', 'I have fur. It needs fire.'],
      ['b', 'There is a smith asking for it in every street. Very politely, for somebody that size.'],
      ['n', 'Zarek carried it in his mouth for two nights. Nobody had ever seen him so quiet.'],
    ],
  },
  {
    title: 'You Only Come Out Once',
    hero: 'niva',
    rival: 'tambo',
    stage: 'frozen_carillon',
    synopsis: 'The short way to the forge goes over the ice, and lions slip. The egg has stopped in the middle of the carillon, and Niva does not dare to touch it.',
    before: [
      ['a', 'Stay there! It is getting cold, and I freeze everything I touch.'],
      ['b', 'I heard it knock from two mountains away. Somebody has to answer!'],
      ['a', 'With that drum?'],
      ['b', 'Three good blows and it comes out dancing.'],
      ['a', 'It is not ready! You only come out once. Put those sticks down.'],
    ],
    after: [
      ['b', 'You are right. It was only keeping itself company.'],
      ['a', 'It knocks slower than before.'],
      ['n', 'Niva held her breath until there was no winter left in her. Then she sat down and hugged the egg.'],
      ['n', 'In the morning it was warm again. So was she, and she did not let go.'],
    ],
  },
  {
    title: 'Snow in the Dome',
    hero: 'solis',
    rival: 'niva',
    stage: 'amber_observatory',
    wild: true,
    synopsis: 'Niva has walked to the observatory without letting go of the egg for five days. She touched the door to come in, and the handle is still red.',
    before: [
      ['a', 'Good. Now put it on the table, very slowly. You are at three hundred degrees.'],
      ['b', 'I am warm. I have never been warm.'],
      ['a', 'Niva. The curtains.'],
      ['b', 'It is not going to get cold. It is not. It is not.'],
      ['n', 'She opened her arms, and they were wings, and every feather was an ember.'],
    ],
    after: [
      ['n', 'It began to snow inside the dome. Niva sat under it with her mouth open.'],
      ['b', 'I was holding it. I do not know when it started holding me.'],
      ['a', 'Note: nobody should hold it for long. It is scared, and that is catching.'],
      ['b', 'And where is it now?'],
      ['a', 'Bram took it when the roof started to drip. He did not wait for the note.'],
    ],
  },
  {
    title: 'Rust on the Stairs',
    hero: 'kairo',
    rival: 'bram',
    stage: 'sky_pagoda',
    wild: true,
    synopsis: 'Bram asked for one night at the pagoda, where nobody would look for the egg. That was two weeks ago, and there is rust on the stairs.',
    before: [
      ['a', 'The wind brings a song from a crater. It stops halfway, where somebody should answer.'],
      ['b', 'Mine.'],
      ['a', 'Where is your hammer, Bram?'],
      ['b', 'I found it. It is mine. Mine.'],
      ['n', 'The iron closed over him, red all over. Kairo put a hand on it. It was cold.'],
    ],
    after: [
      ['b', 'I had the warmest thing in the world in my arms, and I was cold.'],
      ['a', 'Listen. Here comes the song. And here it stops.'],
      ['n', 'In the gap, the egg knocked twice.'],
      ['b', 'Hm. Then it is not mine. How far is that crater?'],
    ],
  },
  {
    title: 'The Empty Nest',
    hero: 'bram',
    rival: 'ascua',
    stage: 'dragons_cradle',
    boss: true,
    synopsis: 'At the bottom of the crater, the last dragon sings to a nest with nothing in it. Her egg went quiet long ago, and she let the river of fire take it.',
    before: [
      ['b', 'You smell of hammer, smith. And so does that. How many times?'],
      ['a', 'Forty. I did not know what it was.'],
      ['b', 'It is a shell. There is nobody in it. Take it away.'],
      ['a', 'It knocks.'],
      ['b', 'That is your own heart. I listened to mine for a hundred years. Do not tell me that it knocks.'],
    ],
    after: [
      ['n', 'She had no fire left, so she hummed. At the end of the verse she stopped, as she always did.'],
      ['n', 'Two knocks.'],
      ['b', 'I listened for a hundred years. I gave up one night too soon.'],
      ['a', 'It sleeps deeply. I hit it forty times, and it did not complain either.'],
      ['n', 'It has not hatched yet. Every evening Bram hits the anvil twice, and waits.'],
    ],
  },
];
