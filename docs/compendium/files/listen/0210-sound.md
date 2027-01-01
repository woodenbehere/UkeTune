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
Books each note on the sound clock, `step` seconds apart. **Hear all four** uses 1.1; a chord uses 0.28, so its notes ring together, at less than half the loudness because they add up.

@@ stopNotes
@@ playingString
Which string is sounding, from the clock. It also clears `playing` when the last note ends, and the app starts listening again.
