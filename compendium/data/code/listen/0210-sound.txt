/* Sound out: the plucked reference notes */
let audio = null,
  playing = null; // { strings, freqs, from, step, until, nodes } while notes are sounding
const NOTE_SECONDS = 2.2;

/* browsers only allow sound after a tap, so this is first called from one */
function wakeAudio() {
  if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
  if (audio.state !== 'running') audio.resume().catch(() => {});
  return audio;
}
/* iPhones: play even with the ring switch off, and not through the tiny ear speaker while the microphone is on */
function audioRole(role) {
  try {
    if (navigator.audioSession) navigator.audioSession.type = role;
  } catch (e) {}
}
/* a string-like tone: exact overtones, the higher ones fading sooner */
function pluckWave(freq, sampleRate) {
  const n = Math.floor(NOTE_SECONDS * sampleRate),
    wave = new Float32Array(n);
  for (let k = 1; k <= 8 && k * freq < sampleRate / 2; k++) {
    const loud = 0.42 / Math.pow(k, 1.4),
      fade = (1.3 + 0.9 * k) / sampleRate,
      turn = (2 * Math.PI * freq * k) / sampleRate;
    for (let i = 0; i < n; i++) wave[i] += loud * Math.exp(-fade * i) * Math.sin(turn * i);
  }
  const rise = 0.004 * sampleRate,
    fall = 0.15 * sampleRate;
  for (let i = 0; i < n; i++) wave[i] *= Math.min(1, i / rise, (n - 1 - i) / fall);
  return wave;
}
/* play notes one after another; strings says which string each belongs to, so it can be shown; step is the
   seconds between them */
function playNotes(freqs, strings, step = freqs.length > 1 ? 1.1 : NOTE_SECONDS) {
  stopNotes();
  const ctx = wakeAudio(),
    from = ctx.currentTime + 0.08;
  const nodes = freqs.map((f, i) => {
    const wave = pluckWave(f, ctx.sampleRate),
      buffer = ctx.createBuffer(1, wave.length, ctx.sampleRate),
      node = ctx.createBufferSource();
    buffer.copyToChannel(wave, 0);
    node.buffer = buffer;
    // notes that overlap add up, so play them softer, and softest when they start almost together
    const gain = ctx.createGain();
    gain.gain.value = step < 0.1 ? 0.34 : step < 1 ? 0.45 : 1;
    node.connect(gain).connect(ctx.destination);
    node.start(from + i * step);
    return node;
  });
  playing = { strings, freqs, from, step, until: from + (freqs.length - 1) * step + NOTE_SECONDS, nodes };
}
/* A chord: strummed down in one sweep, or plucked slowly enough to hear each string. box holds the two buttons. */
const STRUM_STEP = 0.022,
  PLUCK_STEP = 0.28;
const chordButtons =
  '<div class="pair"><button class="btn" data-play="strum">Strum</button><button class="btn" data-play="pluck">Pluck</button></div>';
function wireChordButtons(box, shape) {
  for (const b of box.querySelectorAll('[data-play]'))
    b.onclick = () => {
      if (mic.state !== 'on') audioRole('playback');
      const freqs = shapeNotes(shape).map(m => noteFreq(m, settings.a4));
      playNotes(freqs, [0, 1, 2, 3], b.dataset.play === 'strum' ? STRUM_STEP : PLUCK_STEP);
    };
}
function stopNotes() {
  if (!playing) return;
  for (const n of playing.nodes)
    try {
      n.stop();
    } catch (e) {}
  playing = null;
}
/* the string sounding now, or -1; clears up when the last note ends */
function playingString() {
  if (!playing) return -1;
  if (audio.currentTime >= playing.until) {
    playing = null;
    return -1;
  }
  const i = Math.floor((audio.currentTime - playing.from) / playing.step);
  return playing.strings[Math.max(0, Math.min(playing.strings.length - 1, i))];
}
