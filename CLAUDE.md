# UkeTune — working notes

The app's source is `src/` (see CODEMAP.md). `index.html` is built from it; **never edit index.html by hand**: CI fails while they disagree.

- Never change a published tuning `id` in `src/js/data/0010-tunings.js`: phones remember the chosen one by it.
- Lessons are one file per unit and songs one file per group; `src/types/app.d.ts` describes their shapes. Keep it in step when a field is added.
- Never change a published lesson or song `id`: progress is saved under it.
- Saved data: `uketune_v1` (tuning, a4, lefty), `uketune_progress_v1` (lessons, chords, songs, days), `uketune_speeds` (each song's last speed and strum), `uketune_backing` and `uketune_theme`. Keep old data working; restoring a backup only ever adds.
- Songs must be in the public domain (published before 1929). Mark one `free` if its bar timing hasn't been checked.
- A page that starts the microphone, notes or the beat must be let go by `closeBusy()`; `eachFrame` is the open page's turn on every frame.
- Lessons must teach a chord before a song in the course uses it.
- The microphone needs https (or localhost), so there is no standalone copy to send.
- The app must not listen while it plays a note, and must release the microphone when hidden.
- Wrong advice can snap a string: keep judge()'s "lost" answers for pitches far from every string, and an octave out.

## Releasing a change

1. Fetch the latest `main` first: other chats push to this repo.
2. Edit `src/`. New files: `src/js/<folder>/NNNN-name.js`, starting with a one-line `/* title */` comment.
3. `node tools/version.mjs` bumps `VERSION` in `sw.js` and rebuilds; the footer follows.
4. `node tools/codemap.mjs`, `npx eslint src/js`, `node tools/build.mjs --check`, `node tools/pitch-test.mjs`, `node tools/music-test.mjs`, `node tools/smoke.mjs` must all pass. Then look at the screenshots in `smoke-out/`.
5. **Update the Code Compendium** (`compendium/`, explanations in `docs/compendium/`). It must match every change:
   - `node tools/compendium.mjs --status` lists files with no explanation and explanations whose code changed.
   - Re-read each stale block's code, rewrite the explanation where it's no longer true, then `node tools/compendium.mjs --accept=<path>`. Never accept without re-reading.
   - New files get a new explanation file (and a place in `docs/compendium/book.json` if they're in a new folder); a removed function's block is removed.
   - Chapters and live examples that describe changed behaviour are updated too; `node tools/try-check.js` runs them all.
   - Fixed items come off `docs/compendium/issues.md`; new findings go on.
   - Screenshots: `node tools/smoke.mjs --out=/tmp/smk`, then `python3 tools/compendium-shots.py /tmp/smk`.
   - `node tools/compendium.mjs` to rebuild; `--check` must pass (CI runs it).
6. Add a section to `CHANGELOG.md`, commit, and push to `main`.
