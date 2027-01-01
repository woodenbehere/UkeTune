---
title: Settings
summary: The version, the shorthand for finding elements, and three remembered choices.
---
@@ ^
@@ APP_VERSION
The build puts the number in.

@@ $
`$('hint')` finds the element whose id is hint. Used everywhere.

@@ SETTINGS_KEY
Names for the saved data, starting with the app's own name because the sister apps share the same storage.

@@ A4_MIN
Concert pitch may go from 415 (used for baroque music) to 466.

@@ settings
What a new phone starts with.

@@ STANDARD
A copy, kept to compare with.

@@ addSettings
Takes on saved settings, keeping only ones that make sense: a tuning that exists, a whole number in range. It fills in a setting only where this phone **still has the standard one**, so restoring a backup on a new phone brings your tuning back, and restoring one on your own phone never changes what you've chosen since.

@@ "try {"
Reads the phone's own saved settings. The `try` is for private windows and damaged data: the app then starts with the standard ones.

@@ saveSettings
Called after every change. If storage is full or blocked, the choice lasts until the app is closed.

@@ tuning
The chosen tuning, from [[TUNINGS]].
