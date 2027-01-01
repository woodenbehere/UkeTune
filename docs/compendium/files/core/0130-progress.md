---
title: Progress
summary: Lessons, chords, songs and days; the streak; the achievements.
shots: 390-light-learn-after
---
See [[saved-progress|Saved progress]].

@@ ^
@@ PROGRESS_KEY
@@ progress
The whole record. It starts empty and is added to below.

@@ ALL_LESSONS
Every lesson in one list, in the order of the course.

@@ dayName
Today's date **where the phone is**. The usual shortcut, `toISOString`, gives the date in London, and would move an evening's practice in America to the next day.

@@ dayBefore
These two work at noon, so the day the clocks change can't cause a slip.

@@ goodDay
Is this a real date that has come? The pattern checks how it looks. Going a day on and a day back catches dates that don't exist: 30 February comes back as 2 March. One day ahead of today is allowed, because flying west after practicing puts the phone's date back, and that day shouldn't be lost.

@@ addProgress
Used for the phone's own record and for backups. `dates` copies dated entries that it recognises, keeping the earlier date. Songs keep the higher count. The days of both are joined, without repeats, in order.

@@ "try {"
Reads the saved record as the app starts.

@@ saveProgress
@@ streak
Starts at today if it's been practiced, otherwise at yesterday, and walks back.

@@ bestStreak
The longest run ever, for the achievements, so one that's been earned isn't lost when a run ends.

@@ count
@@ ACHIEVEMENTS
Twelve, each with a name, what to do, and a function that says whether it's been done. Nothing is stored: they're always worked out from the record, so restoring a backup brings them back.

@@ practiced
Called whenever something has been played. It makes the change it's given, counts the day, saves, and compares the achievements before and after to announce new ones. `countDay` is false when a lesson's playing steps were all skipped.

