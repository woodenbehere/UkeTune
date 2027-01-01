/* Listening, many times a second */
let heard = [], // the last few pitches, newest last: { freq, at }
  reading = null, // what judge() made of them
  readingAt = 0,
  lastListen = 0,
  loud = 0,
  steady = { verdict: '', string: -2, since: 0, told: false },
  resting = ''; // what was drawn when everything came to rest

function forget() {
  resting = '';
  heard = [];
  reading = null;
  steady = { verdict: '', string: -2, since: 0, told: false };
}
function listen(now) {
  const wave = hearWave().subarray(4096), // the newest half is plenty for one string
    freq = findPitch(wave, audio.sampleRate);
  loud = loudness(wave);
  heard = heard.filter(h => now - h.at < 350);
  if (!freq) return;
  heard.push({ freq, at: now });
  if (heard.length < 4) return;
  // the middle of the recent pitches, so one stray reading can't throw the needle
  const sorted = heard.map(h => h.freq).sort((a, b) => a - b),
    middle = sorted[sorted.length >> 1];
  const agree = sorted.filter(f => Math.abs(1200 * Math.log2(f / middle)) < 40).length;
  if (agree < sorted.length * 0.6) return;
  reading = judge(middle, tuning().strings, chosen, settings.a4);
  reading.freq = middle;
  readingAt = now;
  if (reading.verdict !== steady.verdict || reading.string !== steady.string)
    steady = { verdict: reading.verdict, string: reading.string, since: now, told: false };
  if (now - steady.since > 450 && !steady.told) settle();
}
/* a verdict has held for half a second: tick or untick the string, and say it for screen readers */
function settle() {
  steady.told = true;
  const { verdict, string, midi, say, more } = reading;
  if (string >= 0) {
    if (verdict === 'ok' && !tuned[string] && navigator.vibrate) navigator.vibrate(40);
    tuned[string] = verdict === 'ok';
  }
  $('spoken').textContent = `${noteName(midi)}. ${say}. ${more}.`;
}

function frame(now) {
  requestAnimationFrame(frame);
  if (document.hidden) return;
  if (page === 'tuner') drawTuner(now);
  else if (eachFrame) {
    playingString(); // clears up after the last note
    eachFrame(now);
  }
}
/* With nothing to hear and nothing moving, there's nothing to draw: this names everything the picture depends on, or is
   empty while something is going on */
function restingPicture() {
  if (playing || reading || (mic.state === 'on' && audio.state === 'running')) return '';
  if (needleAt || swing.some(s => s > 0.05)) return '';
  return [mic.state, mic.trouble, chosen, tuned, settings.tuning, settings.lefty].join('|');
}
function drawTuner(now) {
  const rest = restingPicture();
  if (rest && rest === resting) return;
  resting = rest;
  const sounding = playingString(),
    on = mic.state === 'on' && audio.state === 'running'; // iPhones can pause the sound until the next tap
  if (playing)
    forget(); // don't tune the phone's own speaker
  else if (on && now - lastListen > 38) {
    lastListen = now;
    listen(now);
  }
  if (reading && now - readingAt > 5000) forget();
  const fresh = reading && now - readingAt < 400,
    strings = tuning().strings;
  $('stage').dataset.state = playing ? 'playing' : reading ? reading.verdict : on ? 'waiting' : 'off';
  $('stage').classList.toggle('faded', !!reading && !fresh);
  $('startBtn').hidden = on || !!playing;
  $('words').hidden = !on && !playing;
  $('stopBtn').hidden = mic.state !== 'on';
  setText(
    'startSay',
    mic.state === 'asking'
      ? 'Allow the microphone'
      : mic.trouble || (mic.state === 'on' ? 'Tap to go on' : 'Tap to start')
  );
  $('startBtn').classList.toggle('trouble', !!mic.trouble);
  if (playing) {
    const midi = sounding < 0 ? 69 : strings[sounding];
    drawWords(noteName(midi), String(noteOctave(midi)), 'Listen', 'Match this note', noteFreq(midi, settings.a4));
  } else if (reading) {
    const { midi, say, more, freq } = reading;
    drawWords(noteName(midi), String(noteOctave(midi)), say, more, freq);
  } else if (chosen >= 0) {
    drawWords(noteName(strings[chosen]), String(noteOctave(strings[chosen])), 'Pluck it', 'Let it ring');
  } else drawWords('', '', strings.length ? 'Pluck a string' : 'Play a note', 'Let it ring');
  drawRingAt(playing ? null : reading);
  const active = playing ? sounding : reading && fresh ? reading.string : -1;
  drawBridge(playing ? sounding : reading ? reading.string : -1);
  drawSwing(active, playing ? 0.05 : loud, now);
}
