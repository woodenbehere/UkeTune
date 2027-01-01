/* Chords: the kinds, and the everyday fingerings */
/* notes: half steps above the root. steps: which letter each one is spelled with (root 0, third 2, fifth 4, …).
   skip: notes that may be left out when four strings aren't enough. */
const ROOTS = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
/** @type {ChordKind[]} */
const CHORD_KINDS = [
  { id: '', name: 'major', notes: [0, 4, 7], steps: [0, 2, 4] },
  { id: 'm', name: 'minor', notes: [0, 3, 7], steps: [0, 2, 4] },
  { id: '7', name: 'seventh', notes: [0, 4, 7, 10], steps: [0, 2, 4, 6] },
  { id: 'maj7', name: 'major seventh', notes: [0, 4, 7, 11], steps: [0, 2, 4, 6] },
  { id: 'm7', name: 'minor seventh', notes: [0, 3, 7, 10], steps: [0, 2, 4, 6] },
  { id: '6', name: 'sixth', notes: [0, 4, 7, 9], steps: [0, 2, 4, 5] },
  { id: 'm6', name: 'minor sixth', notes: [0, 3, 7, 9], steps: [0, 2, 4, 5] },
  { id: '9', name: 'ninth', notes: [0, 4, 7, 10, 2], steps: [0, 2, 4, 6, 1], skip: [0, 7] },
  { id: 'add9', name: 'added ninth', notes: [0, 4, 7, 2], steps: [0, 2, 4, 1] },
  { id: 'sus2', name: 'suspended second', notes: [0, 2, 7], steps: [0, 1, 4] },
  { id: 'sus4', name: 'suspended fourth', notes: [0, 5, 7], steps: [0, 3, 4] },
  { id: '7sus4', name: 'seventh suspended fourth', notes: [0, 5, 7, 10], steps: [0, 3, 4, 6] },
  { id: 'dim', name: 'diminished', notes: [0, 3, 6], steps: [0, 2, 4] },
  { id: 'dim7', name: 'diminished seventh', notes: [0, 3, 6, 9], steps: [0, 2, 4, 6] },
  { id: 'm7♭5', name: 'minor seventh, flat five', notes: [0, 3, 6, 10], steps: [0, 2, 4, 6] },
  { id: 'aug', name: 'augmented', notes: [0, 4, 8], steps: [0, 2, 4] },
];
/* The shapes players learn first, string 4 to string 1, in the order of ROOTS. Other positions are worked out by
   core/0120. Fingers (1 index … 4 little) are only given where the usual ones differ from the worked-out ones. */
const EVERYDAY = {
  '': '0003 1114 2220 0331 4442 2010 3121 0232 5343 2100 3211 4322',
  m: '0333 1104 2210 3321 0432 1013 2120 0231 4342 2000 3111 4222',
  7: '0001 1112 2223 3334 1202 2313 3424 0212 1323 0100 1211 2322',
  maj7: '0002 1113 2224 3335 1302 2413 3524 0222 1333 1100 3210 4321',
  m7: '3333 1102 2213 3324 0202 1313 2424 0211 1322 0000 1111 2222',
};
const USUAL_FINGERS = { '0003': '0003', '0002': '0002', '2000': '2000', '4442': '2341', '1013': '1024' };
