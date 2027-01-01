---
title: Which way to turn
summary: Choosing the string, and being careful with advice that could snap one.
---
!shot 390-light-flat | A little low: tighten

[[judge]] takes a pitch and says which string it is and what to do.

| Distance | It says |
|---|---|
| 5 cents or less | **In tune** |
| up to 15 | A hair low or high |
| up to 50 | A little low or high |
| up to 150 | Too low or high |
| more | So many half steps low or high |

If no string has been tapped, the nearest one is assumed.

## When it refuses to guess

"Tighten" is risky advice when the app has the wrong string or the wrong tuning in mind, because strings break. So in two cases the verdict is **lost**, and it doesn't say which way to turn:

- **An octave out.** A low-G string on the standard (high G) tuning reads as a G an octave too low. Tightening it that far would snap it. The app says *Check the tuning*.
- **More than three and a half half steps from every string**, when no string was chosen. It asks which string it is. Around the low G it suggests the Low G tuning.

If you've tapped a string's name, you've said which one it is, so it will guide a slack new string all the way up.

```try
id: judge
title: What it says about any pitch
kind: rules
show: judge
inputs: Any string = -1 | G tapped = 0 | A tapped = 3
ideas: Be stricter: change `size <= IN_TUNE` to `size <= 2` | Ask for trouble: change `< 150` to `< 0`, so an octave is never noticed, and look at 196 Hz
---
const rows = [196, 220, 246, 261.63, 300, 329, 388, 392, 430, 438, 440, 470, 700].map(f => {
  const r = judge(f, [67, 60, 64, 69], input, 440);
  return [f, noteName(r.midi), r.verdict, r.say, r.more];
});
table(rows, ['Hz', 'Shown', 'Verdict', 'Says', 'And']);
```

## The tick

A string is ticked once its verdict has held for about half a second ([[settle]]), so sweeping past the note doesn't count. Pluck it again later out of tune and the tick goes away.
