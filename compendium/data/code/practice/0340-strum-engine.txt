/* Keeping the beat: the clock behind every strum-along */
/* Notes are handed to the phone's sound clock a moment early, which keeps time far better than the screen can.
   bars: [{ chords: [{ name, beat }] }], with beat counted from 0. */
let beat = null;
const SOUND_KEY = 'uketune_backing';
let backing = true;
try {
  backing = localStorage.getItem(SOUND_KEY) !== 'off';
} catch (e) {}
const buffers = new Map();

function startBeat({ bars, beats, pattern, bpm, loops = 1, onEnd }) {
  stopBeat();
  stopNotes();
  const ctx = wakeAudio();
  audioRole('playback');
  const out = ctx.createGain();
  out.connect(ctx.destination);
  beat = {
    bars,
    beats,
    pattern,
    bpm,
    loops,
    onEnd,
    out,
    next: ctx.currentTime + 0.15,
    step: -beats * 2,
    log: [],
    ringing: [],
  };
  beat.timer = setInterval(fillBeat, 25);
  fillBeat();
  holdScreen();
}
function stopBeat() {
  if (!beat) return;
  clearInterval(beat.timer);
  beat.out.gain.setTargetAtTime(0, audio.currentTime, 0.02);
  const out = beat.out;
  setTimeout(() => out.disconnect(), 300);
  beat = null;
  letScreenSleep();
}
function chordAt(bar, eighth) {
  let name = null;
  for (const c of bar.chords) if (c.beat * 2 <= eighth) name = c.name;
  return name;
}
/* step counts eighth notes from the first bar; the count-in is below zero */
function fillBeat() {
  const b = beat,
    per = b.beats * 2,
    total = b.bars.length * b.loops * per;
  while (b.next < audio.currentTime + 0.18) {
    if (b.step > total) return;
    const at = b.next,
      step = b.step,
      eighth = ((step % per) + per) % per,
      bar = step < 0 ? -1 : Math.floor(step / per) % b.bars.length;
    b.log.push({ at, step, bar, eighth });
    if (step < total) {
      if (eighth % 2 === 0) click(at, eighth === 0, step < 0);
      if (bar >= 0 && backing) {
        const name = chordAt(b.bars[bar], eighth),
          stroke = b.pattern[eighth];
        if (name && stroke !== '.') strumAt(at, namedShape(name), stroke);
        else if (!name) hush(at);
      }
    }
    b.next += 30 / b.bpm;
    b.step++;
  }
}
function click(at, strong, counting) {
  const o = audio.createOscillator(),
    g = audio.createGain();
  o.frequency.value = strong ? 1568 : 1175;
  g.gain.setValueAtTime((counting ? 0.35 : 0.13) * (strong ? 1 : 0.7), at);
  g.gain.exponentialRampToValueAtTime(0.0001, at + 0.05);
  o.connect(g).connect(beat.out);
  o.start(at);
  o.stop(at + 0.06);
}
function hush(at, string = -1) {
  beat.ringing = beat.ringing.filter(r => {
    if (string >= 0 && r.string !== string) return true;
    r.gain.gain.setTargetAtTime(0, at, 0.012);
    return false;
  });
}
function pluckBuffer(midi) {
  const freq = noteFreq(midi, settings.a4),
    key = freq.toFixed(2);
  if (!buffers.has(key)) {
    const wave = pluckWave(freq, audio.sampleRate),
      buf = audio.createBuffer(1, wave.length, audio.sampleRate);
    buf.copyToChannel(wave, 0);
    buffers.set(key, buf);
  }
  return buffers.get(key);
}
/* stroke: D down, U up (lighter, and from the other side), or a string's number to pluck only that one */
function strumAt(at, shape, stroke) {
  const one = '4321'.indexOf(stroke),
    order = one >= 0 ? [one] : stroke === 'U' ? [3, 2, 1] : [0, 1, 2, 3],
    notes = shapeNotes(shape);
  order.forEach((s, i) => {
    const when = at + i * 0.011,
      node = audio.createBufferSource(),
      gain = audio.createGain();
    hush(when, s);
    node.buffer = pluckBuffer(notes[s]);
    gain.gain.setValueAtTime(one >= 0 ? 0.6 : stroke === 'U' ? 0.2 : 0.32, when);
    node.connect(gain).connect(beat.out);
    node.start(when);
    beat.ringing.push({ string: s, gain });
  });
}
/* what is sounding right now: { bar, eighth, step }; bar is -1 in the count-in. Ends the run when it's over. */
function beatNow() {
  if (!beat || !audio) return null;
  while (beat.log.length > 1 && beat.log[1].at <= audio.currentTime) beat.log.shift();
  const now = beat.log[0];
  if (now && now.at <= audio.currentTime && now.step >= beat.bars.length * beat.loops * beat.beats * 2) {
    const end = beat.onEnd;
    stopBeat();
    if (end) end();
    return null;
  }
  return now || null;
}
