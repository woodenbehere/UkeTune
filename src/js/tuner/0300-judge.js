/* Deciding which string it is, and which way to turn */
const IN_TUNE = 5, // cents either way
  FAR = 350; // further than this and it's probably not the string (or tuning) we think

/* What to tell the player about a pitch. strings: the tuning's notes; chosen: a string's place, or -1 for auto.
   Gives { string, midi, cents, verdict: ok | low | high | lost, say, more } */
function judge(freq, strings, chosen, a4) {
  let string = chosen,
    midi;
  if (!strings.length) {
    string = -1;
    midi = Math.round(freqToMidi(freq, a4));
  } else {
    if (string < 0) {
      const off = strings.map(m => Math.abs(centsFrom(freq, m, a4)));
      string = off.indexOf(Math.min(...off));
    }
    midi = strings[string];
  }
  const cents = centsFrom(freq, midi, a4),
    size = Math.abs(cents),
    heard = Math.round(freqToMidi(freq, a4)),
    name = noteName(midi);
  // A whole octave out means the wrong tuning is chosen, and "tighten" could snap a string
  if (strings.length && Math.abs(size - 1200) < 150)
    return {
      string: -1,
      midi: heard,
      cents,
      verdict: 'lost',
      say: 'Check the tuning',
      more: `An octave ${cents < 0 ? 'below' : 'above'} ${name}`,
    };
  if (strings.length && chosen < 0 && size > FAR) {
    const lowG = heard >= 54 && heard <= 56 && strings.includes(67) && strings.includes(60);
    return {
      string: -1,
      midi: heard,
      cents,
      verdict: 'lost',
      say: lowG ? 'Low G string?' : 'Which string?',
      more: lowG ? 'Choose Low G above' : 'Tap its name below',
    };
  }
  if (size <= IN_TUNE) return { string, midi, cents, verdict: 'ok', say: 'In tune', more: 'Leave it there' };
  const low = cents < 0,
    side = low ? 'low' : 'high',
    steps = Math.round(size / 100),
    more =
      size > 150
        ? `${steps} half steps ${side}`
        : size > 50
          ? `Too ${side}`
          : size > 15
            ? `A little ${side}`
            : `A hair ${side}`;
  return { string, midi, cents, verdict: side, say: low ? 'Tighten' : 'Loosen', more };
}
