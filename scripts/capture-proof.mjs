import { chromium } from 'playwright';
import { mkdir, readdir, rename, rm } from 'node:fs/promises';

await mkdir('proof', { recursive: true });
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
await page.goto('http://localhost:4173');
await page.screenshot({ path: 'proof/title.png' });

const setup = () => {
  const c = (suit, rank, faceUp = true) => ({ suit, rank, faceUp });
  window.__cascade.reset({ seed: 93841 });
  window.__cascade.setBoard({
    stock: [c('clubs', 6, false), c('diamonds', 10, false), c('spades', 4, false), c('hearts', 8, false), c('clubs', 12, false), c('diamonds', 2, false)],
    waste: [c('clubs', 9), c('hearts', 6), c('spades', 11)],
    foundations: [[c('hearts', 1), c('hearts', 2), c('hearts', 3)], [c('clubs', 1)], [], []],
    tableau: [
      [c('spades', 8, false), c('diamonds', 7)],
      [c('hearts', 13, false), c('clubs', 12, false), c('hearts', 11)],
      [c('diamonds', 4, false), c('clubs', 3)],
      [c('clubs', 13), c('diamonds', 12), c('spades', 11)],
      [c('hearts', 10, false), c('spades', 9, false), c('diamonds', 8)],
      [c('clubs', 7, false), c('hearts', 6, false), c('spades', 5)],
      [c('spades', 13, false), c('hearts', 12, false), c('clubs', 11, false), c('diamonds', 10)]
    ]
  });
};
await page.evaluate(setup);
await page.screenshot({ path: 'proof/gameplay.png' });

const winSetup = () => {
  const suits = ['spades', 'hearts', 'diamonds', 'clubs'];
  const pile = (s, max) => Array.from({ length: max }, (_, i) => ({ suit: s, rank: i + 1, faceUp: true }));
  window.__cascade.reset({ seed: 77123 });
  window.__cascade.setBoard({ foundations: [pile(suits[0], 12), pile(suits[1], 13), pile(suits[2], 13), pile(suits[3], 13)], tableau: [[{ suit: suits[0], rank: 13, faceUp: true }]] });
  window.__cascade.autoMove({ pile: 'tableau', column: 0 });
};
await page.evaluate(winSetup);
await page.evaluate(() => window.__cascade.step(2400));
await page.screenshot({ path: 'proof/win.png' });
await page.close();

const videoDir = 'proof/.video';
await rm(videoDir, { recursive: true, force: true });
await mkdir(videoDir, { recursive: true });
const context = await browser.newContext({ viewport: { width: 1280, height: 720 }, recordVideo: { dir: videoDir, size: { width: 1280, height: 720 } } });
const vp = await context.newPage();
await vp.goto('http://localhost:4173');
await vp.evaluate(winSetup);
await vp.evaluate(() => window.__cascade.setAutoStep(true));
await vp.waitForTimeout(5200);
await context.close();
const [video] = await readdir(videoDir);
await rm('proof/cascade.webm', { force: true });
await rename(`${videoDir}/${video}`, 'proof/cascade.webm');
await rm(videoDir, { recursive: true, force: true });
await browser.close();
console.log('Captured proof assets.');
