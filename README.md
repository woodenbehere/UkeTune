# UkeTune

A ukulele tuner that listens through the phone's microphone and says which way to turn the peg.
Open it at <https://woodenbehere.github.io/UkeTune/> and install it from there; it works offline after the first visit.

- **Pluck any string** and it works out which one, or tap a string's name to tune only that one.
- **Tighten, Loosen or In tune** (within 5 cents), with a needle, and a tick for each finished string.
- **Tunings**: standard, low G, baritone, D, half step down, or any note.
- **Hear the notes** to tune by ear. Concert pitch can be set from 415 to 466 Hz.
- The sound never leaves the phone.

## Working on it

`index.html` is built from `src/`: never edit it by hand. CODEMAP.md lists every file and function.

| Folder | What's in it |
| --- | --- |
| `src/js/data` | The tunings: add one here |
| `src/js/core` | Saved settings; the arithmetic of notes and cents |
| `src/js/listen` | Finding the pitch, the microphone, the reference notes |
| `src/js/tuner` | Which string and which way to turn, the drawing, the listening loop |
| `src/js/ui`, `src/js/app` | Buttons, light and dark; install and start-up |
| `src/css` | The look |

```
node tools/build.mjs        build index.html (--dev for readable, --check to compare)
node tools/version.mjs      next version, and build
node tools/pitch-test.mjs   check the pitch detector against made-up plucks
node tools/smoke.mjs        open the app in Chrome, with a pretend microphone
node tools/codemap.mjs      update CODEMAP.md
npx eslint src/js           lint
```

The typeface is Bricolage Grotesque (SIL Open Font License, `fonts/LICENSE.txt`).
