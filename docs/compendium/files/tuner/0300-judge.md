---
title: Judging a pitch
summary: Which string, how far off, and what to say.
---
[[which-way-to-turn|Which way to turn]] has a live table of its answers. It only does sums, and touches nothing on the page, so it can be tested.

@@ ^
@@ IN_TUNE
5 cents is about as fine as most ears can tell on a plucked string.

@@ judge
Finds the note to compare with: the nearest of all for *Any note*, the chosen string, or the nearest string.

@@ judge / // A whole octave out
The first refusal: an octave out, either way.

@@ judge / if (strings.length && chosen < 0 && size > FAR)
The second: too far from every string, and none chosen. Notes 54 to 56, on a tuning with a high G and a C, are probably a low G string.

@@ judge / if (size <= IN_TUNE)
In tune, or the side and the size in words.
