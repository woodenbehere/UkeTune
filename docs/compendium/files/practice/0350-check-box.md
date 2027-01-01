---
title: The listening box
summary: Shows the notes to pluck, listens, and says what it heard.
shots: 390-light-listening
---
@@ ^
@@ eachFrame
What the open page does on every frame. [[closeBusy]] clears it.

@@ checkNotes
Turns string and fret into everything the box and the checker need. Only string 4 may sound in another octave, for a low G.

@@ checkWords
The one line of advice, most important first: done, permission, trouble, not started, then the note to pluck, or what was wrong with the last one. Hearing the open string while waiting for a fretted one means it wasn't pressed hard enough.

@@ openCheck
Builds the box: a card for each note, the advice, and one button that starts, stops or starts again.

@@ openCheck / eachFrame = now =>
Hands the sound to the checker about 25 times a second. When it's done, the microphone is let go and `onPass` runs once. The page is touched only if something changed (`key`), so a screen reader isn't told the same thing over and over.

@@ chordCheckNotes
The same for a chord, with its notes spelled as in the chord.

@@ passChord
Remembers the date a chord was first played clean.
