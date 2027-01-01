/* Pages and addresses */
/* #/ the tuner, #/chords, #/learn, #/learn/<lesson>, #/songs, #/songs/<song>: so the phone's back button works */
let page = 'tuner';
/* let go of everything a page may have running */
function closeBusy() {
  eachFrame = null;
  stopMic();
  stopNotes();
  stopBeat();
  forget();
}
function route() {
  const [, name = '', id = ''] = location.hash.split('/');
  closeBusy();
  $('toast').classList.remove('show');
  page = ['chords', 'learn', 'songs'].includes(name) ? name : 'tuner';
  const view = $('page');
  $('tunerPage').hidden = page !== 'tuner';
  view.hidden = page === 'tuner';
  view.innerHTML = '';
  for (const a of document.querySelectorAll('.tabs a')) {
    if (a.dataset.page === page) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
  const lesson = page === 'learn' && ALL_LESSONS.find(l => l.id === id),
    song = page === 'songs' && songById(id);
  if (page === 'chords') drawChordPage(view);
  else if (lesson) drawLesson(view, lesson);
  else if (page === 'learn') drawCourse(view);
  else if (song) drawSong(view, song);
  else if (page === 'songs') drawSongs(view);
  scrollTo(0, 0);
}
addEventListener('hashchange', route);
