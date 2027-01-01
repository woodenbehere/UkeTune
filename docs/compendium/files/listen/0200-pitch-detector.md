---
title: Finding the pitch
summary: The YIN method, in fifty lines.
---
[[hearing-a-note|Hearing a note]] shows how it works, with pictures.

@@ ^
@@ PITCH_MIN
65 Hz is well below any string here, even a slack one, and 1,200 is above any fret. `QUIET` ignores room noise, and `MATCH` is how good a match must be to count.

@@ mismatch
Kept between calls, so the phone isn't given a new row of numbers to clear up 25 times a second.

@@ loudness
The usual measure of loudness: square every sample, average, square root.

@@ findPitch
Silence has no pitch. `longest` and `shortest` are the shifts to try, from the lowest and highest pitch. `span` is how much of the wave is compared.

@@ findPitch / for (let lag = 1; lag <= longest + 1
For each shift, add up the squared differences. This double loop is nearly all the work: about a million and a half small steps.

@@ findPitch / // compare each shift
`running` is the total so far, so `d[lag] * lag / running` compares this shift with the average of the shorter ones. The first shift good enough, followed down to the bottom of its dip, is the answer. Every shift is added to `running`, even those too short to be an answer.

@@ findPitch / // the true low point
Fits a curve through the lowest three points to find the bottom between samples.
