---
title: Testing the music
summary: Every chord shape, song and lesson, and the listening box.
---
@@ ^
Loads the data, the sums and a few functions from the pages into a sandbox, with just enough of a pretend browser for them to load.

@@ "/* chords */"
**Every shape in every tuning** (5,296): one made-up tuning, G C E G, is added for this, to be sure the chords follow the strings. Each shape must sound only notes of its chord, miss none that it needs, put a finger on every pressed string and none on an open one, use no finger twice except for a barre, cross no fingers, and span no more than four frets. Then each everyday shape must come first, and six chords must be spelled properly.

@@ "/* songs and lessons */"
No id used twice; every strum pattern fits its bar; every chord exists; no chord change after the end of a bar; and each song has a whole number of four-bar phrases, which catches a missing bar. **`taught`** walks through the course in order, to be sure no song or strum uses a chord that hasn't been shown yet.

@@ "/* the listening box"
**`play`** makes the sound of notes plucked one after another, each ringing on under the next, with room noise and, if asked, a thin microphone. **`listenTo`** feeds it to [[makeChecker]] as the phone would. Seventeen chords must pass both ways. Then every string of every one is played one and two frets off, and the checker must stop there.

@@ "const ode ="
*Ode to Joy*, with its repeated notes; one pluck must not count as two; a low G must pass for a high one; and an open string must be noticed.

@@ "/* days in a row, and backups */"
Counting days across a new year, and a backup with nonsense in it: what's good is added, nothing is taken away, and nothing strange gets in. Dates that don't exist or haven't come are refused, except one day ahead. Settings that make no sense are refused, and a second backup can't replace what the first filled in.
