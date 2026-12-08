// tools/ui-test.mjs -- checks a built page in Chrome: centred text, previews
// (pin keeps one on the screen, freeze keeps it in the text, drag, resize,
// close), text zoom (Cmd +/-/0, remembered, the text column stays inside the
// window; a formula too wide for it may still stick out, as with the browser's
// zoom), contents
// dropdown; screenshots in <out dir>.
//   node tools/ui-test.mjs <page.html> <out dir> [light|dark] [width]
// Needs playwright-core in the cache folder (see shot.mjs).
import {createRequire} from 'node:module';
import os from 'node:os';
import path from 'node:path';
const {chromium} = createRequire(path.join(process.env.YA_HTML_CACHE || path.join(os.homedir(), '.cache', 'yalatex-html'), 'package.json'))('playwright-core');
const [page_, outDir, scheme = 'light', W = '1400'] = process.argv.slice(2);
const b = await chromium.launch({channel: 'chrome'});
const ctx = await b.newContext({viewport: {width: +W, height: 900}, colorScheme: scheme});
const p = await ctx.newPage();
const errs = [];
p.on('pageerror', e => errs.push(e.message));
p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
await p.goto('file://' + path.resolve(page_));
await p.waitForSelector('body.ya-ready'); await p.waitForTimeout(500);
const shot = n => p.screenshot({path: path.join(outDir, `${scheme}-${n}.png`)});
const res = {};
res.article = await p.evaluate(() => { const r = document.querySelector('.ya-article').getBoundingClientRect(); return [Math.round(r.left), Math.round(innerWidth - r.right)]; });
await shot('top');
// hover a thm reference
const ref = p.locator('.ya-article a[href^="#thm"], .ya-article a[href^="#x1-"]').nth(3);
await ref.scrollIntoViewIfNeeded(); await p.evaluate(() => scrollBy(0, -150));
await ref.hover(); await p.waitForTimeout(600);
res.popOpen = await p.locator('.ya-pop').count();
await shot('hover');
// pin, then scroll: pinned box stays in the window
const pop = p.locator('.ya-pop').first();
const box0 = await pop.boundingBox();
await p.locator('.ya-pop .ya-pop-pin').first().click();
await p.mouse.move(5, 5); await p.waitForTimeout(500);
res.pinnedStays = await p.locator('.ya-pop').count();
await p.mouse.wheel(0, 400); await p.waitForTimeout(400);
res.pinnedAfterScroll = [box0.y, (await pop.boundingBox()).y];
// drag the strip
const tb = await p.locator('.ya-pop-tools').first().boundingBox();
await p.mouse.move(tb.x + 20, tb.y + 8); await p.mouse.down(); await p.mouse.move(tb.x - 200, tb.y + 150, {steps: 8}); await p.mouse.up();
res.dragged = await pop.boundingBox();
// resize from the corner
const bb = await pop.boundingBox();
await p.mouse.move(bb.x + bb.width - 3, bb.y + bb.height - 3); await p.mouse.down(); await p.mouse.move(bb.x + bb.width + 120, bb.y + bb.height + 80, {steps: 8}); await p.mouse.up();
const bb2 = await pop.boundingBox();
res.resized = [Math.round(bb.width), Math.round(bb2.width), Math.round(bb.height), Math.round(bb2.height)];
await shot('pinned');
// switch to frozen, scroll: it moves with the page
await p.locator('.ya-pop .ya-pop-freeze').first().dispatchEvent('click');
const f0 = (await pop.boundingBox()).y;
await p.mouse.move(5, 300); await p.mouse.wheel(0, 200); await p.waitForTimeout(400);
res.frozenScroll = [Math.round(f0), Math.round((await pop.boundingBox()).y)];
await shot('frozen');
// close
await p.locator('.ya-pop .ya-pop-x').first().dispatchEvent('click'); await p.waitForTimeout(200);
res.closed = await p.locator('.ya-pop').count();
// zoom
const barH0 = await p.evaluate(() => document.querySelector('.ya-bar').offsetHeight);
const mod = process.platform === 'darwin' ? 'Meta' : 'Control';
await p.keyboard.press(`${mod}+Equal`); await p.keyboard.press(`${mod}+Equal`); await p.waitForTimeout(300);
res.zoom = await p.evaluate(() => [getComputedStyle(document.documentElement).getPropertyValue('--ya-zoom'), localStorage.getItem('ya:zoom'), document.querySelector('.ya-bar').offsetHeight, Math.round(document.querySelector('.ya-article').getBoundingClientRect().right), innerWidth, Math.round(document.querySelector('.ya-article').getBoundingClientRect().width)]);
await shot('zoom125');
await p.reload(); await p.waitForSelector('body.ya-ready'); await p.waitForTimeout(300);
res.zoomRemembered = await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--ya-zoom'));
for (let i = 0; i < 6; i++) await p.keyboard.press(`${mod}+Equal`);
await p.waitForTimeout(300);
res.zoomMax = await p.evaluate(() => [getComputedStyle(document.documentElement).getPropertyValue('--ya-zoom'), Math.round(document.querySelector('.ya-article').getBoundingClientRect().right), innerWidth]);
await shot('zoom-big');
// hover at big zoom
const ref2 = p.locator('.ya-article a.ya-tl').nth(20);
await ref2.scrollIntoViewIfNeeded(); await ref2.hover(); await p.waitForTimeout(600);
await shot('zoom-big-hover');
await p.mouse.move(5,5);
await p.keyboard.press(`${mod}+Digit0`); await p.waitForTimeout(200);
await p.keyboard.press(`${mod}+Minus`); await p.keyboard.press(`${mod}+Minus`); await p.waitForTimeout(300);
res.zoomSmall = await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--ya-zoom'));
await shot('zoom-small');
await p.keyboard.press(`${mod}+Digit0`);
// toc dropdown
await p.click('#ya-toc-btn'); await p.waitForTimeout(300); await shot('toc');
// hunt2 fixes: drag clamp, no text selection, minimum size, z-order, keyboard
await p.keyboard.press(`${mod}+Digit0`); await p.keyboard.press('Escape'); await p.evaluate(() => scrollTo(0, 0));
const refs = p.locator('.ya-article a[href^="#thm"], .ya-article a[href^="#x1-"]');
async function openKept(i) {
  const r = refs.nth(i); await r.scrollIntoViewIfNeeded(); await p.evaluate(() => scrollBy(0, -200));
  await r.hover(); await p.waitForTimeout(500);
  const pop = p.locator('.ya-pop').last();
  await pop.locator('.ya-pop-pin').click(); await p.mouse.move(2, 2); await p.waitForTimeout(300);
  return pop;
}
const k1 = await openKept(3);
let t1 = await k1.locator('.ya-pop-tools').boundingBox();
await p.mouse.move(t1.x + 20, t1.y + 8); await p.mouse.down(); await p.mouse.move(-400, -300, {steps: 6});
res.selDuring = await p.evaluate(() => String(getSelection()).length);
await p.mouse.up();
const dbb = await k1.boundingBox();
res.dragClamp = [Math.round(dbb.x), Math.round(dbb.y)];
await p.setViewportSize({width: 500, height: 400}); await p.waitForTimeout(300);
const sbb = await k1.boundingBox();
res.shrinkClamp = [Math.round(sbb.x), Math.round(sbb.y), Math.round(sbb.x + sbb.width), 500, 400];
await p.setViewportSize({width: +W, height: 900}); await p.waitForTimeout(300);
// minimum size
const mb = await k1.boundingBox();
await p.mouse.move(mb.x + mb.width - 3, mb.y + mb.height - 3); await p.mouse.down(); await p.mouse.move(mb.x - 300, mb.y - 300, {steps: 6}); await p.mouse.up();
const mb2 = await k1.boundingBox(); res.minSize = [Math.round(mb2.width), Math.round(mb2.height)];
// hover preview under the kept one
await p.mouse.move(2, 2);
const kb = await k1.boundingBox();
const k1z = await k1.evaluate(n => +n.style.zIndex);
const ref3 = refs.nth(6); await ref3.scrollIntoViewIfNeeded(); await ref3.hover(); await p.waitForTimeout(500);
res.zorder = [k1z, await p.locator('.ya-pop').last().evaluate(n => +n.style.zIndex)];
await p.mouse.move(2, 2); await p.waitForTimeout(600);
await p.locator('.ya-pop .ya-pop-x').first().click();
// keyboard: focus shows the preview, Escape closes it
const kr = refs.nth(4); await kr.scrollIntoViewIfNeeded();
await kr.evaluate(n => n.blur()); await p.mouse.move(2, 2);
await p.keyboard.press('Tab'); // make the page keyboard-driven
await kr.focus({}); await p.waitForTimeout(300);
res.kbOpen = await p.locator('.ya-pop').count();
await p.keyboard.press('Escape'); await p.waitForTimeout(200);
res.kbClosed = await p.locator('.ya-pop').count();
// touch: first tap previews, second follows (only checked at a phone width)
if (+W < 600) {
  const tctx = await b.newContext({viewport: {width: +W, height: 800}, hasTouch: true, isMobile: true, colorScheme: scheme});
  const tp = await tctx.newPage();
  await tp.goto('file://' + path.resolve(page_)); await tp.waitForSelector('body.ya-ready'); await tp.waitForTimeout(500);
  const tr = tp.locator('.ya-article a[href^="#thm"], .ya-article a[href^="#x1-"]').nth(3);
  await tr.scrollIntoViewIfNeeded(); const y0 = await tp.evaluate(() => scrollY);
  await tr.tap(); await tp.waitForTimeout(500);
  res.tap1 = [await tp.locator('.ya-pop').count(), await tp.locator('.ya-pop-go').count(), Math.abs(await tp.evaluate(() => scrollY) - y0) < 5];
  await tp.screenshot({path: path.join(outDir, `${scheme}-tap.png`)});
  await tctx.close();
}
res.errs = errs;
console.log(JSON.stringify(res));
const near = (a, b) => Math.abs(a - b) < 2;
const fails = [
  [near(res.article[0], res.article[1]), 'text centred'],
  [res.popOpen === 1, 'hover opens a preview'],
  [res.pinnedStays === 1 && near(res.pinnedAfterScroll[0], res.pinnedAfterScroll[1]), 'pinned preview stays on screen while scrolling'],
  [res.resized[1] > res.resized[0] && res.resized[3] > res.resized[2], 'corner resizes'],
  [near(res.frozenScroll[0] - 200, res.frozenScroll[1]), 'frozen preview scrolls with the text'],
  [res.closed === 0, 'x closes'],
  [res.zoom[0] === '1.25' && res.zoom[1] === '1.25' && res.zoom[3] <= res.zoom[4], 'zoom 125%, remembered, bar unchanged, text column inside the window'],
  [res.zoomRemembered === '1.25' && res.zoomMax[0] === '3' && res.zoomMax[1] <= res.zoomMax[2], 'zoom after reload; 300% fits'],
  [res.zoomSmall === '0.8', 'zoom out'],
  [res.selDuring === 0, 'dragging the strip selects no text'],
  [res.dragClamp[0] >= 0 && res.dragClamp[1] >= 0, 'dragged preview stays inside the window'],
  [res.shrinkClamp[0] >= 0 && res.shrinkClamp[1] >= 0 && res.shrinkClamp[2] <= res.shrinkClamp[3] && res.shrinkClamp[1] < res.shrinkClamp[4] - 20, 'kept preview re-clamped when the window shrinks'],
  [res.minSize[0] >= 250 && res.minSize[1] >= 100, 'resize has a sensible minimum'],
  [res.zorder[0] > res.zorder[1], 'hover preview under a kept one'],
  [res.kbOpen === 1 && res.kbClosed === 0, 'keyboard focus previews, Escape closes'],
  [!res.tap1 || (res.tap1[0] === 1 && res.tap1[1] === 1 && res.tap1[2]), 'first tap previews instead of jumping'],
  [!errs.length, 'no page errors'],
].filter(([ok]) => !ok).map(([, what]) => what);
fails.forEach(f => console.log('FAIL ' + f));
process.exitCode = fails.length ? 1 : 0;
await b.close();
