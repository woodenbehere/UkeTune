---
title: Working out chords
summary: No list of 192 chords: the app finds every fingering by trying them all.
---
!shot 390-light-chord-fm-left | F minor, higher up the neck, drawn for a left-handed player

A chord is a **root** and a **kind**. The kind says which notes, counted in half steps above the root: major is 0, 4, 7 ([[CHORD_KINDS]]). F major is 5 + 0, 4, 7: F, A, C.

## Finding the shapes

[[shapesFor]] tries every way to put the chord's notes on four strings, up to the 12th fret, and keeps those that:

1. span no more than four frets,
2. have every note the chord needs (a ninth has five notes and there are four strings, so it may drop its root or fifth),
3. a hand can hold, as decided by [[fingering]].

Each gets a number for **effort**: a wide stretch, many fingers, a barre and awkward open strings all add to it. The easiest near the nut comes first, then the easiest at each new place up the neck, up to five.

For the kinds beginners meet first, the opening shape is taken from a short list of the standard ones ([[EVERYDAY]]), because what books teach isn't always what a formula would choose.

```try
id: shapes
title: Every place the app offers
kind: art
show: shapesFor
inputs: C = 'C' | B♭ = 'B♭' | Dm7 = 'Dm7' | F♯dim7 = 'F♯dim7' | G9 = 'G9'
ideas: Offer more: change `shapes.length === 5` to `=== 9` | Let fingers touch the same places: change `.length < 3` to `.length < 5`
---
const c = readChord(input);
for (const s of chordShapes(c.root, c.kind)) {
  svg(chordPicture(s, { label: input }), { width: 110, caption: `${s.frets.join(' ')}  effort ${s.effort.toFixed(1)}` });
}
```

## Which finger goes where

[[fingering]] gives the lowest fret to the index finger and works up, leaving gaps in the hand where there are gaps on the neck. If all four strings are pressed and the lowest fret is used more than once, the index finger lies flat: a **barre**.

```try
id: fingers
title: Fingers for any four frets
kind: logic
show: fingering
inputs: 2 2 2 3 = [2,2,2,3] | 0 2 3 2 = [0,2,3,2] | 3 2 1 1 = [3,2,1,1] | 5 7 5 8 = [5,7,5,8]
ideas: Put in a shape you use: change `input` to your own four numbers, like `[2, 0, 1, 0]`
---
const hand = fingering(input);
table(input.map((f, s) => [4 - s, f || 'open', ['', 'index', 'middle', 'ring', 'little'][hand.fingers[s]]]), ['String', 'Fret', 'Finger']);
print(hand.barre ? `A barre, from string ${4 - hand.barre[0]} to string ${4 - hand.barre[1]}` : 'No barre');
```

## Spelling

The black key between G and A is G♯ or A♭ depending on the chord. [[spellChord]] gives each note of a chord its own letter, as written music does: F minor is F **A♭** C, because A is the third letter from F.

```try
id: spelling
title: The same key, two names
kind: logic
show: spellChord
ideas: Add your own chords to the list | See what a plain name would give: change the last line of `spellChord` to `return ROOTS[pitch];`
---
table(['Fm', 'E', 'E♭m', 'F♯', 'Caug', 'Cdim7'].map(n => { const c = readChord(n); return [n, spellChord(c.root, c.kind).join('  ')]; }), ['Chord', 'Notes']);
```

## Other tunings

Every tuning in the app keeps the same distances between strings. So a shape stays a chord when you change tuning, and only its name moves: the shape for C on a standard ukulele is a G on a baritone. [[chordShapes]] looks up the shape that many half steps away.

If you add a tuning with other distances, such as G C E G, that trick doesn't work, and [[chordShapes]] notices. It has [[shapesFor]] work out every chord on those strings instead.
