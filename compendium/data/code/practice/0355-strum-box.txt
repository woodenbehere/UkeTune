/* The strum-along box: the beat, the chord now and the chord next */
const PATTERNS = {
  2: [
    ['Down', 'D.D.'],
    ['Down-up', 'DUDU'],
  ],
  3: [
    ['Down', 'D.D.D.'],
    ['Waltz', 'D.DUDU'],
    ['Picking', '432123'],
  ],
  4: [
    ['Down', 'D.D.D.D.'],
    ['Down-up', 'D.DUD.DU'],
    ['Island', 'D.DU.UDU'],
    ['Picking', '43214321'],
  ],
};
/* the speed and strum last used for each song: { id: { bpm, pattern } } */
const SPEEDS_KEY = 'uketune_speeds',
  SLOWEST = 40,
  FASTEST = 160;
let speeds = {};
try {
  speeds = JSON.parse(localStorage.getItem(SPEEDS_KEY)) || {};
} catch (e) {}
function lastSpeed(id, beats) {
  const { bpm, pattern } = speeds[id] || {},
    last = {};
  if (Number.isInteger(bpm) && bpm >= SLOWEST && bpm <= FASTEST) last.bpm = bpm;
  if (PATTERNS[beats].some(p => p[1] === pattern)) last.pattern = pattern;
  return last;
}
function saveSpeed(id, bpm, pattern) {
  speeds[id] = { bpm, pattern };
  try {
    localStorage.setItem(SPEEDS_KEY, JSON.stringify(speeds));
  } catch (e) {}
}

/* 'C C7 F' → bars, one chord each */
const plainBars = text => text.split(' ').map(name => ({ chords: [{ name, beat: 0 }] }));

/* box: an element to fill. plan: { bars, beats, pattern, bpm, loops, pick, strip, remember, onBar, onEnd }.
   pick: offer a choice of patterns. strip: show the bars as a row of chord names. remember: a song's id, to keep its speed and strum. */
function openStrum(box, plan) {
  const beats = plan.beats || 4;
  let { pattern, bpm } = { ...plan, ...(plan.remember && lastSpeed(plan.remember, beats)) },
    shown = '',
    was = null;
  const names = PATTERNS[beats];
  box.innerHTML = `${plan.strip ? `<div class="bar-strip">${plan.bars.map(b => `<span>${b.chords[0].name}</span>`).join('')}</div>` : ''}
    <div class="strum-now"><div class="now-chord"></div><div class="strokes" aria-hidden="true"></div><div class="next-chord"></div></div>
    <div class="strum-row"><button class="btn primary strum-go">Start</button>
      <div class="stepper" role="group" aria-label="Speed, beats a minute"><button class="slower" aria-label="Slower">−</button><output></output><button class="faster" aria-label="Faster">+</button></div></div>
    <div class="strum-row">${plan.pick ? `<label class="pick">Strum<select>${names.map(([n, p]) => `<option value="${p}">${n}</option>`).join('')}</select></label>` : ''}
      <label class="tick"><input type="checkbox" ${backing ? 'checked' : ''}>Hear the chords</label></div>`;
  const q = s => box.querySelector(s);
  const speed = by => {
    bpm = Math.max(SLOWEST, Math.min(FASTEST, bpm + by));
    if (beat) beat.bpm = bpm;
    q('output').textContent = bpm + ' bpm';
    if (by) remember();
  };
  const drawStrokes = () =>
    (q('.strokes').innerHTML = [...pattern]
      .map(
        (c, i) =>
          `<i class="${i % 2 ? 'off' : 'on'}">${c === 'D' ? '↓' : c === 'U' ? '↑' : c === '.' ? '·' : c}<em>${i % 2 ? '&amp;' : i / 2 + 1}</em></i>`
      )
      .join(''));
  const remember = () => plan.remember && saveSpeed(plan.remember, bpm, pattern);
  q('.slower').onclick = () => speed(-4);
  q('.faster').onclick = () => speed(4);
  q('input').onchange = e => {
    backing = e.target.checked;
    try {
      localStorage.setItem(SOUND_KEY, backing ? 'on' : 'off');
    } catch (err) {}
    if (!backing && beat) hush(audio.currentTime);
  };
  if (plan.pick) {
    q('select').value = pattern;
    q('select').onchange = e => {
      pattern = e.target.value;
      remember();
      if (beat) beat.pattern = pattern;
      drawStrokes();
    };
  }
  speed(0);
  drawStrokes();
  q('.strum-go').onclick = () => {
    if (beat) return stopBeat();
    startBeat({ ...plan, beats, pattern, bpm, onEnd: plan.onEnd });
  };
  // the chords in the order they come, to find the next one
  const flow = plan.bars.flatMap((b, bar) => b.chords.map(c => ({ ...c, bar })));
  const show = (el, name, word) =>
    (el.innerHTML = name
      ? `<small>${word}</small><b>${name}</b>${chordPicture(namedShape(name), { label: name })}`
      : `<small>${word}</small>`);
  eachFrame = () => {
    const at = beatNow(),
      playingBar = at ? at.bar : -1,
      eighth = at ? at.eighth : 0;
    const first = flow.find(c => c.name);
    let now = first.name,
      next = null;
    if (playingBar >= 0) {
      const i = flow.findLastIndex(c => c.bar < playingBar || (c.bar === playingBar && c.beat * 2 <= eighth));
      now = i >= 0 ? flow[i].name : null;
      const loopsLeft = at.step < plan.bars.length * ((plan.loops || 1) - 1) * beats * 2;
      next =
        flow.slice(i + 1).find(c => c.name && c.name !== now) ||
        (loopsLeft ? flow.find(c => c.name && c.name !== now) : null);
    } else next = flow.find(c => c.name && c.name !== now);
    const key = `${now}|${next && next.name}|${at ? playingBar + '.' + eighth : ''}|${settings.tuning}`;
    if (key === shown) return;
    shown = key;
    const chords = `${now}|${next && next.name}|${playingBar < 0}`;
    if (chords !== was) {
      was = chords;
      show(q('.now-chord'), now, at && playingBar < 0 ? 'Get ready' : now ? 'Now' : 'Wait');
      show(q('.next-chord'), next && next.name, next ? 'Next' : '');
    }
    q('.strum-go').textContent = at || beat ? 'Stop' : 'Start';
    [...q('.strokes').children].forEach((el, i) => el.classList.toggle('lit', !!at && i === eighth));
    q('.strokes').classList.toggle('counting', !!at && playingBar < 0);
    if (plan.strip) [...q('.bar-strip').children].forEach((el, i) => el.classList.toggle('lit', i === playingBar));
    if (plan.onBar) plan.onBar(playingBar);
  };
}
