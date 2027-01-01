---
title: Welcome
summary: What this book is, and how to read it.
---
This is the **Code Compendium** for UkeTune: every line of the app's code beside an explanation of what it does and why. It's built from the app's own source, so the code you see here is the code that runs.

## The parts

- **Start here**: what the app does, how the code is laid out, VS Code, and how it's built.
- **Music as numbers**: notes, cents, and working out every chord.
- **The tuner**: finding a pitch in a sound, and deciding what to say about it.
- **Playing along**: checking plucked notes, and the clock behind the strum-alongs.
- **Lessons and songs**: how they're written, so you can add your own.
- **Around the app**: saved progress, pages, working offline.
- **The look**: colours and stylesheets.

## Reading a file page

Each file is shown with its explanation beside the lines it's about. Names in the code are links: tap one to go to where it's defined. If the code has changed since an explanation was written, the block says **needs review**.

## Live examples

Boxes like this one run the app's real code. Change it, press Run, and see what happens. Nothing you do here can harm the app.

```try
id: first-edit
title: Your first edit: chord pictures
kind: art
show: chordPicture
ideas: Draw your own list: change the names to `'D', 'Em', 'B♭'` | Flip them for a left-handed player: put `settings.lefty = true;` on the first line | Show more of the neck: in `chordPicture`, change `rows = 4` to `rows = 6`
---
for (const name of ['C', 'F', 'G7']) {
  svg(chordPicture(namedShape(name), { label: name, names: shapeNames(namedShape(name), readChord(name)) }), { width: 130, caption: name });
}
```

## Finding things

- **Search** (⌕ at the top) finds files, functions, chapters and any word in the explanations or the code.
- **The index** in the appendices lists every function and value, A to Z.
- **Optimizations & corrections** lists ideas for making the app better.
