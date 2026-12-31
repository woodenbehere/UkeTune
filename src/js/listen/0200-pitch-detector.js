/* Finding the pitch of a sound */
/* The YIN method: slide the wave along itself and measure how badly the two copies match at each shift. The
   first shift where they match well is the length of one vibration. It holds up on a phone microphone, which
   often misses a low string's deepest tone, because the wave still repeats at that length. */
const PITCH_MIN = 65,
  PITCH_MAX = 1200,
  QUIET = 0.0025, // softer than this is room noise
  MATCH = 0.15; // 0 is a perfect repeat, 1 is noise
let mismatch = new Float32Array(0);

const loudness = wave => {
  let sum = 0;
  for (let i = 0; i < wave.length; i++) sum += wave[i] * wave[i];
  return Math.sqrt(sum / wave.length);
};

/* the pitch in Hz, or 0 when there's no clear note */
function findPitch(wave, sampleRate) {
  if (loudness(wave) < QUIET) return 0;
  const longest = Math.min(Math.ceil(sampleRate / PITCH_MIN), wave.length >> 1),
    shortest = Math.max(2, Math.floor(sampleRate / PITCH_MAX)),
    span = Math.min(2048, wave.length - longest - 1);
  if (mismatch.length < longest + 2) mismatch = new Float32Array(longest + 2);
  const d = mismatch;
  for (let lag = 1; lag <= longest + 1; lag++) {
    let sum = 0;
    for (let i = 0; i < span; i++) {
      const diff = wave[i] - wave[i + lag];
      sum += diff * diff;
    }
    d[lag] = sum;
  }
  // compare each shift with the average of the shorter ones, and take the first good match
  let running = 0,
    found = 0;
  for (let lag = 1; lag <= longest; lag++) {
    running += d[lag];
    if (lag < shortest || d[lag] * lag >= MATCH * running) continue;
    if (d[lag + 1] >= d[lag]) {
      found = lag;
      break;
    }
  }
  if (found < 2) return 0;
  // the true low point falls between samples: fit a curve through the three around it
  const a = d[found - 1],
    b = d[found],
    c = d[found + 1],
    bend = a - 2 * b + c;
  return sampleRate / (found + (bend > 0 ? (a - c) / (2 * bend) : 0));
}
