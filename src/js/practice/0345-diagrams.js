/* Chord pictures */
/* The fretboard standing up, as on paper charts. names: the notes, to write under the strings. On the nut: o for an open string. Numbers are fingers. */
function chordPicture(shape, { label = '', names = null, small = false } = {}) {
  const X = s => 30 + (settings.lefty ? 3 - s : s) * 26,
    rows = 4,
    from = shape.high <= 4 ? 1 : shape.low,
    Y = f => 34 + (f - from + 0.5) * 30;
  const words = `${label ? label + ': ' : ''}${shape.frets.map((f, s) => `string ${4 - s} ${f ? 'fret ' + f : 'open'}`).join(', ')}`;
  let g = `<rect class="wood" x="22" y="34" width="94" height="${rows * 30}" rx="3"/>`;
  for (let i = 0; i <= rows; i++) g += `<line class="fret" x1="22" x2="116" y1="${34 + i * 30}" y2="${34 + i * 30}"/>`;
  if (from === 1) g += `<rect class="nut" x="21" y="29" width="96" height="6" rx="2"/>`;
  else g += `<text class="place" x="16" y="${Y(from) + 5}" text-anchor="end">${from}</text>`;
  for (let s = 0; s < 4; s++) g += `<line class="string" x1="${X(s)}" x2="${X(s)}" y1="34" y2="${34 + rows * 30}"/>`;
  if (shape.barre) {
    const [a, b] = shape.barre.map(X).sort((p, q) => p - q);
    g += `<rect class="dot" x="${a - 11}" y="${Y(shape.low) - 11}" width="${b - a + 22}" height="22" rx="11"/>`;
  }
  shape.frets.forEach((f, s) => {
    if (!f) g += `<circle class="open" cx="${X(s)}" cy="17" r="6.5"/>`;
    else g += `<circle class="dot" cx="${X(s)}" cy="${Y(f)}" r="11"/>`;
    if (f && !small) g += `<text class="finger" x="${X(s)}" y="${Y(f) + 5.5}">${shape.fingers[s]}</text>`;
    if (names) g += `<text class="under" x="${X(s)}" y="${34 + rows * 30 + 20}">${names[s]}</text>`;
  });
  return `<svg class="chord-pic" viewBox="0 0 126 ${names ? 180 : 160}" role="img" aria-label="${words}">${g}</svg>`;
}

/* drawings for the lessons */
const PICTURES = {
  parts: () => {
    const tag = (x, y, tx, text) =>
      `<path class="lead" d="M${x} ${y}H${tx + (tx > x ? -6 : 6)}"/><text x="${tx}" y="${y + 5}" ${tx > x ? '' : 'text-anchor="end"'}>${text}</text>`;
    return `<svg class="lesson-pic" viewBox="-18 0 364 400" role="img" aria-label="The parts of a ukulele: tuning pegs, headstock, nut, frets, fretboard, sound hole, strings, bridge">
      <path class="body" d="M170 190c34 0 54 16 54 44 0 20-12 26-8 42 4 14 30 24 30 58 0 38-32 56-76 56s-76-18-76-56c0-34 26-44 30-58 4-16-8-22-8-42 0-28 20-44 54-44z"/>
      <path class="neck" d="M157 72h26v170h-26zM152 22h36l-4 50h-28z"/>
      ${[92, 110, 127, 143, 158, 172, 185, 197, 208, 218].map(y => `<path class="wire" d="M157 ${y}h26"/>`).join('')}
      <path class="nut" d="M156 70h28v5h-28z"/><circle class="peg" cx="147" cy="34" r="6"/><circle class="peg" cx="147" cy="54" r="6"/><circle class="peg" cx="193" cy="34" r="6"/><circle class="peg" cx="193" cy="54" r="6"/>
      <circle class="shell" cx="170" cy="268" r="27"/><circle class="deep" cx="170" cy="268" r="21"/>
      <path class="neck" d="M142 336h56v12h-56z"/>${[161, 167, 173, 179].map(x => `<path class="gut" d="M${x} 72V340"/>`).join('')}
      ${tag(199, 44, 240, 'Tuning pegs')}${tag(186, 72, 240, 'Nut')}${tag(183, 127, 240, 'Frets')}${tag(198, 342, 262, 'Bridge')}
      ${tag(154, 62, 104, 'Headstock')}${tag(157, 165, 104, 'Fretboard')}${tag(143, 268, 84, 'Sound hole')}${tag(161, 312, 84, 'Strings')}
    </svg>`;
  },
  tab: () =>
    `<svg class="lesson-pic" viewBox="0 0 340 150" role="img" aria-label="An example of tab: open C string, then C string second fret, then open E string">
      ${['A', 'E', 'C', 'G'].map((n, i) => `<text x="20" y="${35 + i * 26}">${n}</text><path class="lead" d="M42 ${30 + i * 26}H325"/>`).join('')}
      ${[
        [95, 2, 0, 'C'],
        [180, 2, 2, 'D'],
        [265, 1, 0, 'E'],
      ]
        .map(
          ([x, row, f, n]) =>
            `<rect class="chip" x="${x - 12}" y="${18 + row * 26}" width="24" height="24" rx="6"/><text class="num" x="${x}" y="${36 + row * 26}">${f}</text><text class="small" x="${x}" y="142">${n}</text>`
        )
        .join('')}
    </svg>`,
  // the left hand, or its mirror image; the numbers are placed one by one so they don't come out backwards
  fingers: () =>
    `<svg class="lesson-pic" viewBox="0 0 340 190" role="img" aria-label="The back of the ${settings.lefty ? 'right' : 'left'} hand: index finger 1, middle 2, ring 3, little 4">
      <g${settings.lefty ? ' transform="matrix(-1 0 0 1 340 0)"' : ''}><path class="hand" d="M118 190v-82a14 14 0 0 1 28 0V58a14 14 0 0 1 28 0v-14a14 14 0 0 1 28 0v12a14 14 0 0 1 28 0v62l20-20a13 13 0 0 1 20 17l-38 50q-12 15-12 25z"/><path class="seam" d="M146 108v38M174 62v78M202 60v80"/></g>
      ${[
        [132, 112, 4],
        [160, 62, 3],
        [188, 48, 2],
        [216, 60, 1],
      ]
        .map(([x, y, n]) => [settings.lefty ? 340 - x : x, y, n])
        .map(
          ([x, y, n]) =>
            `<circle class="dotty" cx="${x}" cy="${y}" r="11"/><text class="num" x="${x}" y="${y + 6}">${n}</text>`
        )
        .join('')}
    </svg>`,
};
