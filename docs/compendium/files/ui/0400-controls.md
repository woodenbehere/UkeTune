---
title: The tuner's controls
summary: Start, stop, hear, tuning and concert pitch.
shots: 390-light-d-tuning-tips
---
@@ ^
@@ "$('startBtn').onclick = startMic;"
The whole sound hole is the start button.

@@ "$('stopBtn').onclick = () => {"
@@ "$('hearBtn').onclick = () => {"
Plays the chosen string, all four, or an A for *Any note*. The same button stops them.

@@ freshStart
After a change of tuning or concert pitch nothing that was ticked is in tune any more.

@@ "$('tuning').innerHTML = TUNINGS.map("
The menu, with each tuning's notes.

@@ "$('tuning').value = settings.tuning;"
@@ useTuning
Also used by a lesson's **Use standard tuning** button.

@@ "$('tuning').onchange = () => useTuning($('tuning').value);"
@@ setA4
@@ drawA4
**Reset** appears only when it isn't 440.

@@ "$('a4Down').onclick = () => setA4(settings.a4 - 1);"
@@ "$('a4Up').onclick = () => setA4(settings.a4 + 1);"
@@ "$('a4Reset').onclick = () => setA4(440);"
