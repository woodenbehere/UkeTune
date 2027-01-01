#!/usr/bin/env node
/* Checks the ears of the app without a phone: makes plucked-string sounds of known pitch, some with noise and some
   with the deepest tone missing (as phone microphones hear them), and makes sure the detector reads each within
   1 cent on average and never lands on the wrong octave. Also checks the advice from judge().
   Usage:  node tools/pitch-test.mjs */
import fs from 'node:fs';
import vm from 'node:vm';
import { jsFiles } from './build.mjs';
const src = jsFiles()
  .filter(f => /tunings|notes|pitch-detector|judge/.test(f))
  .map(f => fs.readFileSync(f, 'utf8'))
  .join('\n');
const A = vm.runInNewContext(src + '\n;({TUNINGS,noteFreq,findPitch,judge,noteName})');
let bad = 0,
  worst = 0;
const fail = m => (bad++, console.error('FAIL ' + m));
let seed = 1;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
const shapes = {
  full: [1, 0.6, 0.35, 0.25, 0.12, 0.08],
  'weak deepest tone': [0.12, 1, 0.5, 0.4, 0.2, 0.1],
  'nearly pure': [1, 0.05, 0.02],
};
const notes = [...new Set(A.TUNINGS.flatMap(t => t.strings))];
for (const rate of [44100, 48000, 16000])
  for (const [shape, amps] of Object.entries(shapes))
    for (const midi of notes)
      for (const off of [-180, -47, -6, 0, 3, 22, 95])
        for (const level of [0.3, 0.01]) {
          const f = A.noteFreq(midi, 440) * 2 ** (off / 1200);
          const errs = [];
          for (let r = 0; r < 5; r++) {
            const w = new Float32Array(4096),
              ph = amps.map(() => rnd() * Math.PI);
            for (let i = 0; i < 4096; i++) {
              let v = 0;
              amps.forEach(
                (a, k) =>
                  (v +=
                    a * Math.exp((-i * (k + 1) * 2) / rate) * Math.sin((2 * Math.PI * f * (k + 1) * i) / rate + ph[k]))
              );
              w[i] = level * (v + 0.03 * rnd());
            }
            const got = A.findPitch(w, rate);
            errs.push(got ? 1200 * Math.log2(got / f) : 9999);
          }
          const mid = errs.sort((a, b) => a - b)[2];
          worst = Math.max(worst, Math.abs(mid));
          if (Math.abs(mid) > 1)
            fail(`${rate} ${shape} ${A.noteName(midi)}${off} level ${level}: ${mid.toFixed(2)} cents out`);
        }
console.log(`pitch: worst error ${worst.toFixed(2)} cents`);
const noise = new Float32Array(4096).map(() => 0.05 * rnd());
if (A.findPitch(noise, 48000)) fail('heard a note in plain noise');
if (A.findPitch(new Float32Array(4096), 48000)) fail('heard a note in silence');

const std = A.TUNINGS[0].strings;
const J = (midi, off, strings = std, chosen = -1, a4 = 440) =>
  A.judge(A.noteFreq(midi, a4) * 2 ** (off / 1200), strings, chosen, a4);
const is = (what, got, want) => got !== want && fail(`${what}: ${got}, wanted ${want}`);
std.forEach((m, i) => {
  is('string ' + i, J(m, 0).string, i);
  is('flat ' + i, J(m, -30).say, 'Tighten');
  is('sharp ' + i, J(m, 30).say, 'Loosen');
  is('432 ' + i, J(m, 0, std, -1, 432).verdict, 'ok');
});
is('low G on a high G tuning', J(55, 0).say, 'Low G string?');
is('low G when G is chosen', J(55, 0, std, 0).say, 'Check the tuning');
is('slack string, chosen', J(62, 0, std, 0).say, 'Tighten');
is('any note', J(61, 4, []).midi, 61);
if (bad) process.exit(1);
console.log('advice: all right');
