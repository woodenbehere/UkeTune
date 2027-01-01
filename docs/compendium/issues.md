Found while reading every line for this book. None of them stops the app working.

## [medium] [Correctness] A tuning with different distances between strings would show wrong chords
[[chordShapes]] looks only at string 1 to decide how far to move the shapes, because all six tunings keep the same distances between strings. Someone adding, say, G C E G to [[TUNINGS]] would get chord pictures that are simply wrong, with no warning.

**Fix:** work the shapes out on the chosen tuning's own strings instead of on [[OPEN_STRINGS]], or have `tools/music-test.mjs` name the problem (it does fail today, but with hundreds of lines).

## [medium] [Lessons] A lesson can be finished without playing anything
**Finish without it** marks the lesson done and counts a practice day ([[drawLesson]]). That's friendly when the microphone won't work, but the streak then means "opened" and not "played".

**Fix:** still finish the lesson, but count the day only if at least one listening, strumming or song step was completed. Reading-only lessons would count as they do now.

## [medium] [Music] The songs need an ear
The bars and chords of every song except *Aloha ʻOe* are standard arrangements written for the app, not copied from a checked chart. A test makes sure each one has whole four-bar phrases, which can't tell whether a chord change feels right.

**Fix:** play each through once and correct the lines in `src/js/data/0041` to `0044`.

## [low] [Battery] The tuner redraws sixty times a second even when idle
[[drawTuner]] runs on every frame while the Tune tab is open, including before the microphone is on, and sets every tick, string and button each time.

**Fix:** when the microphone is off and nothing is playing, draw once and stop until something changes.

## [low] [Saved data] A backup leaves out the settings
[[saveBackup]] holds progress only. On a new phone, the tuning, concert pitch and left-handed choice have to be set again.

**Fix:** put [[settings]] in the file too, and use them when restoring only if the phone still has the standard ones.

## [low] [Saved data] A made-up date in a backup is accepted
[[DAY]] checks that a date looks like `2027-01-08`, not that it exists or has happened. A file edited by hand could add future days and win the streak achievements.

**Fix:** in [[addProgress]], also skip days after today.

## [low] [Look] The status bar doesn't follow the theme button
The two `theme-color` lines in the page follow the phone's own setting. Choosing **Dark** on a phone in light mode leaves a light bar above a dark page.

**Fix:** have [[applyTheme]] set the colour as well.

## [low] [Left-handed] Only the chord pictures flip
The tuner's bridge still shows G on the left, and the lessons describe the left hand on the neck.

**Fix:** reverse the bridge and the strings when `settings.lefty` is on, and say "fretting hand" and "strumming hand" in the lessons.

## [low] [Practice] The speed you choose isn't remembered
Each time a song is opened it starts at its own speed and strum.

**Fix:** save the last speed for each song beside how often it's been played.
