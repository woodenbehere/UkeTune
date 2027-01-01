/* The lessons: how they're written */
/* The units are in the files after this one, in the order they're taught.
   A course is units of lessons; a lesson is steps, shown one at a time. In a step:
     t      its title                     p      paragraphs
     pic    a drawing: 'parts', 'tab' or 'fingers'
     chord  a chord to show               check  { chord } or { notes: [[string, fret], …] }: listen for them
     strum  { bars, beats, pattern, bpm, loops }: play along with a beat
     song   a song's id                   tuner  true: a button to the tuner
   Strings are counted from 0 (the G string, nearest the chin) to 3 (the A string). Strum patterns are in eighth
   notes: D down, U up, . nothing, and 4 3 2 1 to pluck one string.
   Never change a published lesson id: progress is saved under it. */
const DOWN4 = 'D.D.D.D.',
  ISLAND = 'D.DU.UDU';
/** @type {Unit[]} */
const LESSONS = [];
