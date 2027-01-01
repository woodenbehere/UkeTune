---
title: The smoke test
summary: Uses the whole app in Chrome, with a made-up sound in place of the microphone.
---
See [[build-and-tools|The build and the tools]]; the screenshots in this book come from it.

@@ ^
Finds Playwright and Chrome, and makes the screenshots folder.

@@ "/* the pretend microphone"
**The pretend microphone.** Writes a sound file: a G 30 cents flat, a C in tune, an E 28 cents sharp and an A, over and over. Chrome can be told to hear a file instead of a microphone, so the test covers everything from the microphone to the words on the screen.

@@ "/* a tiny static server"
A small web server for the repo, so the app loads over `http://localhost`, where the microphone and service worker are allowed.

@@ "const launch = mic =>"
Starts Chrome with the sound file, or without one for the last test. Any script error or console error is recorded as a problem.

@@ "const browser = await launch(true);"
For each width (344, 390, 884) and each theme: a fresh browser. `step` runs one check and notes what failed instead of stopping; `shot` takes a picture; `until` waits for a note and a verdict together.

@@ "await step('footer version'"
The footer's version, and no sideways scrolling.

@@ "await step('listening'"
The tuner must say **Tighten** for the G, **In tune** for the C and **Loosen** for the E, and tick only the C. Then, with A chosen, it must stay on A whatever it hears.

@@ "await step('reference notes'"
The notes the app plays are themselves measured by the pitch detector: within 1 cent.

@@ "await step('stop'"
Stopping must really let go of the microphone. Then the tuning and concert pitch must survive a reload.

@@ "await step('the tuner rests"
With the microphone off, nothing on the tuner's page may change for half a second, and tapping a string must wake it. Then the status bar's colours are checked for each theme.

@@ "/* chords, lessons and songs */"
**The Chords page**: root, kind, next place, left-handed, strum, pluck, check. A strum must sweep the four strings in under a tenth of a second and not be loud enough to crackle. Turning on left-handed must flip the tuner's bridge, with G on the right, and turning it off must flip it back. Leaving the tuner must have turned the microphone off.

@@ "await step('learn'"
Steps through six lessons, with a picture of every step.

@@ "await step('skipping what there is"
Skipping a chord lesson's listening step must finish the lesson but not count the day. Then a backup must bring back a song, the tuning and concert pitch.

@@ "await step('a listening step'"
Passes the open-strings check with the pretend microphone, and looks for the lesson and the day in the saved progress.

@@ "await step('a strum-along, to the end'"
At the fastest speed, to save time. The step must then count as passed.

@@ "await step('a song, to the end'"
During *Jingle Bells* the bar being played must be in sight, leaving must stop the beat, and a changed speed and strum must be there on coming back. *Row, Row, Row Your Boat* is played to the end and must still be recorded after a reload.

@@ "/* and when the microphone is refused */"
A refused microphone must give a helpful message. Last, the server is shut down and the page reloaded: the app must open offline.
