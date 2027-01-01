/* Unit 1: Getting started */
LESSONS.push({
  unit: 'Getting started',
  lessons: [
    {
      id: 'parts',
      title: 'Meet your ukulele',
      steps: [
        {
          t: 'The parts',
          pic: 'parts',
          p: [
            'You press the strings against the <b>fretboard</b> with your <b>fretting hand</b> (the left, for most players) and strum with the other.',
          ],
        },
        {
          t: 'The strings',
          p: [
            'With the ukulele in your arms, the string nearest your chin is <b>string 4, G</b>. Then come <b>string 3, C</b>, <b>string 2, E</b>, and nearest the floor, <b>string 1, A</b>.',
            'Many people remember them as “<b>G</b>ood <b>C</b>ats <b>E</b>at <b>A</b>nything”.',
          ],
        },
        {
          t: 'The frets',
          p: [
            'The metal bars are <b>frets</b>. “First fret” means the space between the nut and the first bar, “second fret” the next space, and so on.',
            'Each fret raises a string by one half step. An <b>open</b> string is one you don’t press at all.',
          ],
        },
      ],
    },
    {
      id: 'hold',
      title: 'Holding it',
      steps: [
        {
          t: 'Sit, and hug it',
          p: [
            'Sit up straight. Rest the ukulele against your lower ribs and hold it there gently with your strumming arm.',
            'The neck points out to the side and slightly up. Your fretting hand steadies it: thumb behind the neck, fingers curling over the front.',
          ],
        },
        {
          t: 'Your strumming hand',
          p: [
            'Strum where the neck meets the body, not over the sound hole. It sounds sweeter there.',
            'Brush down with the nail of your index finger. The movement comes from a loose wrist, like shaking water off your hand.',
          ],
        },
        {
          t: 'Left-handed?',
          p: [
            'Many left-handed players play the usual way round. If yours is strung the other way, turn on <b>Left-handed ukulele</b> at the bottom of the Chords page. The tuner and every picture then flip to match.',
          ],
        },
      ],
    },
    {
      id: 'tune',
      title: 'Getting in tune',
      steps: [
        {
          t: 'Tune before you play',
          tuner: true,
          p: ['Do this every time you pick it up. Even perfect fingers sound wrong on strings that are out of tune.'],
        },
        {
          t: 'Play the open strings',
          check: {
            notes: [
              [0, 0],
              [1, 0],
              [2, 0],
              [3, 0],
            ],
          },
          p: [
            'Pluck each string with your thumb, slowly, from your chin to the floor. The app listens and ticks each one.',
          ],
        },
      ],
    },
    {
      id: 'first-notes',
      title: 'Your first notes',
      steps: [
        {
          t: 'Number your fingers',
          pic: 'fingers',
          p: [
            'Here’s the back of your fretting hand. Its fingers are numbered: index 1, middle 2, ring 3, little 4. Chord pictures use these numbers.',
          ],
        },
        {
          t: 'Pressing a string',
          p: [
            'Press with your fingertip, <b>just behind the fret</b>, on the side toward the pegs. Close to the fret it takes much less effort.',
            'If it buzzes, move closer to the fret or press a bit harder. Sore fingertips are normal for the first couple of weeks. Short, daily practice is best.',
          ],
        },
        {
          t: 'Reading tab',
          pic: 'tab',
          p: [
            'Tab has a line for each string, with <b>A on top and G at the bottom</b>, as you see them looking down. The number is the fret to press. 0 means open.',
          ],
        },
        {
          t: 'Play the C scale',
          check: {
            notes: [
              [1, 0],
              [1, 2],
              [2, 0],
              [2, 1],
              [2, 3],
              [3, 0],
              [3, 2],
              [3, 3],
            ],
          },
          p: ['Do, re, mi… Use finger 1 for fret 1, finger 2 for fret 2 and finger 3 for fret 3.'],
        },
      ],
    },
  ],
});
