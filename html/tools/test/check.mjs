// tools/test/check.mjs -- builds the two fixture courses here and checks the
// build: equation numbers (by chapter in a report, by section in an article),
// "$a$ $b$" kept as two formulas, undefined commands reported, diagrams sized
// so their letters are the text's size.
//   node tools/test/check.mjs          (from yalatex/html; ~1 min)
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const HTML = path.resolve(HERE, '../..');
const CACHE = process.env.YA_HTML_CACHE || path.join(os.homedir(), '.cache', 'yalatex-html');
let failed = 0;
const check = (ok, what) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); if (!ok) failed++; };
for (const [course, nums] of [['ya-fixture-report', ['1.1', '1.2', '2.1']], ['ya-fixture-article', ['1.1', '2.1', '3.1']]]) {
  let log = '';
  try { log = execFileSync('node', ['build.mjs', path.join(HERE, course)], {cwd: HTML, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']}); }
  catch (e) { log = String(e.stdout); }
  const html = fs.readFileSync(path.join(CACHE, 'out', course, 'index.html'), 'utf8');
  const tags = [...html.matchAll(/data-tex="[^"]*\\tag\{([^}]*)\}/g)].map(m => m[1]);
  check(JSON.stringify(tags) === JSON.stringify(nums), `${course}: equation numbers ${tags} (want ${nums})`);
  check(!/data-tex="[^"]*\\[()]/.test(html), `${course}: no formula holds a literal \\( or \\)`);
  check(/data-tex="\s*n\(k\) &lt; \\infty\s*"/.test(html) && /data-tex="\s*k\s*"/.test(html), `${course}: "$n(k) < \\infty$ $k$" stays two formulas`);
  check(/undefined \\yaNoSuchMacro/.test(log), `${course}: the undefined command is reported`);
  const w = +html.match(/<img[^>]*src="[^"]*\.svg"[^>]*style="width: ([\d.]+)em/)?.[1];
  // the diagram's two nodes plus a short arrow: wider than one node (~10em at
  // the text's size), far narrower than at dvisvgm's 1.4 magnification
  check(w > 14 && w < 24, `${course}: diagram width ${w}em`);
}
process.exit(failed ? 1 : 0);
