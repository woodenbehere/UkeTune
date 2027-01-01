/* The lessons */
/* A course is units of lessons; a lesson is steps, shown one at a time. In a step:
     t      its title                     p      paragraphs
     pic    a drawing: 'parts', 'tab' or 'fingers'
     chord  a chord to show               check  { chord } or { notes: [[string, fret], …] }: listen for them
     strum  { bars, beats, pattern, bpm, loops }: play along with a beat
     song   a song's id                   tuner  true: a button to the tuner
   Strings are counted from 0 (the G string, nearest the chin) to 3 (the A string). Strum patterns are in eighth
   notes: D down, U up, . nothing, and 4 3 2 1 to pluck one string.
   Never change a published lesson id: progress is saved under it. */
const DOWN4 = 'D.D.D.D.',
  ISLAND = 'D.DU.UDU';
const LESSONS = [
  {
    unit: 'Getting started',
    lessons: [
      {
        id: 'parts',
        title: 'Meet your ukulele',
        steps: [
          {
            t: 'The parts',
            pic: 'parts',
            p: ['You press the strings against the <b>fretboard</b> with your left hand, and strum with your right.'],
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
              'Sit up straight. Rest the ukulele against your lower ribs and hold it there gently with your right forearm.',
              'The neck points to your left and slightly up. Your left hand steadies it: thumb behind the neck, fingers curling over the front.',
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
              'Many left-handed players play the usual way round. If you’ve strung yours the other way, turn on <b>Left-handed</b> on the Chords page and every chord picture flips.',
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
              'Here’s the back of your left hand. Its fingers are numbered: index 1, middle 2, ring 3, little 4. Chord pictures use these numbers.',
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
  },
  {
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
              'The picture is the fretboard standing up, strings 4 3 2 1 from left to right. Put your <b>ring finger</b> on the A string at the third fret. The rest stay open.',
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
];
