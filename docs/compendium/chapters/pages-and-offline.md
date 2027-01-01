---
title: Pages, and working offline
summary: Addresses make the back button work; one function lets go of everything.
---
## Pages are addresses

Each page has an address after the `#`: `#/chords`, `#/learn/island-strum`, `#/songs/aloha-oe`. A link changes the address, and [[route]] draws the page it names. That's why the phone's back button works, and why you can send someone a link to one song.

The tuner is different: its markup is always in the page and is only hidden. The other pages are drawn fresh each time into one empty `<main id="page">`.

## Letting go

A page may have the microphone on, a note ringing, or the beat going. Whenever a page is left or redrawn, [[closeBusy]] stops all three. There's one frame loop for the whole app ([[frame]]): on the tuner it runs the tuner, and elsewhere it calls [[eachFrame]], which the open page's box sets and `closeBusy` clears.

When the app goes out of sight, the microphone is let go, and taken up again on the way back ([[app/0510-start-up.js]]).

## Offline

[[sw.js]] saves the page, icons and typeface on the first visit. After that the app opens with no signal, and everything works: nothing it does needs the internet. With a signal, it asks for the newest page first, so updates show up by themselves.

## Installing

[[app/0500-install.js]] shows the Install button only where it can work: in Safari on an iPhone, which has no install prompt, so steps are shown; or in a browser that has offered its own prompt.
