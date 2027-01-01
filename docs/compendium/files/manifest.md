---
title: The manifest
summary: The app's name, colours and icons, for installing it.
---
@@ ^
What the phone needs to install the page as an app: the name, where it starts and what it covers (`./`, this folder), `standalone` (no browser bar), any orientation, koa for the splash screen, and the icons: 192 and 512 px, and a *maskable* 512 px one with the sound hole drawn smaller, so Android can crop it to a circle. `id` tells the phone it's the same app if the start address ever changes.
