---
title: The strings and the bridge
summary: The four buttons, the swinging strings, and choosing one.
shots: 390-light-chosen
---
@@ ^
@@ STRING_X
The strings' places in the drawing. [[src/css/0030-strings-and-bridge.css]] puts the buttons at the same ones.

@@ chosen
@@ drawStrings
New tuning, new letters.

@@ drawBridge
Each button's look and its label for screen readers (“String 2, E, in tune”). Then the hint below. It reminds you to go round again when all four are done, because tightening one string bends the neck very slightly and loosens the others. `aria-pressed` shows a chosen string.

@@ swing
@@ still
Whether the phone is set to reduce motion. The song and chord pages use it too.

@@ drawSwing
A sounding string is drawn as a curve whose middle swings from side to side, wider when louder, and settles slowly. With reduced motion it only changes colour.

@@ choose
@@ "$('bridge').onclick = e => {"
Tap a string to tune only that one; tap it again, or **Any string**, to go back.

@@ "$('autoBtn').onclick = () => choose(-1);"
