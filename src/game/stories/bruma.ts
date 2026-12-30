// ============================================================================
// The Flock of Fog: people come back from the fog slow, smiling and with a bell
// at the neck. It can be played first: it needs nothing of the other stories.
// ============================================================================

import type { Chapter } from '../story';

export const BRUMA_CHAPTERS: Chapter[] = [
  {
    title: 'No Birds Today',
    hero: 'boldo',
    rival: 'rumbo',
    stage: 'elder_forest',
    synopsis: 'Boldo wakes up with fog between his fingers. He says good morning to the forest, like every day, and nobody answers.',
    before: [
      ['n', 'Forty nests, and not one bird. Somewhere in the white, a little bell was coming closer.'],
      ['a', 'Small one. You always run through here. Today you are walking.'],
      ['b', 'Am I? I was looking for a door. I forgot which one. It is such a relief.'],
      ['a', 'Where are my birds?'],
      ['b', 'Counted. Come along. There is room for you too.'],
    ],
    after: [
      ['b', 'That was nice. I am not even tired. I have not been tired for days.'],
      ['n', 'Rumbo got up with the same smile, brushed off the leaves and walked back into the fog.'],
      ['a', 'I never leave without saying goodbye to the birds. So I am not leaving. I am going to look for them.'],
    ],
  },
  {
    title: 'A Drum With No Sound',
    hero: 'tambo',
    rival: 'cora',
    stage: 'storm_festival',
    synopsis: 'The fog came into the festival between one song and the next. Tambo hits his drum with both arms, and nothing comes out of it.',
    before: [
      ['n', 'Two hundred people were dancing here. Their cups are still on the tables, half full.'],
      ['b', 'Stop hitting it. It is not broken. I can feel it in my feet.'],
      ['a', 'You smell of the sea, and this thing is wet. Take it home with you.'],
      ['b', 'Sea fog tastes of salt. Put your tongue out.'],
      ['a', 'I am not going to put my tongue out at a fog!'],
    ],
    after: [
      ['a', 'It does not taste of anything.'],
      ['b', 'I told you. It comes down from a moor, and that moor is on none of my charts.'],
      ['a', 'When you fell I heard a bell, far away. Everybody must have walked towards it.'],
      ['b', 'Then do not follow it. I am going home for a rope. A long one.'],
    ],
  },
  {
    title: 'Sheep in the Margins',
    hero: 'mirela',
    rival: 'zarek',
    stage: 'paper_garden',
    synopsis: 'The fog spent the night in the paper garden. Where there were words there are sheep now, very small ones, and a lion has found them.',
    before: [
      ['a', 'Drop it. That was a verb.'],
      ['b', 'It is a sheep.'],
      ['a', 'Today. Yesterday this page was a love letter.'],
      ['b', 'I have followed them for two days. They do not run from me. It is an insult.'],
      ['a', 'I do not run either. You are having a bad week.'],
    ],
    after: [
      ['b', 'Have it back. It tasted like a goodbye.'],
      ['a', 'Look, behind the ear. A number. They all have one.'],
      ['b', 'Somebody is counting them.'],
      ['a', 'And it never comes out right. This one has been crossed out and written again a hundred times.'],
    ],
  },
  {
    title: 'Something Woke Up',
    hero: 'vesper',
    rival: 'rumbo',
    stage: 'root_village',
    wild: true,
    synopsis: 'Vesper is painting arrows so that people can find their way out of the fog. The last one goes on a door in Root Village, and somebody is asleep against it.',
    before: [
      ['a', 'Hey, Rumbo. Six days asleep. You are lying on my arrow.'],
      ['n', 'The bell at his neck rang once and split in two. What opened its eyes was not Rumbo.'],
      ['b', 'Home. Which door. Not this one. Not this one. Not this one.'],
      ['a', 'Those are a lot of claws for somebody who says hello to everybody.'],
      ['n', 'Vesper took one step back. Her shadow did not.'],
    ],
    after: [
      ['n', 'The scales came off one by one, like tiles from a roof. Under the last one was Rumbo, shivering.'],
      ['b', 'I was behind all my doors, and I could not open any. Did I hurt you?'],
      ['a', 'You hurt my jacket. What was that?'],
      ['b', 'Me, I think. When I have been lost for too long.'],
      ['b', 'I know the way to the moor. She tucked me in before she counted me. That is the worst part.'],
    ],
  },
  {
    title: 'A Rope to the Shore',
    hero: 'cora',
    rival: 'kairo',
    stage: 'fog_moor',
    synopsis: 'Cora goes up to the moor with a rope around her waist and the other end tied to the pier. Kairo is lying in the grass, with a bell at his neck and his eyes open.',
    before: [
      ['b', 'There is no wind here. Can you tell? Nothing is pushing me.'],
      ['a', 'Get up, monk. The rope does not go much farther.'],
      ['b', 'Untie it and sit down. She counts very slowly. It is lovely.'],
      ['a', 'It is not mine to untie. Half a harbor is holding the other end.'],
      ['b', 'Then they will get tired too.'],
    ],
    after: [
      ['b', 'There was some wind left. It was asleep under the grass.'],
      ['a', 'Wake it up. Somebody is coming who will not fit through here.'],
      ['n', 'Kairo blew, and the fog opened a path for one person. Then the path creaked, and got wider.'],
    ],
  },
  {
    title: 'One Short',
    hero: 'boldo',
    rival: 'bruma',
    stage: 'fog_moor',
    boss: true,
    synopsis: 'At the top of the moor, a shepherd counts by the light of a lantern so that the whole world can rest. Nobody remembers asking her to.',
    before: [
      ['b', 'Three thousand nine hundred and six... You made me lose count.'],
      ['a', 'Sorry. Which ones are mine?'],
      ['b', 'The forty that dream of branches. Out there they were afraid of getting lost. In here they already are.'],
      ['a', 'My birds sing out of tune every morning. I need that.'],
      ['b', 'You need to sit down, big tree. Come in. Maybe with you it comes out right.'],
    ],
    after: [
      ['b', 'Four thousand and eleven. There is always one missing. I start again, and there is always one missing.'],
      ['a', 'Did you count the shepherd?'],
      ['a', 'Four thousand and twelve.'],
      ['n', 'The bells came off by themselves, and everybody went home along the rope, yawning.'],
      ['n', 'Bruma slept for three days. Boldo held the lantern. He is good at standing still.'],
    ],
  },
];
