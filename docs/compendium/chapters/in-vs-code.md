---
title: Working in VS Code
summary: Finding your way, one-click tasks, and hover help for the data.
---
Open the repo's folder and accept the two recommended extensions, Prettier (formats on save) and ESLint (underlines mistakes).

## Finding code

| Press | To |
|---|---|
| Ctrl+T | Find a function by name, in any file |
| F12 | Go to where the name under the cursor is defined |
| Shift+F12 | See everywhere it's used |
| Ctrl+P | Open a file by name: `judge`, `carols` |

`jsconfig.json` tells VS Code that the files share one scope, so F12 works across files with nothing imported. **CODEMAP.md** in preview is a linked list of every file and function.

## Hover help

[[src/types/app.d.ts]] describes a tuning, a chord shape, a lesson step, a song and the saved data. Lines like `/** @type {Song[]} */` connect them to the code, so typing `song.` offers the right names. The build ignores all of it.

## One-click tasks

**Terminal > Run Task** has:

- **Build index.html** (also Ctrl+Shift+B), and **Serve locally** to try it at `localhost:8765`, where the microphone is allowed
- **Lint**, **Test the music**, **Smoke test in Chrome**, or **Check everything before a push**
- **Update the code map**, **Next version**, **Rebuild the Code Compendium** and **Compendium: what needs review**

## Read-only files

`index.html`, this book's page and CODEMAP.md are built, so they open read-only and are left out of searches. If a change seems to do nothing, check you edited `src/` and ran the build.
