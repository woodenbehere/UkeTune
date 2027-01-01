---
title: The look
summary: A soundboard, a sound hole, and shell for everything that's right.
---
The page is the front of a ukulele. The background is koa wood: a flat colour with three layers of thin stripes for grain, drawn by CSS, with no picture to download ([[src/css/0010-colours-and-layout.css]]). The tuner's dial is the sound hole, and its scale is the ring of shell around it. The strings run down to a bridge whose four buttons are the strings' names.

!shot 390-dark-in-tune | At night, dark-stained koa

| Colour | Used for |
|---|---|
| Mint `#6fe6c8` | What's right, done, or happening now: in tune, a passed note, the lit beat |
| Amber | Too low: tighten |
| Coral | Too high: loosen |
| Rosewood `#2b140b` | The bridge, fretboards, tabs, main buttons |

Colour is never the only sign. The words say *Tighten* or *Loosen*, and a tuned string has a tick.

## Light and dark

Colours are named at the top (`--wood`, `--ink`, `--panel`, `--deep` …) and given twice. Dark applies when the button says Dark, or when it says Auto and the phone is in dark mode ([[applyTheme]]). The phone's status bar follows too.

## Sizes that follow

Words inside the sound hole are sized in `cqw`, hundredths of the drawing's width, so they fit the hole on a folded phone and on a tablet alike ([[src/css/0020-sound-hole.css]]). The typeface, Bricolage Grotesque, is in the repo, so it works offline.
