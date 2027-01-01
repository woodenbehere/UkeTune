---
title: Notes and cents
summary: Five one-line sums.
---
The ideas are in [[notes-and-cents|Notes and cents]].

@@ ^
@@ noteFreq
From a note number to a frequency: double every 12.

@@ freqToMidi
And back. `log2` undoes the doubling, and the answer has a fraction.

@@ noteName
The name, whatever the octave. The `+ 12) % 12` is there because `%` can give a negative answer in JavaScript.

@@ noteOctave
Middle C is C4, so the octave is one less than the number of twelves.

@@ centsFrom
How far a frequency is from a note: below zero is flat.
