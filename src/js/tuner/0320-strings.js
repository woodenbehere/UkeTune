/* The four strings and the bridge */
const STRING_X = [66, 142, 218, 294];
let chosen = -1, // the string being tuned, or -1 for "whichever you pluck"
  tuned = [false, false, false, false];

/* new tuning, new letters on the bridge */
function drawStrings() {
  const strings = tuning().strings;
  $('stage').classList.toggle('any-note', !strings.length);
  $('bridge').innerHTML = strings
    .map(
      (m, i) =>
        `<button data-string="${i}" aria-pressed="false"><span class="peg-note">${noteName(m)}</span><span class="peg-mark" aria-hidden="true"></span></button>`
    )
    .join('');
  drawBridge(-1);
}
function drawBridge(active) {
  const strings = tuning().strings;
  $('bridge')
    .querySelectorAll('button')
    .forEach((b, i) => {
      b.classList.toggle('tuned', tuned[i]);
      b.classList.toggle('active', active === i);
      b.setAttribute('aria-pressed', chosen === i);
      b.setAttribute('aria-label', `String ${4 - i}, ${noteName(strings[i])}${tuned[i] ? ', in tune' : ''}`);
    });
  const all = strings.length && tuned.every(Boolean);
  const hint = !strings.length
    ? 'Shows the nearest note, whatever you play.'
    : all
      ? 'All four are in tune. Go round once more: tightening one string can loosen the others.'
      : chosen < 0
        ? 'Pluck any string, or tap its name to tune only that one.'
        : `Tuning only the ${noteName(strings[chosen])} string.`;
  if ($('hint').textContent !== hint) $('hint').textContent = hint;
  $('autoBtn').hidden = chosen < 0;
  const hear = !strings.length ? 'Hear A' : chosen < 0 ? 'Hear all four' : `Hear ${noteName(strings[chosen])}`;
  setText('hearBtn', playing ? 'Stop the note' : hear);
}
/* a plucked string is drawn swinging, as wide as it is loud */
const swing = [0, 0, 0, 0];
const still = matchMedia('(prefers-reduced-motion: reduce)');
function drawSwing(active, loud, now) {
  $('strings')
    .querySelectorAll('path')
    .forEach((p, i) => {
      const goal = active === i ? Math.min(9, 2 + loud * 90) : 0;
      swing[i] += (goal - swing[i]) * (goal > swing[i] ? 0.5 : 0.08);
      const x = STRING_X[i],
        bend = still.matches || swing[i] < 0.1 ? 0 : swing[i] * Math.sin(now / 9 + i);
      p.setAttribute('d', `M${x} ${p.dataset.top}Q${(x + bend * 2).toFixed(1)} 330 ${x} 440`);
      p.classList.toggle('active', active === i);
    });
}
function choose(i) {
  chosen = i;
  forget();
}
$('bridge').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  const i = +b.dataset.string;
  choose(chosen === i ? -1 : i);
};
$('autoBtn').onclick = () => choose(-1);
