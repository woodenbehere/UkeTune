---
title: What the app does
summary: The four tabs, and what each one can do.
---
!shot 390-light-in-tune | The tuner, with the C string in tune

UkeTune is one web page with four tabs.

| Tab | What it does | Where the code is |
|---|---|---|
| **Tune** | Listens, works out which string you plucked, and says Tighten, Loosen or In tune | [[listen]], [[tuner]] |
| **Chords** | 192 chords, up to five places on the neck each; strum or pluck them, or have yours checked | [[chords]], [[core/0120-chords.js]] |
| **Learn** | 22 lessons in five units, days in a row, achievements, backup | [[learn]], [[data]] |
| **Songs** | 14 public-domain songs, 13 with a beat to play along to | [[songs]], [[data]] |

!shot 390-light-chords | The Chords page

Two things are shared by lessons, songs and chords, and live in [[practice]]: the **listening box** ([[openCheck]]), which ticks off notes as you pluck them, and the **strum-along box** ([[openStrum]]), which keeps the beat.

## What it never does

- It never records or sends sound. It looks at a fraction of a second at a time and drops it ([[startMic]]).
- It never listens while it's playing a note itself, or it would tune the phone's own speaker ([[drawTuner]]).
- It never holds on to the microphone when it's out of sight ([[app/0510-start-up.js]]).
