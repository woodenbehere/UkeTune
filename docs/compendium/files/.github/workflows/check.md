---
title: The check on every push
summary: What GitHub runs each time the code is pushed.
---
@@ ^
On every push to `main`, GitHub starts a fresh Linux machine, installs Node and the tools at exact versions, and runs, in order: the build check, the pitch test, the music test, the compendium check, the linter, the smoke test, and every live example. The smoke test's screenshots are kept for two weeks, to look at if something failed. A failure shows as a red ✗ beside the commit. The smoke test waits for real sounds to play, so a run takes about ten minutes.
