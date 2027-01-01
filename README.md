# UkeTune

A ukulele tuner, chord chart, beginner course and songbook that listens through the phone's microphone.
Open it at <https://woodenbehere.github.io/UkeTune/> and install it from there; it works offline after the first visit.

- **Pluck any string** and it works out which one, or tap a string's name to tune only that one.
- **Tighten, Loosen or In tune** (within 5 cents), with a needle, and a tick for each finished string.
- **Tunings**: standard, low G, baritone, D, half step down, or any note.
- **Hear the notes** to tune by ear. Concert pitch can be set from 415 to 466 Hz.
- **Chords**: 12 roots, 16 kinds, up to five places on the neck, for the chosen tuning. Hear a chord strummed or plucked, or pluck yours and have each string checked. Pictures can be flipped for left-handed players.
- **Lessons**: 22 for a complete beginner, with listening steps and strum-alongs that keep the beat.
- **Songs**: 14 public-domain folk songs, hymns, carols and Hawaiian songs. All but one play along, bar by bar.
- Days in a row, achievements and a backup file.
- The sound never leaves the phone.

## Working on it

`index.html` is built from `src/`: never edit it by hand. CODEMAP.md lists every file and function.

| Folder | What's in it |
| --- | --- |
| `src/js/data` | The tunings, chords, lessons and songs: add to them here (the format is at the top of each file) |
| `src/js/core` | Saved settings and progress; the arithmetic of notes and chords |
| `src/js/listen` | Finding the pitch, the microphone, the reference notes, checking the right notes were played |
| `src/js/tuner` | Which string and which way to turn, the drawing, the listening loop |
| `src/js/practice` | Shared: the beat, chord pictures, the listening box, the strum-along box |
| `src/js/chords`, `learn`, `songs` | The three pages |
| `src/js/ui`, `src/js/app` | Buttons, light and dark; pages and addresses, install, start-up |
| `src/css` | The look |

```
node tools/build.mjs        build index.html (--dev for readable, --check to compare)
node tools/version.mjs      next version, and build
node tools/pitch-test.mjs   check the pitch detector against made-up plucks
node tools/music-test.mjs   check every chord, song and lesson, and the listening box
node tools/smoke.mjs        open the app in Chrome, with a pretend microphone
node tools/codemap.mjs      update CODEMAP.md
npx eslint src/js           lint
```

### In VS Code

Open the folder, and accept the recommended extensions (Prettier and ESLint). Then:

- **Terminal > Run Build Task** (Ctrl+Shift+B) builds `index.html`. **Terminal > Run Task** has the rest: serve the app, test, lint, next version.
- **CODEMAP.md** in preview links to every function. Ctrl+T finds one by name; F12 goes to where it's defined, in any file.
- `src/types/app.d.ts` describes a tuning, chord, lesson, song and the saved data, so hovering and autocomplete know them.
- `index.html`, the compendium and CODEMAP.md are built, so they open read-only and stay out of searches.

## Code Compendium

Every line of the code is explained at <https://woodenbehere.github.io/UkeTune/compendium/>, with live examples. It installs as its own app. The explanations are in `docs/compendium/`.

The typeface is Bricolage Grotesque (SIL Open Font License, `fonts/LICENSE.txt`).
