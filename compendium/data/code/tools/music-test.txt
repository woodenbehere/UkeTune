#!/usr/bin/env node
/* Checks the music, without a phone:
   - every chord shape in the chart, in every tuning, plays that chord's notes and no others, with no note missing,
     and is something four fingers can hold
   - every chord named in a song or lesson exists; every song fits its beat; ids aren't used twice
   - the listening box passes real chords plucked while the strings before are still ringing, and refuses wrong notes
   - days in a row are counted properly, and a backup can only add
   Usage:  node tools/music-test.mjs */
import fs from 'node:fs';
import vm from 'node:vm';
import { jsFiles } from './build.mjs';
const src = jsFiles()
  .filter(f => /\/(data|core)\/|pitch-detector|note-checker|song-pages|strum-box/.test(f))
  .map(f => fs.readFileSync(f, 'utf8'))
  .join('\n');
const box = {
  localStorage: { getItem: () => null, setItem() {} },
  document: { getElementById: () => null },
  toast() {},
};
const A = vm.runInNewContext(
  src +
    '\n;({TUNINGS,ROOTS,CHORD_KINDS,EVERYDAY,LESSONS,SONGS,SONG_GROUPS,ALL_LESSONS,PATTERNS,settings,chordShapes,shapeNotes,spellChord,readChord,chordName,readSong,songChords,makeChecker,namedShape,progress,addProgress,addSettings,streak,bestStreak})',
  box
);
let bad = 0;
const ok = (fine, what) => fine || (bad++, console.error('FAIL ' + what));

/* chords */
let shapes = 0;
// one tuning of a different shape, to be sure the chords follow the strings and not only the standard distances
const ODD = { id: 'odd', name: 'Test', strings: [67, 60, 64, 67] };
A.TUNINGS.push(ODD);
for (const t of [...A.TUNINGS]) {
  A.settings.tuning = t.id;
  A.ROOTS.forEach((r, root) =>
    A.CHORD_KINDS.forEach(kind => {
      const name = `${t.id} ${A.chordName(root, kind)}`,
        want = new Set(kind.notes.map(n => (root + n) % 12)),
        skip = (kind.skip || []).map(n => (root + n) % 12),
        list = A.chordShapes(root, kind);
      ok(list.length >= (t === ODD ? 1 : 2), `${name}: only ${list.length} places`);
      for (const s of list) {
        shapes++;
        const got = new Set(A.shapeNotes(s).map(m => m % 12)),
          at = `${name} ${s.frets.join('')}`;
        ok(
          [...got].every(n => want.has(n)),
          `${at}: a note that isn’t in the chord`
        );
        ok(
          [...want].every(n => got.has(n) || skip.includes(n)),
          `${at}: a note is missing`
        );
        ok(
          s.frets.every((f, i) => !f === !s.fingers[i]),
          `${at}: fingers ${s.fingers}`
        );
        // no finger in two places unless it's the barre, and no finger crossing over a lower-numbered one
        s.frets.forEach((f, i) =>
          s.frets.forEach((g, j) => {
            if (!f || !g || i === j) return;
            ok(s.fingers[i] !== s.fingers[j] || (s.barre && f === g), `${at}: finger ${s.fingers[i]} twice`);
            ok(!(s.fingers[i] < s.fingers[j] && f > g), `${at}: crossed fingers ${s.fingers}`);
          })
        );
        ok(s.high - s.low <= 3, `${at}: too wide`);
      }
    })
  );
}
A.TUNINGS.pop();
A.settings.tuning = 'high-g';
for (const [kind, list] of Object.entries(A.EVERYDAY))
  list.split(' ').forEach((f, root) => {
    const k = A.CHORD_KINDS.find(x => x.id === kind);
    ok(A.chordShapes(root, k)[0].frets.join('') === f, `${A.ROOTS[root]}${kind}: the everyday shape ${f} isn’t first`);
  });
