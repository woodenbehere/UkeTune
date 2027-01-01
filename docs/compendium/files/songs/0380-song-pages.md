---
title: The Songs page
summary: The list, the notation, and playing along.
shots: 390-light-songs, 390-light-song
---
@@ ^
@@ songById
@@ readSong
Turns a song's lines into bars; see [[writing-songs|How songs are written]]. `chord` is kept from bar to bar, because a chord lasts until the next. The pattern takes a bar apart into pieces: perhaps a chord in brackets, perhaps `@` and a beat, then words.

@@ songChords
Each chord once, in the order they come.

@@ drawSongs
The list, in groups, with the chords each needs. Songs you've played have a tick.

@@ drawSong
The title, who wrote it, and the song's usual speed, in case you've changed it and want to go back.

@@ openSong
Used here and in lessons. The chords' pictures, then the words, each bar in a `span` of its own with its number, so it can be lit.

@@ openSong / if (song.free)
No beat to follow: a button to say you've played it.

@@ openSong / const spans =
The strum-along, fixed above the tabs. As each bar comes it's lit, and if its line is near the top of the screen or behind the box, the page scrolls to bring it up. Playing to the end counts as having played the song.
