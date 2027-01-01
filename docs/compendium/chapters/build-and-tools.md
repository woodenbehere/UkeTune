---
title: The build and the tools
summary: How index.html is made, where the version lives, and the checks before a release.
---
The phone runs one ordinary web page, `index.html`. The build exists so the code can be kept in small readable files and still ship as that one page.

[[tools/build.mjs]] collects the numbered files, joins them, removes spaces and comments with esbuild (names are kept, so the browser console can still reach the app's functions), and fills in the template's three markers.

| Command | What it does |
|---|---|
| `node tools/build.mjs` | Write `index.html` |
| `node tools/build.mjs --dev` | The same, not shortened, for debugging |
| `node tools/build.mjs --check` | Fail if `index.html` doesn't match `src/` |
| `node tools/version.mjs` | Raise the version and rebuild |
| `node tools/codemap.mjs` | Refresh CODEMAP.md and the linter's list of names |

There is no standalone copy, as some sister apps have. Phones allow the microphone only on a secure web address, so a file opened from storage couldn't listen.

## One version number

It lives only in [[sw.js]], as the name of the offline cache. The build copies it to the footer. Because the cache's name changes with every release, installed apps pick up the new version.

## The checks

| Tool | What it checks |
|---|---|
| ESLint | Names that aren't defined, duplicate keys and other slips |
| [[tools/pitch-test.mjs]] | The pitch detector is within 1 cent on made-up plucks; the tuner's advice is right |
| [[tools/music-test.mjs]] | Every chord shape, song and lesson; the listening box, with strings ringing over each other |
| [[tools/smoke.mjs]] | The whole app in Chrome with a pretend microphone, at three widths, light and dark |
| [[tools/compendium.mjs]] `--check` | This book is up to date |
| [[tools/try-check.js]] | Every live example runs |

GitHub runs them all on every push ([[.github/workflows/check.yml]]).
