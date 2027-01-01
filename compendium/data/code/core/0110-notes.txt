/* Notes, frequencies and cents */
/* A cent is a hundredth of a half step. Most people start to hear a note as "off" at 5 to 10 cents. */
const noteFreq = (midi, a4) => a4 * Math.pow(2, (midi - 69) / 12);
const freqToMidi = (freq, a4) => 69 + 12 * Math.log2(freq / a4);
const noteName = midi => NOTE_NAMES[((midi % 12) + 12) % 12];
const noteOctave = midi => Math.floor(midi / 12) - 1;
const centsFrom = (freq, midi, a4) => 100 * (freqToMidi(freq, a4) - midi);
