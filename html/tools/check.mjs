// tools/check.mjs -- text checks on a built page: MathJax errors, leftover
// backslash commands in the text, missing images/figures, private-use glyphs.
//   node tools/check.mjs <index.html>      (exit 1 if anything is found)
import fs from 'node:fs';
import path from 'node:path';
const file = process.argv[2];
const s = fs.readFileSync(file, 'utf8');
const dir = path.dirname(file);
const problems = [];
const n = (re) => (s.match(re) || []).length;
if (n(/merror|data-mjx-error/g)) problems.push(`${n(/merror|data-mjx-error/g)} MathJax errors`);
const text = s.replace(/<(script|style)[\s\S]*?<\/\1>/g, '')
  .replace(/<mjx-container[\s\S]*?<\/mjx-container>/g, '␂').replace(/<[^>]+>/g, '');
const cs = [...new Set(text.match(/\\[A-Za-z]{2,}/g) || [])];
if (cs.length) problems.push(`leftover macros in text: ${cs.slice(0, 10).join(' ')}`);
const pua = text.match(/[-�]/g);
if (pua) problems.push(`${pua.length} private-use/replacement glyphs`);
const missing = [...s.matchAll(/<(?:img|object|embed)[^>]*?(?:src|data)="([^"#?]+)"/g)].map(m => m[1])
  .filter(u => !/^(data:|https?:)/.test(u) && !fs.existsSync(path.join(dir, u)));
if (missing.length) problems.push(`missing files: ${[...new Set(missing)].slice(0, 10).join(' ')}`);
console.log(problems.length ? problems.join('\n') : 'ok: no MathJax errors, stray macros, glyphs or missing figures');
process.exit(problems.length ? 1 : 0);
