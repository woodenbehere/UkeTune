---
title: Light and dark
summary: Auto, light, dark, and round again.
---
@@ ^
@@ THEMES
The three choices, and the two colours for the phone's status bar.

@@ theme
@@ "try {"
The saved choice, if it's one of the three.

@@ applyTheme
Auto takes the mark off the page, and the stylesheet then follows the phone. Otherwise the mark says which. See [[styles-and-themes|The look]]. The page has two status-bar colours, one for each of the phone's modes. On Auto each has its own; with a fixed theme both are given the same, so the bar matches the page whatever the phone is set to.

@@ "$('themeBtn').onclick = () => {"
@@ "applyTheme();"
