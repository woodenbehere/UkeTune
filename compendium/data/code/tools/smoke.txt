#!/usr/bin/env node
/* Smoke test: opens the built index.html in headless Chrome at the three phone widths (Samsung folded 344,
   iPhone 390, Samsung unfolded 884), in light and dark. Chrome is given a made-up sound file in place of the
   microphone (a flat G, a C in tune, a sharp E, an A in tune), and the app has to say Tighten, In tune and Loosen for them.
   Then it looks up chords, passes a lesson's listening step, and plays a strum-along and a song to the end.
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
  plucks = [392 * 2 ** (-30 / 1200), 261.63, 329.63 * 2 ** (28 / 1200), 440];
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
    await step('the tuner rests when nothing is happening', async () => {
      await pg.selectOption('#tuning', 'high-g');
      await pg.evaluate(() => stopMic());
      await pg.waitForTimeout(1500);
      const drawn = await pg.evaluate(async () => {
        let n = 0;
        const seen = new MutationObserver(l => (n += l.length));
        seen.observe($('tunerPage'), { subtree: true, attributes: true, childList: true, characterData: true });
        await new Promise(r => setTimeout(r, 500));
        seen.disconnect();
        return n;
      });
      assert(drawn === 0, `still drawing: ${drawn} changes`);
      await pg.click('#bridge button:nth-child(1)');
      await pg.waitForFunction(() => /only the G/.test($('hint').textContent), null, { timeout: 2000 });
      await pg.click('#autoBtn');
    });
    await step('the status bar follows the theme', async () => {
      const bars = () =>
        pg.evaluate(() => [...document.querySelectorAll('meta[name=theme-color]')].map(m => m.content).join());
      const auto = await bars();
      await pg.click('#themeBtn');
      assert((await bars()) === '#d6a062,#d6a062', 'light: ' + (await bars()));
      await pg.click('#themeBtn');
      assert((await bars()) === '#2a1710,#2a1710', 'dark: ' + (await bars()));
      await pg.click('#themeBtn');
      assert((await bars()) === auto, 'auto: ' + (await bars()));
    });
    /* chords, lessons and songs */
    const wide = () => pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
    await step('chords', async () => {
      await pg.selectOption('#tuning', 'high-g');
      await pg.click('.tabs a[data-page=chords]');
      await pg.waitForSelector('.chord-card');
      assert(await pg.evaluate(() => mic.state === 'off'), 'the microphone stayed on after leaving the tuner');
      await shot('chords', true);
      await pg.click('[data-root="5"]');
      await pg.click('[data-kind="1"]');
      assert(/^Fm/.test(await pg.textContent('.chord-info h3')), 'Fm');
      await pg.click('#shapeNext');
      await pg.click('#lefty');
      await pg.waitForTimeout(500);
      await pg.evaluate(() => scrollTo(0, 0));
      await shot('chord-fm-left');
      await pg.click('.tabs a[data-page=tuner]');
      await pg.waitForTimeout(150);
      await shot('left-handed');
      assert((await pg.evaluate(() => $('bridge').textContent)) === 'AECG', 'the bridge didn’t flip');
      await pg.click('#bridge button:nth-child(4)');
      await pg.waitForTimeout(100);
      assert((await text('noteName')) === 'G', 'the button on the right should be G');
      await pg.click('#autoBtn');
      await pg.click('.tabs a[data-page=chords]');
      await pg.click('#lefty');
      assert((await pg.evaluate(() => $('bridge').textContent)) === 'GCEA', 'the bridge didn’t flip back');
      const plays = async how => {
        await pg.click(`[data-play=${how}]`);
        return pg.evaluate(() => {
          // how long the sweep takes, and how loud the four strings get together
          const all = new Float32Array(48000);
          playing.freqs.forEach((f, i) =>
            pluckWave(f, 48000).forEach(
              (v, n) => (n += Math.round(i * playing.step * 48000)) < all.length && (all[n] += v)
            )
          );
          return { notes: playing.freqs.length, sweep: playing.step * 3, peak: Math.max(...all.map(Math.abs)) };
        });
      };
      const strum = await plays('strum'),
        pluck = await plays('pluck');
      assert(strum.notes === 4 && strum.sweep < 0.1 && pluck.sweep > 0.7, `strum ${strum.sweep}, pluck ${pluck.sweep}`);
      assert(strum.peak * 0.34 < 1, `a strum is too loud and would crackle: ${strum.peak * 0.34}`);
      await pg.click('#chordCheck');
      await pg.waitForTimeout(600);
      await shot('chord-check');
      assert(await wide(), 'the Chords page scrolls sideways');
    });
    await step('learn', async () => {
      await pg.click('.tabs a[data-page=learn]');
      await pg.waitForSelector('.today');
      await shot('learn', true);
      assert(await wide(), 'the Learn page scrolls sideways');
      for (const l of ['parts', 'hold', 'first-notes', 'chord-c', 'melody', 'barre']) {
        await pg.goto(URL0 + '#/learn/' + l);
        for (let i = 1; ; i++) {
          assert(await wide(), l + ' scrolls sideways');
          await shot(`lesson-${l}-${i}`, true);
          const last = await pg.evaluate(() => /^Finish/.test($('stepNext').textContent));
          if (last) break;
          await pg.click('#stepNext');
        }
      }
    });
    await step('skipping what there is to play does not count as practice', async () => {
      await pg.goto(URL0 + '#/learn/chord-c');
      await pg.click('#stepNext');
      await pg.click('#stepNext');
      assert(await pg.evaluate(() => !!progress.lessons['chord-c'] && !progress.days.length), 'the day was counted');
      assert(/Play a step/.test(await pg.textContent('.finish')), 'no word about it');
    });
    await step('a backup brings back progress and settings', async () => {
      const got = await pg.evaluate(async () => {
        const file = new File(
          [
            JSON.stringify({
              app: 'UkeTune',
              progress: { songs: { saints: 2 } },
              settings: { tuning: 'low-g', a4: 445, lefty: false },
            }),
          ],
          'b.json'
        );
        settings.a4 = 440;
        await restoreBackup(file, () => {});
        const r = [progress.songs.saints, settings.tuning, $('tuning').value, $('a4').textContent].join();
        delete progress.songs.saints;
        settings.a4 = 440;
        drawA4();
        useTuning('high-g');
        return r;
      });
      assert(got === '2,low-g,low-g,445 Hz', got);
    });
    await step('a listening step', async () => {
      await pg.goto(URL0 + '#/learn/tune');
      await pg.click('#stepNext');
      assert((await text('stepNext')) === 'Finish without it', await text('stepNext'));
      await pg.click('.check-go');
      await pg.waitForSelector('.check-note.done');
      await shot('listening', true);
      await pg.waitForSelector('.check-say.good', { timeout: 25000 });
      await pg.click('#stepNext');
      await pg.waitForTimeout(200);
      await shot('lesson-finished');
      assert(await pg.evaluate(() => !!progress.lessons.tune && streak() === 1 && mic.state === 'off'), 'not saved');
    });
    await step('a strum-along, to the end', async () => {
      await pg.goto(URL0 + '#/learn/chord-am');
      await pg.click('#stepNext');
      await pg.click('#stepNext');
      for (let i = 0; i < 25; i++) await pg.click('.faster');
      await pg.click('.strum-go');
      await pg.waitForFunction(() => document.querySelector('.bar-strip span:nth-child(2).lit'), null, {
        timeout: 9000,
      });
      await shot('strum', true);
      await pg.waitForFunction(() => $('stepNext').textContent === 'Finish the lesson', null, { timeout: 30000 });
    });
    await step('a song, to the end', async () => {
      await pg.click('.tabs a[data-page=songs]');
      await pg.waitForSelector('.list');
      await shot('songs', true);
      await pg.goto(URL0 + '#/songs/jingle-bells');
      await pg.click('.strum-go');
      await pg.waitForFunction(() => beat && beatNow() && beatNow().bar === 9, null, { timeout: 30000 });
      await pg.waitForTimeout(500);
      await shot('song');
      assert(
        await pg.evaluate(() => {
          const r = document.querySelector('.bar.lit').getBoundingClientRect();
          return r.top >= 0 && r.bottom <= document.querySelector('.song-bar').getBoundingClientRect().top;
        }),
        'the bar being played is out of sight'
      );
      await pg.click('.slower');
      await pg.selectOption('.pick select', 'D.DU.UDU');
      await pg.goBack();
      await pg.waitForSelector('.list');
      assert(await pg.evaluate(() => !beat), 'the beat went on after leaving the song');
      await pg.goto(URL0 + '#/songs/jingle-bells');
      assert(
        (await pg.evaluate(
          () => document.querySelector('.song-bar output').textContent + document.querySelector('.pick select').value
        )) === '122 bpmD.DU.UDU',
        'the speed or strum was forgotten'
      );
      await pg.goto(URL0 + '#/songs/hawaii-aloha');
      await shot('song-free', true);
      await pg.goto(URL0 + '#/songs/row-your-boat');
      for (let i = 0; i < 20; i++) await pg.click('.faster');
      await pg.click('.strum-go');
      await pg.waitForFunction(() => progress.songs['row-your-boat'] === 1, null, { timeout: 15000 });
      await pg.reload();
      await pg.goto(URL0 + '#/learn');
      assert(
        await pg.evaluate(
          () => progress.songs['row-your-boat'] === 1 && document.querySelectorAll('.medals .won').length >= 2
        ),
        'progress was lost'
      );
      await shot('learn-after', true);
      assert(await wide(), 'scrolls sideways');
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
