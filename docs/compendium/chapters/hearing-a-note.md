---
title: Hearing a note
summary: How a pitch is found in a tenth of a second of sound.
---
A plucked string pushes the air in a pattern that repeats: 440 times a second for the A string. Finding the pitch means finding the length of one repeat.

```try
id: wave
title: What the microphone hears
kind: logic
show: pluckWave
inputs: A string = 69 | C string = 60
ideas: A purer tone: change `k <= 8` to `k <= 1` | A brighter one: change `Math.pow(k, 1.4)` to `Math.pow(k, 0.5)`
---
const wave = pluckWave(noteFreq(input, 440), 48000);
chart({ title: 'A hundredth of a second of a plucked string', values: Array.from(wave.slice(4800, 5280)).filter((v, i) => i % 3 === 0), labels: Array.from({ length: 160 }, (_, i) => (i / 16).toFixed(0)), min: -1, max: 1, x: 'thousandths of a second' });
```

## Sliding the wave along itself

[[findPitch]] uses a well-known method called **YIN**. Take the wave, slide a copy along by a few samples, and measure how badly the two disagree. At most shifts they clash. When the shift is exactly one repeat, they line up and the disagreement falls almost to nothing.

```try
id: yin
title: Where the wave matches itself
kind: logic
show: findPitch
pull: mismatch
inputs: A string = 69 | C string = 60 | Low G = 55
ideas: Add noise to the wave: put `for (let i = 0; i < wave.length; i++) wave[i] += 0.1 * (Math.random() - 0.5);` after the first line of the example. Then change `0.1` to `1` and see it give up
---
const wave = pluckWave(noteFreq(input, 440), 48000).slice(4800, 8896);
const got = findPitch(wave, 48000);
let sum = 0;
const shown = Array.from(mismatch.slice(1, 480), (v, i) => (sum += v, v * (i + 1) / sum));
chart({ title: 'Disagreement at each shift (below 0.15 counts as a match)', values: shown.filter((v, i) => i % 2 === 0), labels: shown.filter((v, i) => i % 2 === 0).map((v, i) => i * 2 + 1), min: 0, max: 2, x: 'samples shifted' });
print(`Heard ${got.toFixed(2)} Hz. The string was ${noteFreq(input, 440).toFixed(2)} Hz.`);
```

The **first** good dip is the answer. Later ones are two repeats, three repeats, and would give a note an octave or more too low.

Two details make it accurate. Each value is compared with the average of the shorter shifts, so a loud pluck and a soft one are judged alike. And the true bottom of the dip usually falls between two samples, so a curve is fitted through the three lowest points. That takes the error from several cents to under half a cent ([[tools/pitch-test.mjs]] checks).

It suits a phone because small microphones barely hear a low string's deepest tone. The pattern still repeats at the right length without it.

## From readings to an answer

A reading is taken about 25 times a second ([[listen]]). One can be wrong: the scrape of a thumb, a voice. So the app keeps the last third of a second, takes the **middle** value, and shows it only if most of the others agree.
