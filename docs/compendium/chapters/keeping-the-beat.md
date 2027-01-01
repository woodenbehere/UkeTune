---
title: Keeping the beat
summary: Why the sound clock leads and the screen follows.
---
!shot 390-light-strum | A strum-along: this chord, the beat, and the next chord

A phone's screen and timers are late by uneven amounts, and ears notice a beat that's off by a fiftieth of a second. The sound system has its own steady clock, and can be told to play something at an exact moment in the future.

So [[fillBeat]] runs every 25 thousandths of a second and books everything due in the next 180. If it's called a little late, the sounds are already booked. Each booking is also written in a **log**, and on every frame [[beatNow]] looks up which entry the clock has reached. The arrows on the screen follow the sound, never the other way round.

## Eighth notes

A strum pattern is one character for each half beat ([[PATTERNS]]):

| Mark | Meaning |
|---|---|
| `D` | Down: four strings, a hundredth of a second apart |
| `U` | Up: the three nearest the floor, the other way, softer |
| `.` | The hand moves but misses |
| `4` to `1` | Pluck that string only |

`D.DU.UDU` is the island strum: down, down-up, up-down-up.

```try
id: pattern
title: Hear a pattern
kind: music
show: strumAt
inputs: Down = 'D.D.D.D.' | Island = 'D.DU.UDU' | Picking = '43214321'
ideas: Write your own pattern: change `input` to `'D.DUDUDU'` | Strum slower across the strings: change `i * 0.011` to `i * 0.06` | Change the chords
---
audio = soundDesk();
beat = { out: audio.destination, ringing: [] };
const chords = ['C', 'Am', 'F', 'G7'], half = 30 / 90, events = [];
chords.forEach((name, bar) => [...input].forEach((stroke, i) => {
  if (stroke === '.') return;
  const at = (bar * 8 + i) * half, shape = namedShape(name);
  strumAt(at, shape, stroke);
  const one = '4321'.indexOf(stroke);
  shapeNotes(shape).forEach((m, s) => { if (one < 0 ? stroke === 'D' || s : s === one) events.push({ b: bar * 4 + i / 2, m, d: 0.5, i: 'string ' + (4 - s) }); });
}));
notes(events, 60 / 90);
```

## Damping

A real string can only make one sound at a time. Before a string is struck again, [[hush]] fades its last note out over a few hundredths of a second. Without it, an old chord would ring on under the new one.
