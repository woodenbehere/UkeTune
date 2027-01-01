---
title: Testing the ears
summary: Made-up plucks of known pitch, and what the tuner must say about them.
---
@@ ^
Loads only the files it needs (the tunings, notes, pitch detector and judge) into a sandbox, so no browser is needed.

@@ "const shapes = {"
Three kinds of tone: a full one, one with the **deepest tone almost missing**, as a phone hears a low string, and one that's nearly pure.

@@ "const notes ="
Every string of every tuning, seven distances off pitch, loud and very soft, at three recording speeds (16,000 is what some Bluetooth headsets use), each five times with noise added. The middle reading must be within 1 cent; the worst is 0.38.

@@ "const noise ="
Plain noise and silence must give no note at all.

@@ "const std ="
**The advice**: each string flat, sharp, in tune, and in tune at a concert pitch of 432; then the cases where wrong advice could snap a string ([[which-way-to-turn|Which way to turn]]).
