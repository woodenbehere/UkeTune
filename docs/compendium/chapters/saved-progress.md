---
title: Saved progress
summary: What's kept on the phone, days in a row, and a backup that can't lose anything.
---
!shot 390-light-learn-after | The Learn page after some practice

Everything is kept in the browser's own storage on the phone.

| Key | What's in it |
|---|---|
| `uketune_v1` | The tuning, concert pitch, left-handed ([[settings]]) |
| `uketune_progress_v1` | Finished lessons, clean chords, songs played, days practiced ([[progress]]) |
| `uketune_speeds` | The last speed and strum used for each song ([[speeds]]) |
| `uketune_backing` | Whether strum-alongs play the chords |
| `uketune_theme` | Auto, light or dark |

All the Parden Web Apps share one web address, and so one storage. That's why every key starts with the app's name.

## Days in a row

A day counts when you finish a lesson, a strum-along, a song or a listening check ([[practiced]]), or a lesson that's only reading. Skipping every playing step finishes the lesson but doesn't count the day. The run is counted back from today. If you haven't practiced yet today, it's counted from yesterday, so the number doesn't drop to nothing every morning ([[streak]]).

```try
id: streak
title: Counting the days
kind: logic
show: streak, bestStreak
pull: progress
inputs: Practiced today = '2027-01-08' | Not yet today = '2027-01-09' | Missed a day = '2027-01-10'
ideas: Fill the gap: add `'2027-01-05'` to the list | Try around a leap day or a clock change
---
progress.days = ['2027-01-02', '2027-01-03', '2027-01-04', '2027-01-06', '2027-01-07', '2027-01-08'];
print(`If today is ${input}: ${streak(input)} in a row. Best ever: ${bestStreak()}.`);
```

## Backups only add

Restoring runs the file through [[addProgress]], the same function that reads the phone's own record. It keeps the earliest date for each lesson, the higher count for each song, and every day from both. So an old backup can't undo anything, and there's no need to ask "are you sure?". Dates that don't exist or haven't come are refused ([[goodDay]]). Anything it doesn't recognise is left out, so a damaged or tampered file can't put strange text on the page.

A backup also holds the tuning, concert pitch and left-handed choice. They're used only where the phone still has the standard ones ([[addSettings]]), which is what you want on a new phone.
