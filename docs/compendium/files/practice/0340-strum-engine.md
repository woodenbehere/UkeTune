---
title: The clock behind the beat
summary: Books clicks and strums on the sound clock, and tells the screen where it is.
---
[[keeping-the-beat|Keeping the beat]] explains why it's done this way.

@@ ^
@@ beat
Everything about the run in progress, or nothing. Only one can run at a time.

@@ SOUND_KEY
@@ backing
Whether strum-alongs play the chords. Remembered.

@@ "try {"
@@ buffers
Notes already built, by frequency: a song uses a dozen at most.

@@ startBeat
`step` counts eighth notes and starts below zero, so the first bar is step 0 and the count-in is everything before. All the sound goes through one volume control, `out`.

@@ stopBeat
Turns `out` down over a few hundredths of a second, so it doesn't click, and then disconnects it, along with any notes still booked.

@@ chordAt
The chord at a place in the bar: the last one that has started.

@@ fillBeat
Books everything due in the next 0.18 seconds: a click on each beat, and a strum if the pattern has one there. Reading `bpm` and `pattern` each time is what lets you change them while it plays. One step is logged past the end, to mark it.

@@ click
A very short tone: higher and louder on the first beat, louder in the count-in.

@@ hush
Fades out one string, or all of them.

@@ pluckBuffer
@@ strumAt
The strings in order, 11 thousandths of a second apart, quieter for an up-strum. Each is silenced just before it's struck again.

@@ beatNow
Drops log entries whose successor has already sounded; what's left first is happening now. At the end it stops the run **before** calling `onEnd`, so that's free to start another.