const spell = n => ((c = A.readChord(n)) => A.spellChord(c.root, c.kind).join(' '))();
for (const [n, s] of [
  ['E♭m', 'E♭ G♭ B♭'],
  ['C7', 'C E G B♭'],
  ['F♯', 'F♯ A♯ C♯'],
  ['D7', 'D F♯ A C'],
  ['B♭', 'B♭ D F'],
  ['Caug', 'C E G♯'],
])
  ok(spell(n) === s, `${n} is spelled ${spell(n)}`);

/* songs and lessons */
const unique = (ids, what) => ok(new Set(ids).size === ids.length, `a ${what} id is used twice`);
unique(
  A.SONGS.map(s => s.id),
  'song'
);
unique(
  A.ALL_LESSONS.map(l => l.id),
  'lesson'
);
for (const s of A.SONGS) {
  ok(A.SONG_GROUPS[s.group], `${s.id}: group`);
  ok(s.pattern.length === s.beats * 2, `${s.id}: the strum doesn’t fit the bar`);
  ok(
    A.PATTERNS[s.beats].some(p => p[1] === s.pattern),
    `${s.id}: the strum isn’t on the list`
  );
  for (const c of A.songChords(s)) ok(A.readChord(c), `${s.id}: no chord ${c}`);
  const bars = A.readSong(s).flatMap(l => l.bars || []);
  ok(
    bars.every(b => b.chords.every(c => c.beat < s.beats)),
    `${s.id}: a chord past the end of the bar`
  );
  // after the pickup, a whole number of 4-bar phrases
  const n = bars.filter(b => b.chords[0].name).length;
  if (!s.free) ok(n % 4 === 0, `${s.id}: ${n} bars`);
}
for (const t of Object.entries(A.PATTERNS)) for (const p of t[1]) ok(p[1].length === t[0] * 2, `pattern ${p[0]}`);
for (const l of A.ALL_LESSONS)
  for (const s of l.steps) {
    const named = [s.chord, s.check && s.check.chord, ...(s.strum ? s.strum.bars.split(' ') : [])].filter(Boolean);
    for (const c of named) ok(A.readChord(c), `${l.id}: no chord ${c}`);
    if (s.strum) ok(s.strum.pattern.length === (s.strum.beats || 4) * 2, `${l.id}: the strum doesn’t fit the bar`);
    if (s.song)
      ok(
        A.SONGS.some(x => x.id === s.song && !x.free),
        `${l.id}: no song ${s.song}`
      );
  }

const taught = new Set();
for (const l of A.ALL_LESSONS)
  for (const s of l.steps) {
    if (s.chord) taught.add(s.chord);
    const used = s.song ? A.songChords(A.SONGS.find(x => x.id === s.song)) : s.strum ? s.strum.bars.split(' ') : [];
    for (const c of used) ok(taught.has(c), `${l.id}: uses ${c} before it’s taught`);
  }

/* the listening box: play notes half a second apart, each ringing on, with room noise */
const RATE = 48000;
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
function play(midis, { gap = 0.7, level = 0.12, cents = 0, tail = 1, thin = false } = {}) {
  const sound = new Float32Array(Math.round((0.3 + midis.length * gap + tail) * RATE));
  midis.forEach((m, i) => {
    const f = 440 * 2 ** ((m - 69 + cents / 100) / 12),
      from = Math.round((0.3 + i * gap) * RATE);
    for (let k = 1; k <= 6; k++) {
      const a = (level / k ** 1.2) * (thin && k === 1 ? 0.25 : 1),
        ph = rnd() * 3;
      for (let n = from; n < sound.length; n++) {
        const t = (n - from) / RATE;
        sound[n] +=
          a * Math.min(1, t / 0.003) * Math.exp(-t * (1.1 + 0.7 * k)) * Math.sin(2 * Math.PI * f * k * t + ph);
      }
    }
  });
  return sound.map(v => v + 0.0006 * rnd());
}
function listenTo(want, sound) {
  const c = A.makeChecker(
    want.map((midi, i) => ({ midi, octaves: i === 0 })),
    440
  );
  for (let n = 8192; n < sound.length; n += Math.round(RATE * 0.045))
    c.hear(sound.subarray(n - 8192, n), RATE, (n / RATE) * 1000);
  return c;
}
let heard = 0;
for (const thin of [false, true])
  for (const name of [
    'C',
    'Am',
    'F',
    'G7',
    'G',
    'Dm',
    'A7',
    'B♭',
    'Em',
    'D7',
    'D',
    'E7',
    'Cm',
    'Gm',
    'A',
    'Fmaj7',
    'Bm',
  ]) {
    const notes = A.shapeNotes(A.namedShape(name));
    const c = listenTo(notes, play(notes, { thin, cents: 6 }));
    heard++;
    ok(c.done, `${name}${thin ? ' (thin microphone)' : ''}: stopped at string ${4 - c.at}`);
    // one string wrong, each way: it must not pass
    for (let s = 0; s < 4; s++)
      for (const by of [-2, -1, 1, 2]) {
        const wrong = notes.map((m, i) => (i === s ? m + by : m));
        if (notes.slice(s).includes(wrong[s]) || wrong.slice(s + 1).includes(notes[s])) continue;
        const w = listenTo(notes, play(wrong, { thin }));
        ok(w.at <= s, `${name}${thin ? ' (thin)' : ''} passed string ${4 - s} although it was ${by} frets off`);
      }
  }
