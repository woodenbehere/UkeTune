---
title: The page
summary: The head, the tuner's markup, the tabs, and the markers the build fills in.
shots: 390-light-start
---
[[tools/build.mjs]] puts the stylesheet at `/*@@CSS@@*/`, the script at `/*@@JS@@*/`, and the version at `@@VERSION@@`.

@@ ^
**The head**: the viewport (`viewport-fit=cover` lets the page reach under a notch), the manifest, a status-bar colour for light and one for dark, the iPhone home-screen settings, the icons, and the typeface, fetched early so the words don't change shape.

@@ "<div class="wrap">"
**The top**: the name, **Install** (hidden until [[app/0500-install.js]] knows it can work) and the theme button. Then the tuner's page, starting with the tuning menu, which [[ui/0400-controls.js]] fills.

@@ "<div class="stage" id="stage""
**The sound hole.** `data-state` on the stage says what's happening (off, waiting, low, high, ok, lost, playing), and the stylesheet does the colouring. The drawing has the hole, an empty group for the ring ([[tuner/0310-dial.js]] draws the ticks), the four strings (the outer two start higher, where they meet the round edge) and the needle, pointing straight up. Over it lie the start button and the words, one shown at a time, and under it the bridge.

@@ "<div class="side">"
The hint, the buttons, concert pitch and the tips. On a wide screen this is the right-hand column.

@@ "<main id="page" hidden></main>"
Where the other three pages are drawn ([[route]]). `#spoken` is never seen: it's where [[settle]] writes what a screen reader should say. Then the footer.

@@ "<nav class="tabs""
The tabs are plain links to addresses, so they work with the back button. Then the toast and the install steps.
