---
title: Colours and layout
summary: The typeface, both sets of colours, the wood, and two columns on wide screens.
---
@@ ^
The typeface comes from the repo. `font-display: swap` shows the words at once in the phone's own font if it isn't ready.

@@ ":root {"
The light colours, then the dark ones twice: once for the button, once for the phone's own setting. CSS has no way to say "either", so **a change to one dark set must be made to the other**.

@@ "* {"
The wood is a flat colour with three layers of stripes, at angles so slight that they look like grain. `.wrap` leaves room for the tabs and the phone's rounded corners. `.sr` hides words from sight but not from screen readers.

@@ "button,"
Buttons and menus take the page's font. `touch-action: manipulation` stops a double tap from zooming.

@@ "@media (min-width: 740px)"
On an unfolded phone or tablet, the sound hole is on the left and the rest on the right.
