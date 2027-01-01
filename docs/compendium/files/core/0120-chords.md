---
title: Working out chords
summary: Reading a chord's name, spelling its notes, and finding every way to hold it.
shots: 390-light-chords
---
The chapter [[working-out-chords|Working out chords]] has live examples of all of this.

@@ ^
@@ OPEN_STRINGS
The standard tuning, which most shapes are worked out on.

@@ readChord
Takes a name apart: a letter, perhaps ♯ or ♭, and the rest is the kind. Other names for the same root (D♭, G♯) are turned into the app's own. Anything it can't read gives `null`; [[addProgress]] uses that to refuse strange names in a backup.

@@ chordName
The reverse.

@@ spellChord
Each note gets its own letter, counted from the root's by `steps`. `bend` is how far the real pitch is from that letter's white key: 1 is a sharp, −1 a flat. Where the proper name would be a double sharp or flat, which would puzzle a beginner, it uses the plain one.

@@ fingering
Starts with the shapes whose fingers are fixed by custom. An all-open chord needs none.

@@ fingering / let barre = null
**The barre**: only if all four strings are pressed (an open string under the finger would be silenced) and the lowest fret is needed more than once.

@@ fingering / rest.sort
The other fingers go in order of fret. It first tries **reaching**: a note two frets further on gets a finger two further on. If that needs a fifth finger, it tries again with fingers side by side. If that fails too, a hand can't do it.

@@ shapeNames
The names to print under a chord picture, from its spelling.

@@ shapeCache
Each chord is worked out once for each set of open strings, because the Chords page shows sixteen at a time.

@@ shapesFor
`open` is the four open strings. `notes` are all the chord's notes and `need` those that can't be left out, as numbers from 0 to 11. `places` lists, for each string, the frets that give one of them.

@@ shapesFor / for (const a of places[0])
Every combination. The tests go from the quickest to the slowest: span, notes, hand. Then **effort** is added up. The weights were set by looking at the results, not taken from a book.

@@ shapesFor / found.sort((x, y)
First choice: the easiest, leaning toward the nut (`high * 0.9`), unless the everyday list has a better-known one. That list is for the standard strings, so it's used only with them.

@@ shapesFor / // then the easiest at each new place
Then up to four more, each higher up than the first, each starting at a different fret, and none sharing three strings with another, so they really are different. They're put in order up the neck and remembered.

@@ chordStrings
The chosen tuning's strings; standard for *Any note*.

@@ chordShapes
Shapes for a chord **on the chosen tuning**. If its strings are the same distances apart as the standard ones (`sameDistances`), the standard shapes are right under other names, so the shape is looked up `moved` half steps away. An octave up or down on a string doesn't change which chord it is, so low G counts as the same. Any other tuning has its own shapes worked out.

@@ shapeNotes
The note each string sounds, as numbers.

@@ namedShape
For lessons and songs, which use names: the first shape.
