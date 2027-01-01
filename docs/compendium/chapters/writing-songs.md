---
title: How songs are written
summary: Words, bars and chords in one line of text.
---
!shot 390-light-song | Playing along: the bar being sung is lit

A line of a song looks like this:

`[C]What a privilege to | [F]carry | [C]everything to [G7@3]God in | [C]prayer!`

| Mark | Meaning |
|---|---|
| `\|` | The end of a bar |
| `[F]` | Change to F at the start of this bar. It lasts until the next chord |
| `[G7@3]` | Change on the bar's third beat |
| `[-]` | Silence, for words sung before the first strum |
| `#Chorus` | A heading |

[[readSong]] turns the lines into bars, each with its words (for the page) and its chords and beats (for the clock).

```try
id: read-song
title: A song, bar by bar
kind: logic
show: readSong
inputs: What a Friend = 'what-a-friend' | Amazing Grace = 'amazing-grace' | Aloha ʻOe = 'aloha-oe'
ideas: Write one of your own: replace `songById(input)` with `{ lines: ['[C]Happy | [G7]days', '[G7]are | [C]here'] }`
---
const bars = readSong(songById(input)).flatMap(l => l.bars || []);
table(bars.map((b, i) => [i, b.parts.map(p => p.text).join('').trim(), b.chords.map(c => (c.name || 'silence') + (c.beat ? ' on beat ' + (c.beat + 1) : '')).join(', then ')]), ['Bar', 'Words', 'Chords']);
```

Which songs can you play with the chords you know?

```try
id: playable
title: Songs for the chords you know
kind: rules
pull: SONGS
inputs: C F G7 = ['C','F','G7'] | and C7 = ['C','F','G7','C7'] | and D7 = ['C','F','G7','C7','D7'] | only C = ['C']
ideas: Put in your own chords
---
table(SONGS.map(s => { const need = songChords(s).filter(c => !input.includes(c)); return [s.title, need.length ? 'needs ' + need.join(', ') : '✓ yes']; }), ['Song', 'Can I play it?']);
```

## Adding a song

It must be in the public domain: published before 1929. Put it in its group's file with a new `id`. Say each bar aloud while you tap the beat to be sure the bars are right. If you can't check the timing, add `free: true` and leave out the bars: the page then shows words and chords with no beat, as [[data/0044-songs-hawaiian.js|*Hawaiʻi Aloha*]] does.

**These arrangements should be checked by ear.** The bars and chords of *Aloha ʻOe* were checked against published charts. The others are standard arrangements written for the app.
