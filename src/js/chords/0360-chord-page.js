/* The Chords page */
let chordRoot = 0,
  chordKind = CHORD_KINDS[0],
  shapeAt = 0;
function drawChordPage(view) {
  const shapes = chordShapes(chordRoot, chordKind);
  shapeAt = Math.min(shapeAt, shapes.length - 1);
  const shape = shapes[shapeAt],
    name = chordName(chordRoot, chordKind),
    chord = { root: chordRoot, kind: chordKind };
  const t = tuning();
  view.innerHTML = `<h2 class="sr">Chords</h2>
    <div class="roots" role="group" aria-label="Root note">${ROOTS.map((r, i) => `<button data-root="${i}" aria-pressed="${i === chordRoot}">${r}</button>`).join('')}</div>
    <section class="chord-card">
      <div class="chord-big">${chordPicture(shape, { label: name, names: shapeNames(shape, chord) })}</div>
      <div class="chord-info">
        <h3>${name}</h3><p>${ROOTS[chordRoot]} ${chordKind.name}</p>
        <p class="spelled">${spellChord(chordRoot, chordKind).join(' ')}</p>
        ${progress.chords[name] ? '<p class="passed">You’ve played this one clean</p>' : ''}
        <div class="stepper places" role="group" aria-label="Places on the neck"><button id="shapeBack" aria-label="Previous place" ${shapeAt ? '' : 'disabled'}>‹</button><output>${shapeAt + 1} of ${shapes.length}</output><button id="shapeNext" aria-label="Next place" ${shapeAt < shapes.length - 1 ? '' : 'disabled'}>›</button></div>
        <button class="btn" id="chordHear">Hear it</button>
        <button class="btn" id="chordCheck">Check mine</button>
      </div>
      <div class="check-box" id="chordCheckBox" hidden></div>
    </section>
    <h3 class="section">Every ${ROOTS[chordRoot]} chord</h3>
    <div class="kinds">${CHORD_KINDS.map(
      (k, i) =>
        `<button data-kind="${i}" aria-pressed="${k === chordKind}" aria-label="${chordName(chordRoot, k)}"><b>${chordName(chordRoot, k)}</b>${chordPicture(chordShapes(chordRoot, k)[0], { small: true })}</button>`
    ).join('')}</div>
    <label class="tick"><input type="checkbox" id="lefty" ${settings.lefty ? 'checked' : ''}>Left-handed ukulele</label>
    <p class="fine">Numbers are fingers: 1 index, 2 middle, 3 ring, 4 little. Circles at the top are open strings. ${
      t.id === 'high-g' || !t.strings.length
        ? ''
        : `These are for your chosen tuning, ${t.name} (${t.strings.map(noteName).join(' ')}).`
    }</p>`;
  const redraw = () => {
    closeBusy();
    drawChordPage(view);
  };
  view.querySelector('.roots').onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    chordRoot = +b.dataset.root;
    shapeAt = 0;
    redraw();
    view.querySelector(`[data-root="${chordRoot}"]`).focus({ preventScroll: true });
  };
  view.querySelector('.kinds').onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    chordKind = CHORD_KINDS[+b.dataset.kind];
    shapeAt = 0;
    redraw();
    scrollTo({ top: 0, behavior: still.matches ? 'auto' : 'smooth' });
  };
  const turn = by => () => {
    shapeAt += by;
    redraw();
  };
  $('shapeBack').onclick = turn(-1);
  $('shapeNext').onclick = turn(1);
  $('chordHear').onclick = () => {
    if (mic.state !== 'on') audioRole('playback');
    const freqs = shapeNotes(shape).map(m => noteFreq(m, settings.a4));
    playNotes(freqs, [0, 1, 2, 3], 0.28);
  };
  $('chordCheck').onclick = () => {
    $('chordCheckBox').hidden = false;
    $('chordCheck').hidden = true;
    openCheck($('chordCheckBox'), chordCheckNotes(shape, chord), () => passChord(name));
    startMic();
  };
  $('lefty').onchange = e => {
    settings.lefty = e.target.checked;
    saveSettings();
    drawStrings();
    redraw();
  };
}
