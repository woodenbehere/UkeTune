# UkeTune — working notes

The app's source is `src/` (see CODEMAP.md). `index.html` is built from it; **never edit index.html by hand**: CI fails while they disagree.

- Never change a published tuning `id` in `src/js/data/0010-tunings.js`: phones remember the chosen one by it.
- Saved data: `uketune_v1` (tuning, a4) and `uketune_theme`. Keep old settings working.
- The microphone needs https (or localhost), so there is no standalone copy to send.
- The app must not listen while it plays a note, and must release the microphone when hidden.
- Wrong advice can snap a string: keep judge()'s "lost" answers for pitches far from every string, and an octave out.

## Releasing a change

1. Fetch the latest `main` first: other chats push to this repo.
2. Edit `src/`. New files: `src/js/<folder>/NNNN-name.js`, starting with a one-line `/* title */` comment.
3. `node tools/version.mjs` bumps `VERSION` in `sw.js` and rebuilds; the footer follows.
4. `node tools/codemap.mjs`, `npx eslint src/js`, `node tools/build.mjs --check`, `node tools/pitch-test.mjs`, `node tools/smoke.mjs` must all pass. Then look at the screenshots in `smoke-out/`.
5. Add a section to `CHANGELOG.md`, commit, and push to `main`.
