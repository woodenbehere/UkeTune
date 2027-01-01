---
title: The lesson page
summary: One step at a time, with whatever the step asks for.
shots: 390-light-lesson-chord-c-1, 390-light-lesson-finished
---
@@ ^
@@ drawLesson
`at` is the step. It isn't in the address, so the back button leaves the lesson instead of going back a step.

@@ drawLesson / const plays =
The lessons are written for G C E A. If another tuning is chosen, steps that play say so and offer to change it.

@@ drawLesson / view.innerHTML = `<a class="back"
Each part appears only if the step has it: see the table in [[writing-lessons|How lessons are written]].

@@ drawLesson / const mark = passed =>
The button at the bottom says **Skip this step** until a listening, strumming or song step is passed. Nothing is ever locked: a microphone may not work, and some players only want to read.

@@ drawLesson / if (c)
Opens the box the step needs, and marks the step when it's passed.

@@ drawLesson / const go = by =>
To another step: back to the top, with the focus on the new title so a screen reader reads it.

@@ drawLesson / const finish = () =>
Records the lesson, then offers the next one. The day counts as practice if something was played. Passing a playing step has already counted it, so here it's counted only for a lesson that's all reading (`onlyReading`). If everything was skipped, the page says how to count today.

