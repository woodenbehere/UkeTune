---
title: Installing
summary: The Install button, where it can work, and the steps for an iPhone.
---
@@ ^
@@ "(function () {"
Wrapped in a function of its own, so its names don't mix with the rest. If the app is already installed, or the page isn't on the web, there's nothing to do.

@@ "window.addEventListener('beforeinstallprompt'"
Chrome and its relatives offer a prompt: keep it, and show the button. Once installed, hide the button.

@@ "// only where installing"
An iPhone or iPad has no prompt, so the button opens the steps instead.

@@ "btn.onclick = async () => {"
The prompt can be used once. If it's gone, show the steps.
