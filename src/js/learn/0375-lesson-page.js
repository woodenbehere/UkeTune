/* One lesson, a step at a time */
function drawLesson(view, lesson) {
  let at = 0;
  const all = ALL_LESSONS,
    after = all[all.indexOf(lesson) + 1];
  const draw = () => {
    closeBusy();
    const s = lesson.steps[at],
      last = at === lesson.steps.length - 1,
      c = s.check,
      shape = s.chord ? namedShape(s.chord) : c && c.chord ? namedShape(c.chord) : null;
    const plays = s.chord || c || s.strum || s.song,
      other = plays && !['high-g', 'low-g'].includes(settings.tuning);
    view.innerHTML = `<a class="back" href="#/learn">‹ All lessons</a>
      <div class="dots" role="img" aria-label="Step ${at + 1} of ${lesson.steps.length}">${lesson.steps.map((x, i) => `<i class="${i <= at ? 'on' : ''}"></i>`).join('')}</div>
      <p class="eyebrow">${lesson.title}</p><h2 tabindex="-1">${s.t}</h2>
      ${s.p.map(p => `<p>${p}</p>`).join('')}
      ${other ? '<div class="note-box"><p>The lessons use standard tuning, and another one is chosen.</p><button class="btn" id="useStandard">Use standard tuning</button></div>' : ''}
      ${s.pic ? PICTURES[s.pic]() : ''}
      ${shape ? `<div class="lesson-chord"><b>${s.chord || c.chord}</b>${chordPicture(shape, { label: s.chord || c.chord, names: shapeNames(shape, readChord(s.chord || c.chord)) })}${s.chord ? '<button class="btn" id="lessonHear">Hear it</button>' : ''}</div>` : ''}
      ${s.tuner ? '<a class="btn primary" href="#/">Open the tuner</a>' : ''}
      <div id="stepBox"></div>
      <div class="step-nav">${at ? '<button class="btn" id="stepBack">Back</button>' : ''}<button class="btn primary" id="stepNext"></button></div>`;
    const next = $('stepNext'),
      ending = last ? 'Finish the lesson' : 'Next';
    const mark = passed => {
      next.textContent = passed ? ending : last ? 'Finish without it' : 'Skip this step';
      next.classList.toggle('primary', passed);
    };
    mark(!(c || s.strum || s.song));
    if (s.chord)
      $('lessonHear').onclick = () => {
        audioRole('playback');
        playNotes(
          shapeNotes(shape).map(m => noteFreq(m, settings.a4)),
          [0, 1, 2, 3],
          0.28
        );
      };
    if (other)
      $('useStandard').onclick = () => {
        useTuning('high-g');
        draw();
      };
    const box = $('stepBox');
    if (c)
      openCheck(box, c.chord ? chordCheckNotes(shape, readChord(c.chord)) : checkNotes(c.notes), () => {
        if (c.chord) passChord(c.chord);
        else practiced();
        mark(true);
      });
    if (s.strum)
      openStrum(box, {
        ...s.strum,
        bars: plainBars(s.strum.bars),
        strip: true,
        onEnd: () => {
          practiced();
          mark(true);
          toast('That’s it! Go again, or move on.');
        },
      });
    if (s.song) openSong(box, songById(s.song), () => mark(true));
    if (at) $('stepBack').onclick = () => go(-1);
    next.onclick = () => (last ? finish() : go(1));
  };
  const go = by => {
    at += by;
    draw();
    scrollTo(0, 0);
    view.querySelector('h2').focus({ preventScroll: true });
  };
  const finish = () => {
    closeBusy();
    // a day counts when something was played, and passing a playing step has already counted it
    const onlyReading = !lesson.steps.some(s => s.check || s.strum || s.song);
    practiced(today => {
      if (!progress.lessons[lesson.id]) progress.lessons[lesson.id] = today;
    }, onlyReading);
    const counted = progress.days.includes(dayName(new Date()));
    view.innerHTML = `<div class="finish"><span class="seal">✓</span><h2 tabindex="-1">Lesson finished</h2><p>${lesson.title}</p><p>${counted ? `<b>${streak()}</b> ${streak() === 1 ? 'day' : 'days'} in a row` : 'Play a step or a song today to count it as a day of practice.'}</p>
      ${after ? `<a class="btn primary" href="#/learn/${after.id}">Next: ${after.title}</a>` : '<a class="btn primary" href="#/songs">Play a song</a>'}<a class="btn" href="#/learn">All lessons</a></div>`;
    scrollTo(0, 0);
    view.querySelector('h2').focus({ preventScroll: true });
  };
  draw();
}