const ode = [64, 64, 65, 67, 67, 65, 64, 62, 60, 60, 62, 64, 64, 62, 62];
let c = listenTo(ode, play(ode, { gap: 0.6 }));
ok(c.done, `Ode to Joy stopped at note ${c.at + 1}`);
c = listenTo([64, 64], play([64], { tail: 2.5 }));
ok(c.at === 1, 'one pluck counted as two');
c = listenTo([67, 60, 64, 69], play([55, 60, 64, 69]));
ok(c.done, 'low G refused');
c = listenTo([72], play([69], { tail: 2 }));
ok(c.wrong === 69, `open string not noticed: ${c.wrong}`);

/* days in a row, and backups */
A.addProgress(
  {
    days: ['2026-12-30', '2026-12-31', '2027-01-01', '2026-12-20', 'x', 5],
    lessons: { parts: '2026-12-31', nope: '2026-12-31', hold: 'bad' },
    songs: { saints: 3, '<b>': 2 },
  },
  '2027-01-01'
);
ok(A.streak('2027-01-01') === 3 && A.streak('2027-01-02') === 3 && A.streak('2027-01-03') === 0, 'days in a row');
ok(A.bestStreak() === 3, 'best run');
A.addProgress({ songs: { saints: 1 }, lessons: { parts: '2027-01-05' } }, '2027-01-05');
ok(
  A.progress.songs.saints === 3 &&
    A.progress.lessons.parts === '2026-12-31' &&
    !A.progress.lessons.nope &&
    !A.progress.lessons.hold &&
    Object.keys(A.progress.songs).length === 1,
  'a backup took something away, or let something in'
);

const before = A.progress.days.join();
A.addProgress({ days: ['2027-01-07', '2026-02-30', '2026-13-01', '1999-01-01'] }, '2027-01-05');
ok(A.progress.days.join() === before, `days that can’t be real were let in: ${A.progress.days}`);
A.addProgress({ days: ['2027-01-06'] }, '2027-01-05');
ok(A.progress.days.includes('2027-01-06'), 'a day lost to a change of time zone');
Object.assign(A.settings, { tuning: 'high-g', a4: 440, lefty: false });
A.addSettings({ tuning: 'nope', a4: 9000, lefty: 'yes' });
ok(
  A.settings.tuning === 'high-g' && A.settings.a4 === 440 && A.settings.lefty === false,
  'settings that make no sense were let in'
);
A.addSettings({ tuning: 'low-g', a4: 442, lefty: true });
A.addSettings({ tuning: 'd', a4: 438, lefty: false });
ok(
  A.settings.tuning === 'low-g' && A.settings.a4 === 442 && A.settings.lefty,
  'a backup’s settings: fill in, never replace'
);

if (bad) {
  console.error(`${bad} problems`);
  process.exit(1);
}
console.log(
  `music: ${shapes} chord shapes, ${A.SONGS.length} songs and ${A.ALL_LESSONS.length} lessons are right; ${heard} plucked chords heard`
);
