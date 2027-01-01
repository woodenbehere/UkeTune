---
title: How the code is laid out
summary: Small numbered files, one shared scope, and the order they run in.
---
Everything is in `src/`. The app the phone runs, `index.html`, is built from it and never edited by hand.

| Folder | What's in it |
|---|---|
| [[data]] | The words: tunings, kinds of chord, lessons, songs |
| [[core]] | Settings, progress, and the arithmetic of notes and chords |
| [[listen]] | Sound in and out: pitch, microphone, reference notes, the note checker |
| [[tuner]] | The Tune tab |
| [[practice]] | Shared: the beat, chord pictures, the two practice boxes |
| [[chords]], [[learn]], [[songs]] | The other three tabs |
| [[ui]], [[app]] | Buttons, theme, toast; pages, install, start-up |

## Numbers are the order

Each file is `NNNN-name.js`. The build joins them in number order, across all folders, into one script with **one shared scope**: a function in one file can be used in any other without importing it.

Functions may be used before the file that defines them, because by the time anyone taps anything every file has run. Code that runs at once must come after everything it uses. That's why the data is first and [[app/0510-start-up.js]] is last, and why [[data/0030-lessons.js]] makes the empty [[LESSONS]] list before the unit files add to it.

## Adding a file

Give it a free number in the right place and a first line like `/* What this file is */`. That line becomes its title in CODEMAP.md and here.
