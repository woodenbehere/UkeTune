---
title: The shapes of the data
summary: Describes tunings, chords, lessons, songs and saved data, for hover help in VS Code.
---
Only VS Code reads this. See [[in-vs-code|Working in VS Code]].

@@ ^
**`Tuning`**: an entry in [[TUNINGS]].

@@ "interface ChordKind {"
**`ChordKind`**: an entry in [[CHORD_KINDS]]. **`Shape`**: a way to hold a chord, as made by [[shapesFor]].

@@ "interface StrumPlan {"
**`StrumPlan`**, **`Step`**, **`Lesson`**, **`Unit`**: the course, explained in [[writing-lessons|How lessons are written]]. `'parts' | 'tab' | 'fingers'` means exactly one of those words, so VS Code offers all three.

@@ "interface Song {"
**`Song`**: see [[writing-songs|How songs are written]].

@@ "/** Saved as uketune_v1 */"
**`Settings`** and **`Progress`**: what's kept on the phone. See [[saved-progress|Saved progress]].
