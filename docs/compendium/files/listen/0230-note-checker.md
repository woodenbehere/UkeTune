---
title: Checking the notes played
summary: Two ways to recognise the right note, and a way to name the wrong one.
---
[[checking-your-playing|Checking your playing]] explains the idea and lets you play wrong notes at it.

@@ ^
@@ LOW_NOTE
The range of notes measured, and how close counts as right. 45 cents is generous: this checks fingers, not tuning.

@@ hann
@@ strengthAt
How much of one frequency is in the sound. Fading the ends in and out (a *Hann window*) stops a strong note leaking into its neighbours' measurements.

@@ makeChecker
Keeps the place in the list and a short memory: recent measurements (`past`), good readings in a row (`hits`, `grows`), the softest it's been since the last pass (`floor`), and a wrong note seen several times (`odd`).

@@ makeChecker / const pass = loud
On to the next note. If it's the same note again, `ready` is false until a new pluck is heard.

@@ makeChecker / c.hear = (wave, rate, now)
Called about 25 times a second. A jump of a third in loudness is a new pluck. In silence, forget.

@@ makeChecker / const freq = findPitch
**First way**: the pitch detector, on the newest half of the sound. `octaves` allows an octave either way, for string 4 only.

@@ makeChecker / const now0 = freqs.map
**Second way**: measure every note, and compare with 200 to 450 thousandths of a second ago. The wanted note must have at least doubled, risen clearly more than the half steps beside it, be one of the biggest rises, and not be explained by a note 12 or 19 half steps lower, whose overtones land on it.

@@ makeChecker / grows = grew
Three in a row, either way, passes.

@@ makeChecker / // a steady note that is neither
Eight readings of the same wrong note, and not the last right one still ringing: report it.
