/* Checking that the right notes were played */
/* Follows a list of notes, one at a time. A ringing string muddies the next one, so there are two ways to pass:
   the pitch detector hears the note, or the note's own frequency has just grown more than its neighbors'. */
const LOW_NOTE = 40,
  HIGH_NOTE = 86,
  CHECK_CENTS = 45;
let hann = new Float32Array(0);

/* how strongly a wave holds one frequency (Goertzel's method, with the ends faded so others don't leak in) */
function strengthAt(wave, freq, rate) {
  const n = wave.length;
  if (hann.length !== n) hann = Float32Array.from({ length: n }, (_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / n));
  const k = 2 * Math.cos((2 * Math.PI * freq) / rate);
  let a = 0,
    b = 0;
  for (let i = 0; i < n; i++) {
    const c = wave[i] * hann[i] + k * a - b;
    b = a;
    a = c;
  }
  return (4 * Math.sqrt(Math.max(0, a * a + b * b - k * a * b))) / n;
}

/* notes: [{ midi, octaves }]; octaves: true lets a low-G string pass for a high one */
function makeChecker(notes, a4) {
  const freqs = [];
  for (let m = LOW_NOTE; m <= HIGH_NOTE; m++) freqs.push(noteFreq(m, a4));
  const c = { at: 0, done: false, wrong: null }; // wrong: the note heard instead
  let past = [],
    hits = 0,
    grows = 0,
    floor = Infinity,
    ready = true, // false until a repeated note is plucked again
    last = 0,
    odd = { midi: 0, n: 0 };

  const pass = loud => {
    last = notes[c.at].midi;
    c.at++;
    c.wrong = null;
    c.done = c.at >= notes.length;
    ready = c.done || notes[c.at].midi !== last;
    past = [];
    hits = grows = 0;
    floor = loud;
    odd = { midi: 0, n: 0 };
  };
  /* wave: the longer the better for telling neighbors apart; call about 25 times a second */
  c.hear = (wave, rate, now) => {
    if (c.done) return;
    const recent = wave.subarray(wave.length >> 1),
      loud = loudness(recent),
      { midi: want, octaves } = notes[c.at];
    if (loud > floor * 1.35 && loud > QUIET * 2) ready = true;
    floor = Math.min(floor, loud);
    if (loud < QUIET) {
      past = [];
      hits = grows = 0;
      return;
    }
    const freq = findPitch(recent, rate),
      heard = freq ? freqToMidi(freq, a4) : 0;
    let off = Math.abs(heard - want);
    if (octaves) off = Math.min(off, Math.abs(off - 12));
    hits = freq && off * 100 <= CHECK_CENTS && ready ? hits + 1 : 0;

    const now0 = freqs.map(f => strengthAt(wave, f, rate));
    past = past.filter(p => now - p.at < 450);
    const then = past.find(p => now - p.at > 200);
    past.push({ at: now, s: now0 });
    let grew = false;
    if (then && ready) {
      const rise = m => now0[m - LOW_NOTE] - then.s[m - LOW_NOTE],
        r = rise(want),
        most = Math.max(...now0.map((s, i) => s - then.s[i]));
      grew =
        r > 0.0015 &&
        r > then.s[want - LOW_NOTE] &&
        r > 1.5 * Math.max(rise(want - 1), rise(want + 1)) &&
        r > 0.35 * most &&
        [12, 19].every(d => want - d < LOW_NOTE || rise(want - d) < 0.4 * r);
    }
    grows = grew ? grows + 1 : 0;
    if (hits >= 3 || grows >= 3) return pass(loud);

    // a steady note that is neither the one wanted nor the last one still ringing
    const near = Math.round(heard);
    if (freq && off > 0.5 && near !== last) {
      odd = near === odd.midi ? { midi: near, n: odd.n + 1 } : { midi: near, n: 1 };
      if (odd.n >= 8) c.wrong = near;
    }
  };
  return c;
}
