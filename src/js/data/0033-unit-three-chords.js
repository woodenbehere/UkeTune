/* Unit 3: Three chords, a hundred songs */
LESSONS.push({
  unit: 'Three chords, a hundred songs',
  lessons: [
    {
      id: 'chord-g7',
      title: 'The G7 chord',
      steps: [
        {
          t: 'Three fingers',
          chord: 'G7',
          p: [
            '<b>Index</b> on the E string, first fret. <b>Middle</b> on the C string, second fret. <b>Ring</b> on the A string, second fret. It’s a small triangle.',
          ],
        },
        { t: 'Check every string', check: { chord: 'G7' }, p: ['Pluck one string at a time.'] },
        {
          t: 'G7 wants to go home',
          strum: { bars: 'G7 G7 C C', pattern: DOWN4, bpm: 60, loops: 3 },
          p: ['Hear how G7 leans toward C? Most songs end that way.'],
        },
      ],
    },
    {
      id: 'three-changes',
      title: 'C, F and G7 together',
      steps: [
        {
          t: 'One-minute changes',
          p: [
            'Before you strum, set a minute and switch between two chords as often as you can, cleanly. Count them. Do it each day and watch the number grow.',
          ],
        },
        {
          t: 'All three',
          strum: { bars: 'C F G7 C', pattern: DOWN4, bpm: 60, loops: 4 },
          p: ['One bar each now. Slow it down if you need to.'],
        },
      ],
    },
    {
      id: 'song-saints',
      title: 'Song: When the Saints',
      steps: [
        {
          t: 'A quick one: C7',
          chord: 'C7',
          p: [
            '<b>Index finger</b> on the A string, first fret. It turns C into a chord that pulls toward F, and the next song uses it once.',
          ],
        },
        {
          t: 'Look ahead',
          p: ['While you play one chord, look for the next. The app shows what’s coming beside the chord you’re on.'],
        },
        { t: 'When the Saints Go Marching In', song: 'saints', p: [] },
      ],
    },
    {
      id: 'down-up',
      title: 'Down and up',
      steps: [
        {
          t: 'The way back counts too',
          p: [
            'Your hand already comes back up between beats. Now let it brush the strings on the way: “1 <b>and</b> 2 <b>and</b>”.',
            'Strum up with the pad of your index finger, lighter than down. Catching only two or three strings is fine.',
          ],
        },
        { t: 'Down-up on C', strum: { bars: 'C C C C', pattern: 'DUDUDUDU', bpm: 60, loops: 2 }, p: [] },
        {
          t: 'With changes',
          strum: { bars: 'C Am F G7', pattern: 'D.DUD.DU', bpm: 60, loops: 3 },
          p: ['Down, down-up, down, down-up.'],
        },
      ],
    },
    {
      id: 'island-strum',
      title: 'The island strum',
      steps: [
        {
          t: 'Down, down-up, up-down-up',
          p: [
            'This is the one you hear everywhere. The trick is the third beat: your hand goes down but <b>misses</b> the strings.',
            'Say it out loud: “down… down-up… up-down-up”. Your hand never stops swinging.',
          ],
        },
        { t: 'Slowly, on C', strum: { bars: 'C C C C', pattern: ISLAND, bpm: 50, loops: 3 }, p: [] },
        {
          t: 'With changes',
          strum: { bars: 'C Am F G7', pattern: ISLAND, bpm: 60, loops: 4 },
          p: ['These four chords carry countless songs.'],
        },
      ],
    },
  ],
});
