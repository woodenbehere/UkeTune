---
title: VS Code's view of the files
summary: Tells VS Code the scripts share one scope.
---
@@ ^
With this file VS Code treats everything in `src/js` and `src/types` as one program, so F12 and Ctrl+T work across files. `checkJs` is off: types are used for help, not to report errors. The built page and this book are left out, or every function would be found twice.
