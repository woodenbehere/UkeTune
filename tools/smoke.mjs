#!/usr/bin/env node
/* Smoke test: opens the built index.html in headless Chrome at the three phone widths (Samsung folded 344,
   iPhone 390, Samsung unfolded 884), in light and dark. Chrome is given a made-up sound file in place of the
   microphone (a flat G, a C in tune, a sharp E), and the app has to say Tighten, In tune and Loosen for them.
   Fails on any script error.
   Usage:  node tools/smoke.mjs [--out=DIR]   (screenshots go to DIR, default smoke-out/)
   Needs Chrome (CHROME=/path/to/chrome to choose) and playwright-core. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { ROOT, version } from './build.mjs';

const require = createRequire(import.meta.url);
let pw;
for (const p of ['playwright-core', 'playwright', '/opt/npm-tools/node_modules/playwright-core'])
  try {
    pw = require(p);
    break;
  } catch (e) {}
if (!pw) throw new Error('playwright-core not found: npm i --no-save playwright-core');
const CHROME =
  process.env.CHROME ||
  ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find(p => fs.existsSync(p));
const OUT = path.resolve(
  (process.argv.find(a => a.startsWith('--out=')) || '').slice(6) || path.join(ROOT, 'smoke-out')
);
fs.mkdirSync(OUT, { recursive: true });

/* the pretend microphone: three plucks, 2.5 seconds each, over and over */
const RATE = 48000,
  plucks = [392 * 2 ** (-30 / 1200), 261.63, 329.63 * 2 ** (28 / 1200)];
const pcm = Buffer.alloc(44 + plucks.length * 2.5 * RATE * 2);
pcm.write('RIFF', 0);
pcm.writeUInt32LE(pcm.length - 8, 4);
pcm.write('WAVEfmt ', 8);
[16, 1 | (1 << 16), RATE, RATE * 2, 2 | (16 << 16)].forEach((v, i) => pcm.writeUInt32LE(v, 16 + i * 4));
pcm.write('data', 36);
pcm.writeUInt32LE(pcm.length - 44, 40);
plucks.forEach((f, p) => {
  for (let i = 0; i < 2.5 * RATE; i++) {
    let v = 0;
    for (let k = 1; k <= 6; k++)
      v += (Math.exp((-(0.4 + k * 0.6) * i) / RATE) * Math.sin((2 * Math.PI * f * k * i) / RATE)) / k ** 1.3;
    pcm.writeInt16LE(Math.round(9000 * v), 44 + (p * 2.5 * RATE + i) * 2);
  }
});
const WAV = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'uke-')), 'plucks.wav');
fs.writeFileSync(WAV, pcm);

/* a tiny static server for the repo, so the service worker and manifest load as they do on GitHub Pages */
const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2',
};
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const f = p.endsWith('/') ? p + 'index.html' : p;
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL0 = `http://localhost:${server.address().port}/index.html`;

const launch = mic =>
  pw.chromium.launch({
    executablePath: CHROME,
    args: [
      '--use-fake-device-for-media-stream',
      '--autoplay-policy=no-user-gesture-required',
      ...(mic ? ['--use-fake-ui-for-media-stream', `--use-file-for-fake-audio-capture=${WAV}`] : []),
    ],
  });
