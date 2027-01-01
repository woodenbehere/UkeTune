---
title: Notes and cents
summary: A note is a whole number; a cent is a hundredth of the step to the next one.
---
The app keeps every note as a **MIDI number**: middle C is 60 and each half step adds one. The open strings of a standard ukulele are 67, 60, 64 and 69. Fretting a string adds the fret's number, so the A string (69) at the third fret is 72, a C.

Numbers make the rest easy:

- The **name** repeats every 12 ([[noteName]]).
- The **frequency** doubles every 12 ([[noteFreq]]), starting from A, 69, at 440 Hz or whatever *Concert pitch* is set to.
- Going back from a measured frequency gives a number with a fraction ([[freqToMidi]]). 68.9 is an A that is a tenth of a half step flat. Times 100, that's **10 cents** ([[centsFrom]]).

Cents are used rather than Hz because ears hear in ratios. Ten cents sounds equally off on every string, while 2 Hz is a lot on a low string and little on a high one.

```try
id: notes-table
title: The open strings of every tuning
kind: logic
show: noteFreq, freqToMidi, centsFrom
pull: TUNINGS
inputs: 440 Hz = 440 | 432 Hz = 432 | 466 Hz = 466
ideas: How far is a 2 Hz error in cents? Add `print(centsFrom(noteFreq(60, 440) + 2, 60, 440))` and then try 72 for both 60s
---
table(
  TUNINGS.filter(t => t.strings.length).map(t => [t.name, ...t.strings.map(m => `${noteName(m)}${noteOctave(m)} ${noteFreq(m, input).toFixed(1)}`)]),
  ['Tuning', 'String 4', 'String 3', 'String 2', 'String 1']
);
```
