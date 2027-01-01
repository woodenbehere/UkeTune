/* The tunings */
/* Each string is a MIDI note number (middle C = 60, one per half step), in the order they sit on the ukulele
   from left to right when you look at its front: string 4, 3, 2, 1. An empty list means "any note".
   To add a tuning, add a line here. Never change a published id: the phone remembers the chosen one by it. */
/** @type {Tuning[]} */
const TUNINGS = [
  { id: 'high-g', name: 'Standard', strings: [67, 60, 64, 69] },
  { id: 'low-g', name: 'Low G', strings: [55, 60, 64, 69] },
  { id: 'baritone', name: 'Baritone', strings: [50, 55, 59, 64] },
  { id: 'd', name: 'D tuning', strings: [69, 62, 66, 71] },
  { id: 'half-down', name: 'Half step down', strings: [66, 59, 63, 68] },
  { id: 'any', name: 'Any note', strings: [] },
];
const NOTE_NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
