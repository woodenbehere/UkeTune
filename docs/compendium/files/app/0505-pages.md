---
title: Pages and addresses
summary: Which page to show, and letting go of the last one.
---
See [[pages-and-offline|Pages, and working offline]].

@@ ^
@@ page
@@ closeBusy
Stops the microphone, notes and beat. Called on every change of page or step. Any new thing that runs by itself must be stopped here.

@@ route
Reads the address, hides or shows the tuner, marks the tab, and draws the page. An address it doesn't know shows the tuner; an unknown lesson or song shows the list.

@@ "addEventListener('hashchange', route);"
