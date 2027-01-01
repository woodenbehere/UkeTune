/* The listening box: pluck these notes, one at a time */
let eachFrame = null; // what the open page wants done on every frame

/* The notes for a chord's shape, or a list of [string, fret] */
const checkNotes = list =>
  list.map(([string, fret]) => ({
    string,
    fret,
    midi: chordStrings()[string] + fret,
    octaves: string === 0,
    name: noteName(chordStrings()[string] + fret),
  }));

/* box: an element to fill. onPass runs once, when every note has been heard. */
function openCheck(box, notes, onPass) {
  let checker = makeChecker(notes, settings.a4),
    last = 0,
    shown = '';
  box.innerHTML = `<div class="check-notes">${notes
    .map(
      n =>
        `<div class="check-note"><b>${n.name}</b><span>${noteName(chordStrings()[n.string])} string<br>${n.fret ? 'fret ' + n.fret : 'open'}</span></div>`
    )
    .join('')}</div><p class="check-say" role="status"></p><button class="btn primary check-go"></button>`;
  const say = box.querySelector('.check-say'),
    go = box.querySelector('.check-go'),
    cells = [...box.querySelectorAll('.check-note')];
  go.onclick = () => {
    if (mic.state === 'on' && audio.state === 'running' && !checker.done) return stopMic();
    if (checker.done) checker = makeChecker(notes, settings.a4);
    startMic();
  };
  eachFrame = now => {
    const on = mic.state === 'on' && audio.state === 'running';
    if (on && !playing && !checker.done && now - last > 38) {
      last = now;
      checker.hear(hearWave(), audio.sampleRate, now);
      if (checker.done) {
        stopMic();
        if (navigator.vibrate) navigator.vibrate(60);
        onPass();
      }
    }
    const n = notes[checker.at];
    const words = checker.done
      ? 'Every note rang clear. Well done!'
      : mic.state === 'asking'
        ? 'Allow the microphone to go on.'
        : mic.trouble ||
          (!on
            ? 'Tap the button, then pluck the notes in order.'
            : checker.wrong
              ? checker.wrong === chordStrings()[n.string] && n.fret
                ? `That sounded like the open string. Press just behind fret ${n.fret}.`
                : `That was ${noteName(checker.wrong)}. Listening for ${n.name}: the ${noteName(chordStrings()[n.string])} string, ${n.fret ? 'fret ' + n.fret : 'open'}.`
              : `Pluck the ${noteName(chordStrings()[n.string])} string${n.fret ? ', fret ' + n.fret : ', open'}.`);
    const key = `${checker.at}|${on}|${words}`;
    if (key === shown) return;
    shown = key;
    say.textContent = words;
    say.classList.toggle('good', checker.done);
    go.textContent = checker.done ? 'Check again' : on ? 'Stop listening' : 'Listen to me';
    cells.forEach((el, i) => {
      el.classList.toggle('done', i < checker.at);
      el.classList.toggle('next', on && i === checker.at);
    });
  };
}
/* a chord's notes, string by string, spelled as in the chord */
const chordCheckNotes = (shape, chord) => {
  const names = shapeNames(shape, chord);
  return checkNotes(shape.frets.map((f, s) => [s, f])).map((n, i) => ({ ...n, name: names[i] }));
};
function passChord(name) {
  practiced(today => {
    if (!progress.chords[name]) progress.chords[name] = today;
  });
}
