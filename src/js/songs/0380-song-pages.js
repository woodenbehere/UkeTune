/* The Songs page, and playing a song */
const songById = id => SONGS.find(s => s.id === id);

/* A song's lines → { heading } or { bars: [{ chords: [{ name, beat }], parts: [{ chord, text }] }] }.
   A chord carries on into the bars after it. */
function readSong(song) {
  let chord = null;
  return song.lines.map(line => {
    if (line[0] === '#') return { heading: line.slice(1) };
    const bars = (song.free ? [line] : line.split('|')).map(text => {
      const parts = [],
        chords = [{ name: chord, beat: 0 }];
      let rest = text.trim();
      // pieces like "[F@3]words"
      for (const m of rest.matchAll(/(?:\[([^\]@]+)(?:@(\d))?\])?([^[]*)/g)) {
        if (!m[0]) continue;
        if (m[1]) {
          chord = m[1] === '-' ? null : m[1];
          if (m[2]) chords.push({ name: chord, beat: m[2] - 1 });
          else chords[0].name = chord;
        }
        parts.push({ chord: m[1] && m[1] !== '-' ? m[1] : '', text: m[3] });
      }
      return { chords, parts };
    });
    return { bars };
  });
}
const songChords = song => [...new Set(song.lines.join('').match(/\[[^\]@-]+/g))].map(c => c.slice(1));

function drawSongs(view) {
  view.innerHTML = `<h2 class="sr">Songs</h2>${SONG_GROUPS.map(
    (g, i) =>
      `<h3 class="section">${g}</h3><ul class="list">${SONGS.filter(s => s.group === i)
        .map(
          s =>
            `<li><a href="#/songs/${s.id}" class="${progress.songs[s.id] ? 'done' : ''}"><span class="num">${progress.songs[s.id] ? '✓' : '♪'}</span><span>${s.title}<small>${songChords(s).join(' ')}</small></span></a></li>`
        )
        .join('')}</ul>`
  ).join('')}`;
}
function drawSong(view, song) {
  view.innerHTML = `<a class="back" href="#/songs">‹ All songs</a><h2>${song.title}</h2><p class="fine">${song.by}${song.free ? '' : `. Usual speed: ${song.bpm} bpm`}</p><div id="songBox"></div>`;
  openSong($('songBox'), song);
}
/* the words with their chords, and the strum-along below */
function openSong(box, song, onPlayed) {
  const lines = readSong(song),
    bars = lines.flatMap(l => l.bars || []);
  let n = 0;
  box.innerHTML = `<div class="song-chords">${songChords(song)
    .map(c => `<div><b>${c}</b>${chordPicture(namedShape(c), { label: c })}</div>`)
    .join('')}</div>
    <div class="words ${song.free ? 'free' : ''}">${lines
      .map(l =>
        l.heading
          ? `<h4>${l.heading}</h4>`
          : `<p>${l.bars
              .map(
                b =>
                  `<span class="bar" data-bar="${n++}">${b.parts.map(p => `<span class="part"><b>${p.chord || '&nbsp;'}</b>${p.text || '&nbsp;'}</span>`).join('')}</span>`
              )
              .join(' ')}</p>`
      )
      .join('')}</div><div class="song-bar"></div>`;
  const played = () => {
    practiced(() => (progress.songs[song.id] = (progress.songs[song.id] || 0) + 1));
    if (onPlayed) onPlayed();
  };
  const foot = box.querySelector('.song-bar');
  if (song.free) {
    foot.innerHTML =
      '<p class="fine">Strum this one at your own pace: change chords on the words below them.</p><button class="btn primary">I played it</button>';
    foot.querySelector('button').onclick = e => {
      played();
      e.target.textContent = 'Played';
      e.target.disabled = true;
    };
    return;
  }
  const spans = [...box.querySelectorAll('.bar')];
  let lit = -1;
  foot.classList.add('sticky');
  openStrum(foot, {
    bars,
    beats: song.beats,
    bpm: song.bpm,
    pattern: song.pattern,
    pick: true,
    remember: song.id,
    onBar: bar => {
      if (bar === lit) return;
      if (spans[lit]) spans[lit].classList.remove('lit');
      lit = bar;
      if (!spans[lit]) return;
      spans[lit].classList.add('lit');
      // keep the line being sung in the top half, clear of the chords below
      const r = spans[lit].getBoundingClientRect(),
        room = foot.getBoundingClientRect().top;
      if (r.top < 60 || r.bottom > room - 70)
        scrollBy({ top: r.top - Math.min(140, room / 4), behavior: still.matches ? 'auto' : 'smooth' });
    },
    onEnd: () => {
      played();
      toast(`You played ${song.title}!`);
    },
  });
}
