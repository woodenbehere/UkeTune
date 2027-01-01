---
title: The strum-along box
summary: Chord now, chord next, the arrows, speed and strum.
shots: 390-light-strum
---
@@ ^
@@ PATTERNS
The strums offered for two, three and four beats in a bar. Each has two characters for every beat.

@@ SPEEDS_KEY
Each song's last speed and strum are kept on the phone. `SLOWEST` and `FASTEST` are the limits, in beats a minute.

@@ lastSpeed
What was saved for a song, if it still makes sense: a speed in range, and a strum that's offered for that many beats.

@@ saveSpeed
Called each time you change either one.

@@ plainBars
Lessons write their bars as `'C C F F'`.

@@ openStrum
Builds the box. Lessons show the bars as a row of names (`strip`), and songs offer a choice of strum (`pick`) and keep what you chose (`remember`). The first line takes the plan's own pattern and speed, then lays the remembered ones over them.

@@ openStrum / const speed = by =>
Speed goes from 40 to 160 in fours, and changes at once if the beat is running. `drawStrokes` writes the pattern as arrows with the count beneath: 1 & 2 &.

@@ openStrum / q('.slower').onclick
The buttons. Unticking **Hear the chords** silences what's ringing.

@@ openStrum / // the chords in the order they come
`flow` is every chord change in the piece.

@@ openStrum / eachFrame = () =>
Finds the chord now, and the next **different** one. Near the end of a repeat the next one is back at the start, unless this is the last time round. During the count-in it says *Get ready* and shows the first.

@@ openStrum / const key =
Redraws only what changed: the chord pictures when the chord changes, the lit arrow on every eighth note. `onBar` tells a song which bar to light.
