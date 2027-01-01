---
title: Starting up
summary: The last file: draw everything, and look after the microphone when the app is hidden.
---
@@ ^
@@ "$('appVersion').textContent = 'v' + APP_VERSION;"
@@ "drawStrings();"
@@ "drawA4();"
@@ "route();"
Opens whatever page the address names, so a link to a song works.

@@ "requestAnimationFrame(frame);"
From here [[frame]] calls itself.

@@ resumeMic
@@ "document.addEventListener('visibilitychange', () => {"
Out of sight, everything stops. If the microphone was on, it's turned on again when you come back. A strum-along isn't restarted: you'd miss the count-in.

@@ "if ('serviceWorker' in navigator"
Registers [[sw.js]], after the page has loaded so it doesn't slow the start.
