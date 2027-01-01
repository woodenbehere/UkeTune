/* Unit 2: First chords */
LESSONS.push({
  unit: 'First chords',
  lessons: [
    {
      id: 'chord-c',
      title: 'The C chord',
      steps: [
        {
          t: 'One finger, one chord',
          chord: 'C',
          p: [
            'The picture is the fretboard standing up, as if the ukulele were facing you, with the note each string plays underneath. Put your <b>ring finger</b> on the A string at the third fret. The rest stay open.',
          ],
        },
        {
          t: 'Check every string',
          check: { chord: 'C' },
          p: [
            'Hold the chord and pluck one string at a time. If one is dull, arch your finger so it isn’t touching its neighbor.',
          ],
        },
      ],
    },
    {
      id: 'down-strum',
      title: 'Strumming down',
      steps: [
        {
          t: 'Keep the beat',
          p: [
            'Hold the C chord. Strum down once on every beat: 1, 2, 3, 4.',
            'The app counts four beats first, then you join in. Steady matters more than fast.',
          ],
        },
        { t: 'Strum along on C', strum: { bars: 'C C C C', pattern: DOWN4, bpm: 60, loops: 2 }, p: [] },
      ],
    },
    {
      id: 'chord-am',
      title: 'Am, and your first change',
      steps: [
        {
          t: 'The A minor chord',
          chord: 'Am',
          p: [
            '<b>Middle finger</b> on the G string, second fret. It sounds a little sad, which is what minor chords do.',
          ],
        },
        { t: 'Check every string', check: { chord: 'Am' }, p: ['Pluck one string at a time.'] },
        {
          t: 'From C to Am',
          strum: { bars: 'C C Am Am', pattern: DOWN4, bpm: 60, loops: 3 },
          p: [
            'Lift one finger as the other lands. If you’re late, skip the last strum of the bar and use that beat to move. Never stop the beat.',
          ],
        },
      ],
    },
    {
      id: 'chord-f',
      title: 'The F chord',
      steps: [
        {
          t: 'Two fingers',
          chord: 'F',
          p: [
            'Start from Am and keep that middle finger down. Add your <b>index finger</b> on the E string, first fret. That’s F.',
          ],
        },
        {
          t: 'Check every string',
          check: { chord: 'F' },
          p: ['The C and A strings are open: make sure your fingers aren’t touching them.'],
        },
        {
          t: 'Am to F',
          strum: { bars: 'Am Am F F', pattern: DOWN4, bpm: 60, loops: 3 },
          p: ['Your middle finger never leaves the string.'],
        },
        {
          t: 'C to F',
          strum: { bars: 'C C F F', pattern: DOWN4, bpm: 60, loops: 3 },
          p: ['The harder one. Practice the move silently first: C, F, C, F.'],
        },
      ],
    },
    {
      id: 'first-song',
      title: 'Your first song',
      steps: [
        {
          t: 'One chord is enough',
          p: ['“Row, Row, Row Your Boat” is all C. Strum down twice in each bar and sing over the top.'],
        },
        { t: 'Row, Row, Row Your Boat', song: 'row-your-boat', p: [] },
      ],
    },
  ],
});
