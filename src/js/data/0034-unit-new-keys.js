/* Unit 4: New keys and new feels */
LESSONS.push({
  unit: 'New keys and new feels',
  lessons: [
    {
      id: 'waltz',
      title: 'Counting in three',
      steps: [
        {
          t: 'The waltz',
          p: ['Many hymns and carols count 1, 2, 3. Make the first strum strong and the other two light.'],
        },
        { t: 'Three to a bar', strum: { bars: 'C F C G7', beats: 3, pattern: 'D.D.D.', bpm: 76, loops: 3 }, p: [] },
        { t: 'Amazing Grace', song: 'amazing-grace', p: [] },
      ],
    },
    {
      id: 'chord-g',
      title: 'G, Em and D7',
      steps: [
        {
          t: 'The G chord',
          chord: 'G',
          p: [
            'G7 turned around: index on the C string and middle on the A string, both second fret, with the ring finger on the E string, third fret.',
          ],
        },
        { t: 'Check G', check: { chord: 'G' }, p: ['Pluck one string at a time.'] },
        {
          t: 'The E minor chord',
          chord: 'Em',
          p: ['A staircase: index on A, second fret; middle on E, third fret; ring on C, fourth fret.'],
        },
        {
          t: 'The D7 chord',
          chord: 'D7',
          p: [
            'Lay your index finger flat across all four strings at the second fret: that’s a <b>barre</b>. The middle finger adds the A string, third fret. Roll the index finger slightly onto its side to get every string.',
          ],
        },
        {
          t: 'In the key of G',
          strum: { bars: 'G Em C D7', pattern: DOWN4, bpm: 56, loops: 3 },
          p: ['Take your time with D7.'],
        },
      ],
    },
    {
      id: 'chord-dm',
      title: 'Dm and A7',
      steps: [
        {
          t: 'The D minor chord',
          chord: 'Dm',
          p: ['It’s F with one more finger: add your ring finger on the C string, second fret.'],
        },
        { t: 'Check Dm', check: { chord: 'Dm' }, p: ['Pluck one string at a time.'] },
        { t: 'The A7 chord', chord: 'A7', p: ['One finger: index on the C string, first fret.'] },
        {
          t: 'Around the circle',
          strum: { bars: 'C A7 Dm G7', pattern: 'D.DUD.DU', bpm: 60, loops: 4 },
          p: ['An old favorite. It can go round for ever.'],
        },
      ],
    },
    {
      id: 'song-aloha',
      title: 'Song: Aloha ʻOe',
      steps: [
        {
          t: 'Written by a queen',
          p: [
            'Queen Liliʻuokalani wrote this farewell in 1878, and it’s still the best-known song of Hawaiʻi. Play it gently.',
            'It has one quick D7, lasting two beats.',
          ],
        },
        { t: 'Aloha ʻOe', song: 'aloha-oe', p: [] },
      ],
    },
  ],
});
