/* Unit 5: Sounding like a player */
LESSONS.push({
  unit: 'Sounding like a player',
  lessons: [
    {
      id: 'picking',
      title: 'Fingerpicking',
      steps: [
        {
          t: 'One string at a time',
          p: [
            'Give each string its own finger: <b>thumb</b> for G and C, <b>index</b> for E, <b>middle</b> for A. Rest your other fingers lightly on the body.',
          ],
        },
        {
          t: 'Roll down on C',
          strum: { bars: 'C C C C', pattern: '43214321', bpm: 50, loops: 2 },
          p: ['The numbers are strings: 4 3 2 1, two to a beat.'],
        },
        {
          t: 'Rolling through changes',
          strum: { bars: 'C Am F G7', pattern: '43214321', bpm: 50, loops: 3 },
          p: ['Hold each chord for the whole bar so the notes ring together.'],
        },
      ],
    },
    {
      id: 'melody',
      title: 'Play a melody',
      steps: [
        {
          t: 'Ode to Joy',
          check: {
            notes: [
              [2, 0],
              [2, 0],
              [2, 1],
              [2, 3],
              [2, 3],
              [2, 1],
              [2, 0],
              [1, 2],
              [1, 0],
              [1, 0],
              [1, 2],
              [2, 0],
              [2, 0],
              [1, 2],
              [1, 2],
            ],
          },
          p: [
            'Beethoven, one note at a time. Each box gives the string and the fret. When a note repeats, pluck it again.',
          ],
        },
      ],
    },
    {
      id: 'barre',
      title: 'B♭ and barre chords',
      steps: [
        {
          t: 'The chord everyone dreads',
          chord: 'B♭',
          p: [
            'Index finger flat across the E and A strings, first fret. Middle on C, second fret. Ring on G, third fret.',
            'Keep your thumb low behind the neck, opposite your index finger. It takes most people a few weeks, so a little each day is plenty.',
          ],
        },
        { t: 'Check every string', check: { chord: 'B♭' }, p: ['Be patient with the A string. It comes.'] },
        {
          t: 'In the key of F',
          strum: { bars: 'F B♭ C F', pattern: DOWN4, bpm: 50, loops: 3 },
          p: ['Slide the same shape up two frets and it becomes a C. Every barre chord moves like that.'],
        },
      ],
    },
    {
      id: 'practice',
      title: 'Keep going',
      steps: [
        {
          t: 'Fifteen minutes a day',
          p: [
            '<b>2 minutes:</b> tune, and pick slowly through a chord.',
            '<b>5 minutes:</b> changes between the two chords that give you trouble.',
            '<b>8 minutes:</b> songs. Always finish with one you enjoy.',
            'The days you practice are counted on the Learn page.',
          ],
        },
        {
          t: 'Play something you love',
          song: 'home-on-the-range',
          p: ['Three in a bar, with every chord you know. Then pick your own from the Songs page.'],
        },
      ],
    },
  ],
});
