---
title: Chord pictures and lesson drawings
summary: Drawn by code, so they fit any chord, size and theme.
shots: 390-light-lesson-parts-1
---
@@ ^
@@ chordPicture
Four strings, four frets. Shapes up to the fourth fret are drawn from the nut (the thick white line); higher ones start at their lowest fret, with its number beside it. `X` puts string 4 on the left, or on the right for a left-handed player. `words` describes the shape for a screen reader.

@@ chordPicture / if (shape.barre)
A barre is one long rounded bar. Then, for each string, a ring for open, or a dot with its finger's number. `small` leaves out the numbers; `names` adds the notes underneath.

@@ PICTURES
The three drawings in the lessons: the parts of a ukulele, an example of tab, and the back of the fretting hand. In the first, `tag` draws a line to a label on whichever side it's given. The hand is a left one, or its mirror image for a left-handed player; only the outline is mirrored, and each number is moved across by itself, or they'd read backwards.

