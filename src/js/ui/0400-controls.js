/* Start, stop, the tuning, concert pitch and the reference notes */
$('startBtn').onclick = startMic;
$('stopBtn').onclick = () => {
  stopMic();
  forget();
};
$('hearBtn').onclick = () => {
  if (playing) return stopNotes();
  if (mic.state !== 'on') audioRole('playback');
  const { strings } = tuning(),
    which = !strings.length ? [-1] : chosen < 0 ? strings.map((m, i) => i) : [chosen];
  playNotes(
    which.map(i => noteFreq(i < 0 ? 69 : strings[i], settings.a4)),
    which
  );
};
function freshStart() {
  stopNotes();
  chosen = -1;
  tuned = [false, false, false, false];
  forget();
  drawStrings();
}
$('tuning').innerHTML = TUNINGS.map(
  t => `<option value="${t.id}">${t.name}${t.strings.length ? ': ' + t.strings.map(noteName).join(' ') : ''}</option>`
).join('');
$('tuning').value = settings.tuning;
function useTuning(id) {
  settings.tuning = id;
  $('tuning').value = id;
  saveSettings();
  freshStart();
}
$('tuning').onchange = () => useTuning($('tuning').value);
function setA4(hz) {
  settings.a4 = Math.max(A4_MIN, Math.min(A4_MAX, hz));
  saveSettings();
  drawA4();
  freshStart();
}
function drawA4() {
  $('a4').textContent = `${settings.a4} Hz`;
  $('a4Down').disabled = settings.a4 <= A4_MIN;
  $('a4Up').disabled = settings.a4 >= A4_MAX;
  $('a4Reset').hidden = settings.a4 === 440;
}
$('a4Down').onclick = () => setA4(settings.a4 - 1);
$('a4Up').onclick = () => setA4(settings.a4 + 1);
$('a4Reset').onclick = () => setA4(440);
