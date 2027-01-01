/* Progress: finished lessons, songs and chords, and days in a row */
const PROGRESS_KEY = 'uketune_progress_v1';
/* lessons and chords: { id: 'date first done' }, songs: { id: times played }, days: the dates practiced, in order */
/** @type {Progress} */
const progress = { lessons: {}, chords: {}, songs: {}, days: [] };
const ALL_LESSONS = LESSONS.flatMap(u => u.lessons);

const dayName = d =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
function dayBefore(day) {
  const [y, m, d] = day.split('-').map(Number);
  return dayName(new Date(y, m - 1, d - 1, 12));
}
function dayAfter(day) {
  const [y, m, d] = day.split('-').map(Number);
  return dayName(new Date(y, m - 1, d + 1, 12));
}
/* a real date that has come. One day ahead is allowed: fly west after practicing, and the phone's date goes back. */
const goodDay = (day, today) =>
  typeof day === 'string' &&
  /^20\d\d-\d\d-\d\d$/.test(day) &&
  dayBefore(dayAfter(day)) === day &&
  day <= dayAfter(today);
/* Add saved progress (from this phone or a backup) to what's here. It only ever adds, so restoring an old backup can't
   lose anything, and anything that doesn't look right is left out. */
function addProgress(p, today = dayName(new Date())) {
  if (!p || typeof p !== 'object') return;
  const dates = (from, to, known) => {
    for (const [id, day] of Object.entries(from || {}))
      if (known(id) && goodDay(day, today) && (!to[id] || day < to[id])) to[id] = day;
  };
  dates(p.lessons, progress.lessons, id => ALL_LESSONS.some(l => l.id === id));
  dates(p.chords, progress.chords, id => !!readChord(id));
  for (const [id, n] of Object.entries(p.songs || {}))
    if (SONGS.some(s => s.id === id) && Number.isInteger(n) && n > 0)
      progress.songs[id] = Math.max(n, progress.songs[id] || 0);
  if (Array.isArray(p.days))
    progress.days = [...new Set([...progress.days, ...p.days.filter(d => goodDay(d, today))])].sort();
}
try {
  addProgress(JSON.parse(localStorage.getItem(PROGRESS_KEY)));
} catch (e) {}
function saveProgress() {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch (e) {}
}
/* the run of days up to today; a run that reached yesterday is still alive */
function streak(today = dayName(new Date())) {
  const days = new Set(progress.days);
  let day = days.has(today) ? today : dayBefore(today),
    n = 0;
  while (days.has(day)) {
    n++;
    day = dayBefore(day);
  }
  return n;
}
function bestStreak() {
  let best = 0,
    run = 0,
    last = '';
  for (const d of progress.days) {
    run = dayBefore(d) === last ? run + 1 : 1;
    best = Math.max(best, run);
    last = d;
  }
  return best;
}

const count = o => Object.keys(o).length;
const ACHIEVEMENTS = [
  { name: 'First lesson', how: 'Finish a lesson', got: () => count(progress.lessons) >= 1 },
  {
    name: 'Ready to play',
    how: 'Finish Getting started',
    got: () => LESSONS[0].lessons.every(l => progress.lessons[l.id]),
  },
  { name: 'Graduate', how: 'Finish every lesson', got: () => ALL_LESSONS.every(l => progress.lessons[l.id]) },
  { name: 'Clean chord', how: 'Pass a chord check', got: () => count(progress.chords) >= 1 },
  { name: 'Five chords', how: 'Pass 5 different chords', got: () => count(progress.chords) >= 5 },
  { name: 'Twenty chords', how: 'Pass 20 different chords', got: () => count(progress.chords) >= 20 },
  { name: 'First song', how: 'Play a song to the end', got: () => count(progress.songs) >= 1 },
  { name: 'Campfire ready', how: 'Play 5 different songs', got: () => count(progress.songs) >= 5 },
  { name: 'Songbook', how: 'Play every song', got: () => SONGS.every(s => progress.songs[s.id]) },
  { name: 'Three in a row', how: 'Practice 3 days in a row', got: () => bestStreak() >= 3 },
  { name: 'A full week', how: 'Practice 7 days in a row', got: () => bestStreak() >= 7 },
  { name: 'A full month', how: 'Practice 30 days in a row', got: () => bestStreak() >= 30 },
];
/* something was practiced: change the progress, count the day (unless it was only reading past), and cheer for
   anything new */
function practiced(change, countDay = true) {
  const before = ACHIEVEMENTS.map(a => a.got());
  if (change) change(dayName(new Date()));
  const today = dayName(new Date());
  if (countDay && !progress.days.includes(today)) progress.days = [...progress.days, today].sort();
  saveProgress();
  const won = ACHIEVEMENTS.filter((a, i) => !before[i] && a.got());
  if (won.length) toast(`Achievement: ${won.map(a => a.name).join(', ')}`);
}
