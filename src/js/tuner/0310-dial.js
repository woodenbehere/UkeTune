/* The sound hole: the ring of shell around it is the scale */
const SVG_NS = 'http://www.w3.org/2000/svg',
  HOLE = { x: 180, y: 176, r: 116 },
  TICKS = 41, // one every 2.5 cents, from 50 low to 50 high
  SWEEP = 120; // degrees from the middle to either end
const ticks = [];
let needleAt = 0;

(function drawRing() {
  const ring = $('ring');
  for (let i = 0; i < TICKS; i++) {
    const cents = (i - (TICKS - 1) / 2) * 2.5,
      long = cents % 25 === 0;
    const t = document.createElementNS(SVG_NS, 'line');
    t.setAttribute('x1', HOLE.x);
    t.setAttribute('x2', HOLE.x);
    t.setAttribute('y1', HOLE.y - HOLE.r - 9);
    t.setAttribute('y2', HOLE.y - HOLE.r - (cents === 0 ? 42 : long ? 36 : 29));
    t.setAttribute('transform', `rotate(${(cents / 50) * SWEEP} ${HOLE.x} ${HOLE.y})`);
    // shell shifts colour as you look along it
    t.style.setProperty('--shell', `hsl(${178 + 62 * Math.sin(i * 0.9) + 40 * Math.sin(i * 0.37)} 58% 62%)`);
    ring.append(t);
    ticks.push({ el: t, cents });
  }
})();

/* reading: from judge(), or null. The ring lights from the middle out to the needle. */
function drawRingAt(reading) {
  const shown = reading && reading.verdict !== 'lost';
  const c = shown ? Math.max(-50, Math.min(50, reading.cents)) : 0;
  needleAt += (c - needleAt) * 0.28;
  if (Math.abs(c - needleAt) < 0.05) needleAt = c;
  $('needle').setAttribute('transform', `rotate(${((needleAt / 50) * SWEEP).toFixed(2)} ${HOLE.x} ${HOLE.y})`);
  $('needle').style.opacity = shown ? 1 : 0;
  const ok = shown && reading.verdict === 'ok';
  for (const t of ticks) {
    const lit =
      shown && (ok || (needleAt < 0 ? t.cents <= 0 && t.cents >= needleAt : t.cents >= 0 && t.cents <= needleAt));
    t.el.classList.toggle('lit', !!lit);
  }
}
const setText = (id, text) => {
  if ($(id).textContent !== text) $(id).textContent = text;
};
/* the words in the hole: a big note with an octave number, what to do, and two lines of detail */
function drawWords(note, octave, say, more, hz) {
  setText('hz', hz ? hz.toFixed(1) + ' Hz' : '');
  setText('noteName', note.charAt(0));
  setText('noteSharp', note.slice(1));
  setText('noteOctave', octave);
  setText('say', say);
  setText('more', more);
}
