---
title: The service worker
summary: Offline after the first visit, network first for the page, and the one place the version lives.
---
See [[pages-and-offline|Pages, and working offline]]. Registered by [[app/0510-start-up.js]].

@@ ^
**`VERSION`**: the cache's name and the app's version. The build reads the number from here for the footer; [[tools/version.mjs]] raises it. **`OWN_CACHE`** recognises this app's caches by name. **`CORE`**: what to save on the first visit: the page, the manifest, the icons and the typeface. Lessons, songs and code are all inside the page.

@@ "self.addEventListener("install""
**install**: save `CORE` in the new cache, then take over at once instead of waiting for every open tab to close (`skipWaiting`).

@@ "self.addEventListener("activate""
**activate**: delete this app's own older caches and take charge of open pages. All the Parden Web Apps share one address, and so one set of caches; clearing only its own means an update here never deletes another app's offline copy, or this book's.

@@ "self.addEventListener("fetch""
**fetch**, for every request the page makes (only `GET`s):

- **This book** (`compendium/`) is left to its own service worker.
- **The page**: network first, so a new version shows as soon as there's a signal; each good copy (`r.ok`) is saved, so an error page never replaces the app; offline, the saved copy.
- **The app's own files**: the saved copy at once if there is one, while a fresh one is fetched for next time.
