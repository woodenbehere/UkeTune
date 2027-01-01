---
title: Checking your playing
summary: Passing the right note, refusing the wrong one, while other strings still ring.
---
!shot 390-light-listening | Open strings, ticked off one at a time

The listening box ([[openCheck]]) asks for notes in order. The hard part is that strings keep ringing: by the third pluck of a chord, two others are still sounding, and a pitch detector expects one note at a time.

So [[makeChecker]] has two ways to recognise the note it's waiting for:

1. **The pitch detector hears it**, within 45 cents, three times running.
2. **Its own frequency has just grown.** [[strengthAt]] measures how much of one exact frequency is in the sound. The checker measures every note from E2 to D6 and compares with a moment ago. If the wanted note rose, more than its neighbours a half step either side, and the rise isn't just an overtone of a lower note, it was plucked.

Ringing strings only fade, so they never look like a new pluck.

```try
id: checker
title: Pluck a chord at the checker
kind: logic
show: makeChecker
inputs: C, played right = [67,60,64,72] | C, last string open = [67,60,64,69] | C, a fret too high = [67,60,64,73] | C on a low G ukulele = [55,60,64,72]
ideas: Pluck faster: change `gap = 0.7` to `gap = 0.5`. It still passes. Now trust only the pitch detector, by changing `grows >= 3` to `false`, and the ringing strings stop it | Be harder to please: change `grows >= 3` to `false` and `<= CHECK_CENTS` to `<= 5`, and play sharp, with `noteFreq(m, 444)` below
---
const rate = 48000, gap = 0.7, sound = new Float32Array(rate * 3.6);
input.forEach((m, i) => {
  const from = Math.round((0.3 + i * gap) * rate), w = pluckWave(noteFreq(m, 440), rate);
  for (let n = 0; n < w.length && from + n < sound.length; n++) sound[from + n] += 0.25 * w[n];
});
const c = makeChecker([67, 60, 64, 72].map((midi, i) => ({ midi, octaves: i === 0 })), 440), rows = [];
let at = 0;
for (let n = 8192; n < sound.length; n += 2400) {
  c.hear(sound.subarray(n - 8192, n), rate, (n / rate) * 1000);
  if (c.at > at) rows.push([(n / rate).toFixed(2) + ' s', `string ${4 - at} passed`]), (at = c.at);
}
table(rows, ['When', 'What']);
print(c.done ? 'Every note rang clear.' : `Stopped at string ${4 - c.at}${c.wrong ? ', hearing ' + noteName(c.wrong) : ''}.`);
```

## Kind and strict

- A repeated note (the two Es that start *Ode to Joy*) has to be plucked again: the sound must get louder first.
- The G string passes an octave low as well, for players with a low G who haven't told the tuner.
- After about a third of a second of a steady wrong note, it says what it heard. If that was the open string, it suggests pressing closer to the fret.

[[tools/music-test.mjs]] plays 34 chords at it with strings ringing over each other, and hundreds of near misses that must not pass.
