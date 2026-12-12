# HTML version of yalatex notes

Builds an interactive web page from one course of notes: hover previews of references, equations and defined words, folding, and TeX-aware find. tex4ht runs the real template and MathJax 4 sets the formulas, in Palatino like the PDF. The PDF doesn't need any of this.

```bash
~/latex/yalatex/html/setup.sh                         # once
cd ~/latex/yalatex/html
node build.mjs ../../notes/math606-notes              # ~1.5 min
node build.mjs ../../notes/math606-notes --skip-tex   # reuse the last tex4ht run
open ~/.cache/yalatex-html/out/math606-notes/index.html
```

Options: `--out DIR`, `--home URL` (the "All notes" button). The page expects to sit in `<course>/html/`, next to the PDF.

Needs TeX Live, Node 24 and Python 3. Everything installed or generated goes in `~/.cache/yalatex-html` (or `$YA_HTML_CACHE`), never in this folder, which TeX searches on every compile.

## Publishing

yuvals-notes' `.github/workflows/publish.yml` rebuilds the HTML of each changed course on every push to `main`.

## Files

- `ya.cfg`: tex4ht configuration (markup only; see its comments).
- `build.mjs`: runs tex4ht, then rebuilds the HTML.
- `web/`: the page's CSS and JS.
- `setup.sh`: installs the libraries into the cache.
- `tools/shot.mjs`: screenshots in Chrome, for checking.

## Notes

- Equation numbers come from `numberEquations` in `build.mjs`, not tex4ht. If the numbering rules in `ya-base.sty` change, it must follow.
- Only `\eqref` gets the right equation number; `\ref`/`\cref` to an equation may not.
- `ya-base`'s align patch fails under tex4ht. That's expected (the build says so).
- Find can't see inside formulas that contain a tableau or diagram, since those are pictures.
