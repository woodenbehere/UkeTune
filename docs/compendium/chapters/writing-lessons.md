---
title: How lessons are written
summary: A lesson is a list of steps; most of a step is plain words.
---
!shot 390-light-lesson-chord-c-1 | A step with a chord to show

The course is five files, one for each unit, from [[data/0031-unit-getting-started.js]] on. A unit has lessons, a lesson has steps, and a step has a title `t`, paragraphs `p`, and at most one or two of these:

| In the step | What appears |
|---|---|
| `pic: 'tab'` | One of the three drawings in [[PICTURES]] |
| `chord: 'F'` | The chord, large, with **Strum** and **Pluck** |
| `check: { chord: 'F' }` | The listening box, string by string |
| `check: { notes: [[1, 0], [1, 2]] }` | The listening box for a tune: string (0 is G, 3 is A) and fret |
| `strum: { bars: 'C C F F', … }` | The strum-along box |
| `song: 'saints'` | A song, with its strum-along |
| `tuner: true` | A button to the tuner |

[[drawLesson]] draws whichever it finds. In VS Code, hover over `steps` or type inside one to see these names ([[src/types/app.d.ts]]).

## Adding a lesson

1. Copy a lesson in the right unit file and give it a new `id`. **Never change an `id` that's been released**: progress is saved under it.
2. Teach a chord before a strum or a song uses it. [[tools/music-test.mjs]] fails if you forget.
3. Build, and run **Test the music**.
