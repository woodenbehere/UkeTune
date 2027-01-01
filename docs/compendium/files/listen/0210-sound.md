---
title: Sound out
summary: The plucked notes the app plays for you to match.
shots: 390-light-playing
---
@@ ^
@@ audio
The phone's sound system, made when it's first needed, and the notes playing now.

@@ NOTE_SECONDS
@@ wakeAudio
Browsers allow sound only after a tap, so this is called from button handlers. iPhones also put the sound to sleep now and then: `resume` wakes it.

@@ audioRole
A newer iPhone setting. Without it the ring switch would silence the app, and turning the microphone on would send sound to the ear speaker. Other phones don't have it, hence the `try`.

@@ pluckWave
Builds a note from eight exact overtones. Higher ones start softer and fade sooner, which is what makes a tone sound plucked. A very short rise and a gentle end avoid clicks. It's built by sums rather than recorded, so it's exactly in tune: the smoke test measures it.

@@ playNotes
Books each note on the sound clock, `step` seconds apart. **Hear all four** uses 1.1. The strings of a chord ring over each other and add up, so they're played softer, and softest in a strum, when all four start almost at once.

@@ STRUM_STEP
The two speeds for a chord. A strum's strings are 22 thousandths of a second apart: close enough to hear as one chord, far enough to hear the hand sweep down. That's a slower sweep than in the strum-alongs ([[strumAt]]), where it has to fit the beat.

@@ chordButtons
The **Strum** and **Pluck** buttons, used on the Chords page and in lessons.

@@ wireChordButtons
Makes the buttons in a page play a shape. If the microphone is listening, the sound is left set up for it.

@@ stopNotes
@@ playingString
Which string is sounding, from the clock. It also clears `playing` when the last note ends, and the app starts listening again.
