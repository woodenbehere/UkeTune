---
title: The Chords page
summary: Roots, one chord large, and every kind beneath.
shots: 390-light-chords
---
@@ ^
@@ chordRoot
What's being looked at. Kept while the app is open, so coming back from another tab finds the same chord.

@@ drawChordPage
The whole page is written again on each change, which is simpler than keeping parts of it up to date, and quick because the shapes are remembered.

@@ drawChordPage / <h3 class="section">Every
All sixteen kinds on this root, each with its first shape. The last line says which tuning the pictures are for, if it isn't the standard one.

@@ drawChordPage / const redraw = () =>
Stops anything sounding or listening first. After choosing a root, the keyboard's focus is put back on its button, since the old one is gone.

@@ drawChordPage / wireChordButtons(view, shape)
**Strum** sweeps all four strings; **Pluck** plays them one after another, so you can compare each with yours ([[wireChordButtons]]). **Check mine** opens the listening box and starts at once. **Left-handed ukulele** is saved, and the tuner's strings are drawn again the other way round.

