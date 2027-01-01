/* The Learn page: the course, days in a row, achievements */
const nextLesson = () => ALL_LESSONS.find(l => !progress.lessons[l.id]);
function drawCourse(view) {
  const done = ALL_LESSONS.filter(l => progress.lessons[l.id]).length,
    next = nextLesson(),
    run = streak(),
    today = dayName(new Date());
  // the last seven days, today at the end
  const week = [today];
  while (week.length < 7) week.unshift(dayBefore(week[0]));
  let n = 0;
  view.innerHTML = `<h2 class="sr">Learn</h2>
    <section class="today">
      <div class="today-top"><div><b class="big">${run}</b> ${run === 1 ? 'day' : 'days'} in a row</div><div>${done} of ${ALL_LESSONS.length} lessons</div></div>
      <div class="week">${week
        .map(d => {
          const [y, m, dd] = d.split('-').map(Number),
            on = progress.days.includes(d);
          return `<span class="${on ? 'on' : ''}" aria-label="${d}: ${on ? 'practiced' : 'no practice'}">${'SMTWTFS'[new Date(y, m - 1, dd, 12).getDay()]}</span>`;
        })
        .join('')}</div>
      ${next ? `<a class="btn primary" href="#/learn/${next.id}">${done ? 'Next' : 'Start'}: ${next.title}</a>` : '<p>You’ve finished the whole course. Keep the days going with a song.</p>'}
    </section>
    ${LESSONS.map(
      u =>
        `<h3 class="section">${u.unit}</h3><ol class="list" start="${n + 1}">${u.lessons
          .map(l => {
            n++;
            const ok = progress.lessons[l.id];
            return `<li><a href="#/learn/${l.id}" class="${ok ? 'done' : ''}"><span class="num">${ok ? '✓' : n}</span><span>${l.title}</span>${ok ? '<span class="sr">, finished</span>' : ''}</a></li>`;
          })
          .join('')}</ol>`
    ).join('')}
    <h3 class="section">Achievements</h3>
    <ul class="medals">${ACHIEVEMENTS.map(a => `<li class="${a.got() ? 'won' : ''}"><b>${a.name}</b><span>${a.how}</span>${a.got() ? '<span class="sr">, earned</span>' : ''}</li>`).join('')}</ul>
    <p class="fine">Your progress is saved on this phone. A backup also holds your tuning, concert pitch and left-handed choice.</p>
    <div class="btns"><button class="btn" id="saveBackup">Save a backup</button><button class="btn" id="openBackup">Restore a backup</button><input type="file" id="backupFile" accept=".json,application/json" hidden></div>`;
  $('saveBackup').onclick = saveBackup;
  $('openBackup').onclick = () => $('backupFile').click();
  $('backupFile').onchange = e => restoreBackup(e.target.files[0], () => drawCourse(view));
}
function saveBackup() {
  const file = new Blob([JSON.stringify({ app: 'UkeTune', progress, settings }, null, 1)], {
      type: 'application/json',
    }),
    a = document.createElement('a');
  a.href = URL.createObjectURL(file);
  a.download = `UkeTune-backup-${dayName(new Date())}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
async function restoreBackup(file, then) {
  if (!file) return;
  try {
    const d = JSON.parse(await file.text());
    if (d.app !== 'UkeTune') throw new Error();
    addProgress(d.progress);
    saveProgress();
    addSettings(d.settings);
    drawA4();
    useTuning(settings.tuning);
    toast('Backup added to your progress.');
    then();
  } catch (e) {
    toast('That file isn’t a UkeTune backup.');
  }
}
