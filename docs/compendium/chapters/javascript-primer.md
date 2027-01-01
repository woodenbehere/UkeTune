---
title: A little JavaScript
summary: The few forms this code uses all the time, with lines from the app.
---
Enough to read the rest of the book.

| Form | Example from the app | What it means |
|---|---|---|
| Arrow function | `const noteFreq = (midi, a4) => a4 * Math.pow(2, (midi - 69) / 12)` | A function; the part after `=>` is its answer |
| Template string | `` `Tuning only the ${name} string.` `` | Text with values put in |
| `? :` | `low ? 'Tighten' : 'Loosen'` | If … then … otherwise |
| `&&` and `\|\|` | `mic.trouble \|\| 'Tap to start'` | `\|\|`: the first that isn't empty. `&&`: the second, only if the first is there |
| Taking apart | `const { midi, say, more } = reading` | Several values out of an object at once |
| Spread | `{ ...n, name: names[i] }` | A copy of `n` with one thing changed |
| `map`, `filter`, `every` | `strings.map(noteName)` | Change each; keep some; is it true of all? |
| `>> 1` | `sorted[sorted.length >> 1]` | Halve, rounding down: here, the middle one |
| `async` / `await` | `await navigator.mediaDevices.getUserMedia(…)` | Wait for an answer (here, permission) without freezing the page |

`$('hint')` is this app's shorthand for "the element whose id is hint" ([[$]]).

A **`Float32Array`** is a plain row of numbers, much faster than an ordinary list. All sound is kept in them: 48,000 numbers a second, each saying how far the air was pushed at that instant.