const problems = [];
const assert = (ok, what) => {
  if (!ok) throw new Error(what);
};
const watch = (pg, tag) => {
  pg.on('pageerror', e => problems.push(`${tag}: ${e.message}`));
  pg.on('console', m => m.type() === 'error' && problems.push(`${tag}: console: ${m.text()}`));
};
const browser = await launch(true);
for (const width of [344, 390, 884])
  for (const scheme of ['light', 'dark']) {
    const tag = `${width}-${scheme}`;
    const ctx = await browser.newContext({
      viewport: { width, height: width === 884 ? 1000 : 844 },
      colorScheme: scheme,
    });
    const pg = await ctx.newPage();
    watch(pg, tag);
    const step = async (what, fn) => {
      try {
        await fn();
      } catch (e) {
        problems.push(`${tag}: ${what}: ${e.message.split('\n')[0]}`);
      }
    };
    const shot = (name, full) => pg.screenshot({ path: path.join(OUT, `${tag}-${name}.png`), fullPage: !!full });
    const text = id => pg.evaluate(i => document.getElementById(i).textContent, id);
    const until = (note, say) =>
      pg.waitForFunction(
        ([n, s]) => $('noteName').textContent === n && $('say').textContent === s && steady.told,
        [note, say],
        { timeout: 12000 }
      );
    await pg.goto(URL0);
    await pg.waitForTimeout(400);
    await shot('start', true);
    await step('footer version', async () =>
      assert((await text('appVersion')) === 'v' + version(), await text('appVersion'))
    );
    await step('nothing wider than the screen', async () =>
      assert(await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'the page scrolls sideways')
    );
    await step('listening', async () => {
      await pg.click('#startBtn');
      await until('G', 'Tighten');
      await shot('flat');
      await until('C', 'In tune');
      await shot('in-tune');
      assert(await pg.evaluate(() => tuned[1] && !tuned[0]), 'C should be ticked, and G not');
      await until('E', 'Loosen');
      await shot('sharp');
    });
    await step('one string only', async () => {
      await pg.click('#bridge button:nth-child(4)');
      await pg.waitForFunction(() => /half steps? low/.test($('more').textContent), null, { timeout: 12000 });
      assert((await text('noteName')) === 'A', 'should stay on A');
      await shot('chosen');
      await pg.click('#autoBtn');
    });
    await step('reference notes', async () => {
      await pg.click('#hearBtn');
      await pg.waitForTimeout(400);
      assert((await text('say')) === 'Listen', await text('say'));
      await shot('playing');
      await pg.click('#hearBtn');
      // the note the app plays must itself be in tune
      const off = await pg.evaluate(() =>
        TUNINGS.flatMap(t => t.strings).map(m => {
          const f = noteFreq(m, 440);
          return Math.abs(1200 * Math.log2(findPitch(pluckWave(f, 48000).slice(9600, 13696), 48000) / f));
        })
      );
      assert(Math.max(...off) < 1, `reference notes are ${Math.max(...off)} cents out`);
    });
    await step('stop', async () => {
      await pg.click('#stopBtn');
      await pg.waitForTimeout(100);
      assert(
        await pg.evaluate(() => mic.state === 'off' && !mic.stream && !$('startBtn').hidden),
        'the microphone is still on'
      );
    });
    await step('tunings and concert pitch are remembered', async () => {
      await pg.selectOption('#tuning', 'd');
      await pg.click('#a4Up');
      await pg.reload();
      await pg.waitForTimeout(200);
      assert((await pg.evaluate(() => $('bridge').textContent)) === 'ADF♯B', 'D tuning');
      assert((await text('a4')) === '441 Hz', await text('a4'));
      await pg.click('summary');
      await shot('d-tuning-tips', true);
      await pg.selectOption('#tuning', 'any');
      await pg.click('#startBtn');
      await pg.waitForFunction(() => $('noteName').textContent, null, { timeout: 8000 });
      await shot('any-note', true);
    });
    await ctx.close();
  }
await browser.close();
/* and when the microphone is refused */
const deaf = await launch(false);
{
  const ctx = await deaf.newContext({ viewport: { width: 344, height: 844 } });
  const pg = await ctx.newPage();
  watch(pg, 'refused');
  await pg.goto(URL0);
  await pg.evaluate(
    () => (navigator.mediaDevices.getUserMedia = () => Promise.reject(new DOMException('', 'NotAllowedError')))
  );
  await pg.click('#startBtn');
  await pg.waitForTimeout(200);
  if (!/blocked/.test(await pg.evaluate(() => $('startSay').textContent))) problems.push('refused: no message');
  await pg.screenshot({ path: path.join(OUT, 'refused.png') });
  /* offline, from the service worker's copy */
  await pg.evaluate(() => navigator.serviceWorker.ready);
  await pg.waitForTimeout(500);
  server.closeAllConnections();
  server.close();
  await pg.reload().catch(e => problems.push('offline: ' + e.message.split('\n')[0]));
  if ((await pg.title()) !== 'UkeTune') problems.push('offline: the app did not open');
}
await deaf.close();
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`smoke test passed, v${version()}; screenshots in ${OUT}`);
