/* Working out chords: names, notes and fingerings */
const OPEN_STRINGS = [67, 60, 64, 69]; // standard tuning

/* 'F♯m7' → { root: 6, kind: … }, or null */
function readChord(name) {
  const m = /^([A-G][♯♭]?)(.*)$/.exec(name);
  if (!m) return null;
  const same = { 'D♭': 'C♯', 'D♯': 'E♭', 'G♭': 'F♯', 'G♯': 'A♭', 'A♯': 'B♭' };
  const root = ROOTS.indexOf(same[m[1]] || m[1]),
    kind = CHORD_KINDS.find(k => k.id === m[2]);
  return root < 0 || !kind ? null : { root, kind };
}
const chordName = (root, kind) => ROOTS[root] + kind.id;

/* the chord's notes, spelled the way musicians do: each from its own letter (E♭ minor has G♭, not F♯) */
function spellChord(root, kind) {
  const letters = 'CDEFGAB',
    white = [0, 2, 4, 5, 7, 9, 11],
    first = letters.indexOf(ROOTS[root][0]);
  return kind.notes.map((n, i) => {
    const letter = (first + kind.steps[i]) % 7,
      pitch = (root + n) % 12,
      bend = ((pitch - white[letter] + 18) % 12) - 6;
    return Math.abs(bend) > 1 ? ROOTS[pitch] : letters[letter] + (bend === 1 ? '♯' : bend === -1 ? '♭' : '');
  });
}

/* Which finger goes where: the lowest fret gets the index finger, flat across (a barre) when nothing is open and it's
   needed more than once. Gives { fingers, barre: [first string, last string] or null }, or null if a hand can't. */
function fingering(frets) {
  const usual = USUAL_FINGERS[frets.join('')];
  if (usual) return { fingers: [...usual].map(Number), barre: null };
  const pressed = frets.map((f, s) => ({ f, s })).filter(x => x.f);
  const fingers = [0, 0, 0, 0];
  if (!pressed.length) return { fingers, barre: null };
  const low = Math.min(...pressed.map(x => x.f)),
    lows = pressed.filter(x => x.f === low);
  let barre = null,
    rest = pressed,
    next = 1;
  if (pressed.length === 4 && lows.length > 1) {
    barre = [lows[0].s, lows[lows.length - 1].s];
    for (const x of lows) fingers[x.s] = 1;
    rest = pressed.filter(x => x.f !== low);
    next = 2;
  }
  rest.sort((a, b) => a.f - b.f || a.s - b.s);
  // reach for higher frets with later fingers, unless that runs out of fingers
  for (const reach of [true, false]) {
    let n = next,
      fits = true;
    for (const x of rest) {
      n = reach ? Math.max(n, x.f - low + 1) : n;
      if (n > 4) fits = false;
      fingers[x.s] = n++;
    }
    if (fits) return { fingers, barre };
  }
  return null;
}

/* the names a chord's notes go by, string by string for a shape */
function shapeNames(shape, { root, kind }) {
  const names = spellChord(root, kind);
  return shapeNotes(shape).map(m => names[kind.notes.findIndex(n => (root + n) % 12 === m % 12)]);
}

/** @type {Map<string, Shape[]>} */
const shapeCache = new Map();
/* every good way to play a chord on these open strings, the everyday one first, then up the neck */
function shapesFor(root, kind, open = OPEN_STRINGS) {
  const key = `${root}${kind.id}|${open}`;
  if (shapeCache.has(key)) return shapeCache.get(key);
  const notes = kind.notes.map(n => (root + n) % 12),
    need = kind.notes.filter(n => !(kind.skip || []).includes(n)).map(n => (root + n) % 12),
    found = [];
  const places = open.map(string =>
    Array.from({ length: 13 }, (_, f) => f).filter(f => notes.includes((string + f) % 12))
  );
  for (const a of places[0])
    for (const b of places[1])
      for (const c of places[2])
        for (const d of places[3]) {
          const frets = [a, b, c, d],
            pressed = frets.filter(Boolean),
            high = Math.max(...frets),
            low = pressed.length ? Math.min(...pressed) : 0;
          if (high - low > 3) continue;
          const pitches = frets.map((f, s) => (open[s] + f) % 12);
          if (!need.every(n => pitches.includes(n))) continue;
          const hand = fingering(frets);
          if (!hand) continue;
          // open strings far below the hand are awkward and sound uneven
          const awkward = low > 4 ? frets.filter(f => !f).length * 2 : 0;
          const missing = notes.length - new Set(pitches).size;
          const effort = high - low + Math.max(...hand.fingers) * 0.7 + (hand.barre ? 0.6 : 0) + awkward + missing;
          found.push({ frets, ...hand, low, high, effort });
        }
  found.sort((x, y) => x.effort + x.high * 0.9 - (y.effort + y.high * 0.9));
  const everyday = open === OPEN_STRINGS && EVERYDAY[kind.id] && EVERYDAY[kind.id].split(' ')[root];
  const first = (everyday && found.find(x => x.frets.join('') === everyday)) || found[0];
  // then the easiest at each new place on the neck
  const shapes = [first];
  for (const x of found.sort((p, q) => p.effort - q.effort)) {
    if (shapes.length === 5) break;
    if (
      x.low > first.low &&
      shapes.every(s => s.low !== x.low && s.frets.filter((f, i) => f === x.frets[i]).length < 3)
    )
      shapes.push(x);
  }
  shapes.splice(1, 9, ...shapes.slice(1).sort((p, q) => p.low - q.low));
  shapeCache.set(key, shapes);
  return shapes;
}

const chordStrings = () => (tuning().strings.length ? tuning().strings : OPEN_STRINGS);
/* A tuning that keeps the standard distances between strings (an octave either way doesn't matter) uses the standard
   shapes under other names: on a baritone, the shape for C is a G. Any other tuning gets shapes of its own. */
function chordShapes(root, kind) {
  const open = chordStrings(),
    moved = open[3] - OPEN_STRINGS[3];
  const sameDistances = open.every((m, s) => (m - moved - OPEN_STRINGS[s]) % 12 === 0);
  return sameDistances ? shapesFor((root - moved + 24) % 12, kind) : shapesFor(root, kind, open);
}
const shapeNotes = shape => shape.frets.map((f, s) => chordStrings()[s] + f);
/* a song's or lesson's chord, by name: its everyday shape */
function namedShape(name) {
  const c = readChord(name);
  return chordShapes(c.root, c.kind)[0];
}
