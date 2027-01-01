---
title: The strings and the bridge
summary: The four buttons, the swinging strings, and choosing one.
shots: 390-light-chosen
---
@@ ^
@@ STRING_X
The strings' places in the drawing. [[src/css/0030-strings-and-bridge.css]] puts the buttons at the same ones.

@@ chosen
Strings are always numbered from 0 (G) to 3 (A), here and everywhere.

@@ placeOf
Where a string is drawn. On a left-handed ukulele the order is reversed. Reversing twice gets back to the start, so the same sum also answers the opposite question: which string is at this place?

@@ drawStrings
New tuning, or left-handed turned on or off: new letters. Each button carries its string's number in `data-string`, so nothing else needs to know which way round they are.

@@ drawBridge
Each button's look and its label for screen readers (“String 2, E, in tune”). Then the hint below. It reminds you to go round again when all four are done, because tightening one string bends the neck very slightly and loosens the others. `aria-pressed` shows a chosen string.

@@ swing
@@ still
Whether the phone is set to reduce motion. The song and chord pages use it too.

@@ drawSwing
A sounding string is drawn as a curve whose middle swings from side to side, wider when louder, and settles slowly. With reduced motion it only changes colour. `at` is the line's place in the drawing and `i` the string there.

@@ choose
@@ "$('bridge').onclick = e => {"
Tap a string to tune only that one; tap it again, or **Any string**, to go back.

@@ "$('autoBtn').onclick = () => choose(-1);"
