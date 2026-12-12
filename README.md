# yalatex

This README is a work in progress.

My $\LaTeX$ template for math notes, homework, papers and presentations. When properly setup, every document on your machine should be able to see the package, so you only need one local copy of the preamble files. 

```latex
\documentclass[11pt]{article}
\usepackage[notes]{yalatex}

\begin{document}
\section{Groups}
\begin{defn}[Group]\label{defn:group}
  A group is a set $G$ with ...
\end{defn}
By \cref{defn:group}, $\Z$ is a group under addition.
\end{document}
```

yalatex gives you five modes (notes, homework, paper, beamer, essay), theorem environments, over a hundred macros, and a `yalatex` terminal command that starts new documents. It compiles with pdfLaTeX.

If you would like to try out the template without going through the steps of downloading locally, [try it on Overleaf](#overleaf-and-other-editors).

## Contents

### [Installation](#installation)
- [Quick install](#quick-install)
- [Manual install](#manual-install)
- [Overleaf and other editors](#overleaf-and-other-editors) 
- [Compiling from the terminal](#compiling-from-the-terminal)
- [Updating and uninstalling](#updating-and-uninstalling)

### [Usage](#usage)

- [Modes](#modes)
- [Fonts](#fonts)
- [The yalatex command](#the-yalatex-command) 
- [Theorem-like environments](#theorem-like-environments) 
- [Labels and references](#labels-and-references)
- [Figures](#figures)
- [Bibliography](#bibliography)
- [Macros](#macros)
- [Troubleshooting](#troubleshooting)
- [Acknowledgements](#acknowledgements)

---

# Installation

## Requirements

- **macOS or Linux.** Windows support coming eventually... (email [me](https://yuvalamit2.github.io/) if you want it).
- **A full TeX distribution:** [MacTeX](https://www.tug.org/mactex/) on a Mac (the full version, not BasicTeX), or TeX Live on Linux.
- **git**: to download and update yalatex.

## Quick install

1. Clone the repository and install:

```bash
git clone https://github.com/YuvalAmit2/yalatex.git ~/LaTeX/yalatex
~/LaTeX/yalatex/install.sh
```

2. Open a new terminal 

3. Run `yalatex check` to make sure everything is clear. You should get something like:
```
LaTeX:
  ✓ pdflatex
  ✓ latexmk
  ✓ biber
  ✓ kpsewhich
  ✓ LaTeX finds yalatex.sty: /Users/you/Library/texmf/tex/latex/yalatex/yalatex.sty
Terminal:
  ✓ yalatex command: /Users/you/LaTeX/yalatex/bin/yalatex
  ✓ author for new documents: Your Name
Updates:
  ✓ no local changes
  ✓ last update: 2026-12-11 (960e743)
```

3. Put the yalatex folder in a place on your machine that won't be affected by things like iCould, Dropbox, OneDrive, etc. I have it in `~/LaTeX/yalatex`.

<!-- ## What the installer does

1. **Checks for TeX:** pdflatex, latexmk, biber.
2. **Makes LaTeX find yalatex from any folder.** It links the yalatex folder into your personal TeX folder (`TEXMFHOME`: `~/Library/texmf` on a Mac, `~/texmf` on Linux). LaTeX searches that folder automatically, so `\usepackage{yalatex}` works in every document, wherever it lives.
3. **Puts the `yalatex` command on your PATH and saves your name** for new documents. Both go into your shell's startup file (`~/.zshrc`, `~/.bash_profile` or `~/.bashrc`) inside a marked block:
   ```bash
   # >>> yalatex >>>
   export PATH="$HOME/LaTeX/yalatex/bin:$PATH"
   export YALATEX_AUTHOR="Your Name"
   # <<< yalatex <<<
   ```
4. **Runs `yalatex check`** to confirm everything works.

It doesn't change `~/.latexmkrc` or anything else. Options: `--yes` (accept every default), `--author "Name"`, `--uninstall`. -->

## Manual install

```bash
# 1. Link yalatex into your personal TeX folder
mkdir -p "$(kpsewhich -var-value TEXMFHOME)/tex/latex"
ln -sfn ~/LaTeX/yalatex "$(kpsewhich -var-value TEXMFHOME)/tex/latex/yalatex"
kpsewhich yalatex.sty        # should print a path inside that folder

# 2. The yalatex command and your name
#    (zsh shown; for bash use ~/.bash_profile on a Mac, ~/.bashrc on Linux)
echo 'export PATH="$HOME/LaTeX/yalatex/bin:$PATH"' >> ~/.zshrc
echo 'export YALATEX_AUTHOR="Your Name"' >> ~/.zshrc
```

Note the "Your Name" part of the last line. Setting that to your name will make newly opened files using yalatex commands automatically have your name.
## Overleaf and other editors

To use the template on Overleaf, upload `yalatex.sty`, all `ya-*.sty` files, and `ya-macros.tex` to an Overleaf project, alongside a main `.tex` file. Overleaf compiles with pdfLaTeX by default, which is what yalatex wants.

Locally, any editor works, since nothing in the template depends on one. I write everything in my own editor (yalatex-editor), so a few files here are really for it:

- `editor/snippets.json` has the snippets it offers (type `THM`, `DEFN`, `PRF`, ... and press Tab).
- `ya-macros.tex` is a `.tex` file instead of a `.sty` so that its math preview can read the macros.
- `starters/` holds what new documents start with, both for `yalatex new...` and the editor's New menu.

If you use a different editor, you can ignore all of that.

## Compiling from the terminal

```bash
latexmk -pdf filename.tex
```

latexmk runs pdflatex (and biber) as many times as needed. yalatex's [`latexmkrc`](latexmkrc) puts everything LaTeX writes (`.aux`, `.log`, `.synctex.gz`, ...) into a `build/` folder next to the document and copies just the PDF next to the `.tex`. Install it as `~/.latexmkrc`:

```bash
ln -s ~/LaTeX/yalatex/latexmkrc ~/.latexmkrc
```

This file applies to every latexmk run on your computer, which is why the installer doesn't create it. The yalatex editor passes the same options itself.

## Updating and uninstalling

```bash
yalatex update                         # git pull, then lists what's new
~/LaTeX/yalatex/install.sh --uninstall # removes the TeX link and the block in your startup file
```

Uninstalling leaves the yalatex folder itself, so delete it afterwards if you like.

---

# Usage

## Modes

Load yalatex right after `\documentclass`, with one mode:

| Mode | Document class | What you get |
|---|---|---|
| `\usepackage[notes]{yalatex}` | `article` | colored theorem boxes, page headers with the section name, styled table of contents |
| `\usepackage[homework]{yalatex}` | `article` | the same fonts and layout, plain (unboxed) theorems numbered 1, 2, 3, ... |
| `\usepackage[paper]{yalatex}` | `amsart` | plain theorems in the usual journal style |
| `\usepackage[beamer]{yalatex}` | `beamer` | Madrid theme with serif fonts; beamer's own `theorem`, `definition`, ... |
| `\usepackage[essay]{yalatex}` | `article` | homework layout for statements and essays: "Page X of Y" footer, no hyphenation, no widows or orphans, title lifted, 2em indents |

With no option, the mode follows the class: `beamer` → beamer, `amsart` → paper, anything else → notes. All modes share the [macros](#macros), clickable references, TikZ, tikz-cd, ytableau, tcolorbox and listings. Add the option `bib` for a [bibliography](#bibliography).

## Fonts

Notes and homework are set in Palatino (the newpx fonts), and papers, beamer and essays in Latin Modern (LaTeX's usual Computer Modern look). Both have a real bold math font, so `\boldmath` and bold theorem titles make formulas bold too. In both, `\mathcal` is the Computer Modern calligraphic alphabet.

To use the other font in a document, add `palatino` or `lm` to the options:

```latex
\usepackage[paper,palatino]{yalatex}
```

The font setup is in `ya-fonts-palatino.sty` and `ya-fonts-lm.sty`. (Palatino's `\mathbb` has no lowercase letters, so `\mathbb{b}` prints nothing there.)

## The yalatex command

To create a new file in your current directory from the terminal, run;
```bash
yalatex <kind> <filename> [Title]
```
 `<kind>` can be `newnotes` `newcourse` `newhw` `newpaper` `newbeamer` or `newessay`. The `[Title]` is optional.


```bash
yalatex newnotes math606 'Math 606: Algebraic Geometry'
yalatex newcourse math606 'Algebraic Geometry I'
yalatex newhw hw03 'Homework 3'
yalatex newpaper hodge 'Hodge Theory on $\mathbb{C}$'
yalatex newbeamer jmm-talk 'My Talk'
yalatex newessay sop 'Statement of Purpose'
```

Each creates `./<name>/<name>.tex` from the matching starter in `starters/`, plus an empty `graphics/` folder, fills in the title (default: the name) and author (`YALATEX_AUTHOR`), and opens it in the yalatex editor if you have it (on a Mac). Names may contain letters, digits, `-`, `_` and `.`. **Use single quotes** around titles that contain `$`; inside double quotes the shell mangles `$...`.

| Command | |
|---|---|
| `yalatex help [command]` | list commands and details |
| `yalatex check` | checks the TeX installation and more |
| `yalatex update` | updates to the latest yalatex |

To change what new documents start with, edit `starters/starter-<mode>.tex`.

## Theorem-like environments

| Environment | Heading | notes | homework | paper |
|---|---|:-:|:-:|:-:|
| `thm` | Theorem | box | ✓ | ✓ |
| `prop` | Proposition | box | ✓ | ✓ |
| `lem` | Lemma | box | ✓ | ✓ |
| `cor` | Corollary | box | ✓ | ✓ |
| `conj` | Conjecture | box | ✓ | ✓ |
| `defn` | Definition | box | ✓ | ✓ |
| `ex` | Example | ✓ | ✓ | ✓ |
| `rmk` | Remark | ✓ | ✓ | ✓ |
| `claim` | Claim | ✓ | ✓ | ✓ |
| `que` | Question | ✓ | ✓ | ✓ |
| `exercise` | Exercise | ✓ | ✓ | ✓ |
| `notebox` | Note, or a heading you choose | box | | |
| `notethm` | Note, or a heading you choose | ✓ | ✓ | as `note` |
| `solution` | *Solution.* … □ | ✓ | ✓ | |

"box" means a colored box, ✓ the plain theorem style. In paper mode the note environment is called `note`; it works like `notethm`. `proof` (from amsthm) works everywhere. Beamer mode uses beamer's built-in environments.

**Unnumbered:** add `*`, e.g. `\begin{thm*}`.

**Titles and options:**

```latex
\begin{thm}[Fundamental Theorem of Algebra]   % notes boxes thm/prop/lem/conj: the title replaces "Theorem"
\begin{defn}[Group]                           % everywhere else: "Definition (Group)"
\begin{notebox}[Warning]                      % notebox: "Warning" instead of "Note"
\begin{notethm}[Warning][Signs]               % notethm/note: heading word, then title
\begin{lem}[][colback=yellow!10]              % notes boxes: tcolorbox options go second
```

**Numbering:** in notes and paper mode, theorems, definitions, examples, ... share one counter that restarts each section (Theorem 2.1, Definition 2.2, Example 2.3). Homework numbers them 1, 2, 3, ... through the whole document. In notes and homework, exercises have their own count (Exercise 1, 2, ...); in paper mode they share the main one.

**Adding your own** (in the preamble):

```latex
% notes, boxed: name, heading, color, \cref name, plural
\newnamedbox{fact}{Fact}{thmcolor}{Fact}{Facts}      % a title replaces the heading, like thm
\newregbox{axiom}{Axiom}{defcolor}{Axiom}{Axioms}    % "Axiom (title)", like defn
% notes or homework, plain: name, heading, \cref name, plural, color, counter
\newthmtype{obs}{Observation}{Observation}{Observations}{black}{maincounter}
% paper, plain: name, heading, \cref name, plural
\newthmtype{obs}{Observation}{Observation}{Observations}
```

## Labels and references

Put `\label` inside any numbered environment, and refer to it with `\cref`:

```latex
\begin{thm}[Main]\label{thm:main} ... \end{thm}
\begin{equation}\label{eq:key} e^{i\pi} = -1 \end{equation}

By \cref{thm:main} and \cref{eq:key} ...   % "By Theorem 1.2 and Eq. (1) ..."
\cref{thm:main,lem:a,prop:b}                % "Theorem 1.2, Lemma 1.3, and Proposition 1.4"
```

**Displayed formulas: `eq`.** `\begin{eq} ... \end{eq}` is `align*` (lines with `&` and `\\`) where a line gets a number exactly when it has a `\label`. `align`, `align*` and the rest are standard amsmath.

```latex
\begin{eq}
  f(x) &= (x+1)^2 \\
       &= x^2 + 2x + 1 \label{eq:square}   % only this line is numbered
\end{eq}
```

`\cref` writes the name for you, always capitalized, and the whole phrase links to the right place. `\ref` gives just the number. Prefixes like `thm:`, `lem:`, `eq:` are a common habit, but any label works. (In notes-mode boxes, the older form `\begin{thm}[Title][label=thm:main]` also works.)

## Figures

```latex
\includegraphics[width=0.5\linewidth]{diagram}    % looks in the document's graphics/ folder
\figbox{\includegraphics{diagram}}                % centered, inside a theorem box, without a float
```

For commutative diagrams use `tikzcd` (you can draw them at [q.uiver.app](https://q.uiver.app) and paste the code); for Young tableaux, `ytableau`.

## Bibliography

```latex
\usepackage[notes,bib]{yalatex}   % add bib to the options
\addbibresource{references.bib}   % in the preamble (commented out in the starters)
...
\cite{hartshorne}
...
\printbibliography
```

This uses biblatex with biber and alphabetic labels like [Har77]. latexmk (and the yalatex editor) run biber automatically. Without `bib`, biblatex isn't loaded, which saves about half a second to a second per compile.

## Macros

All of them are in `ya-macros.tex`. The main ones:

**Letters**

| | |
|---|---|
| `\N \Z \Q \R \C \F \A \P \H \D \T` | blackboard bold: ℕ ℤ ℚ ℝ ℂ 𝔽 𝔸 ℙ ℍ 𝔻 𝕋 |
| `\cF \cO \cU \cE \cG \cH \cM \cC \cD` | calligraphic: 𝓕 𝓞 𝓤 ... |
| `\mb{X}`, `\mc{X}`, `\mf{p}` | any letter in `\mathbb`, `\mathcal`, `\mathfrak` |
| `\veps` | ε (`\varepsilon`) |

**Delimiters that grow with their contents**

| | |
|---|---|
| `\paren{x}` `\braks{x}` `\brax{x}` | ( x )  [ x ]  { x } |
| `\abs{x}` `\norm{x}` `\floor{x}` | \|x\|  ‖x‖  ⌊x⌋ |
| `\angles{x}` `\aangles{x}` | ⟨x⟩  ⟨⟨x⟩⟩ |
| `\brax{x \in G \setbar x^2 = e}` | set-builder notation; the bar grows too |

**Arrows** (optional labels, above then below: `\arr[f]`, `\inj[f][\sim]`, `\surj[][g]`; the arrow grows with them)

| | |
|---|---|
| `\arr` `\lrarr` `\inj` `\surj` `\maps` | →  ↔  ↪  ↠  ↦ |
| `\xsim{f}` `\xsimeq{f}` | ∼ and ≃ with a label on top that grow too (`\xsim[below]{above}`, like `\xrightarrow`) |

**With arguments**

| | |
|---|---|
| `\matr{a & b \\ c & d}` | matrix in parentheses |
| `\case{1 & x > 0 \\ 0 & \text{otherwise}}` | cases |
| `\leg{a}{p}` | Legendre symbol (a/p) |
| `\partder{f}{x}`, `\partder[2]{f}{x}` | ∂f/∂x, ∂²f/∂x² |
| `\restr{f}{U}`, `\restr{f}` | restriction f\|_U, the bar as tall as f |
| `\ovrbr{x+y}{n}`, `\undbr{x+y}{n}` | brace over/under x+y labeled n |
| `\ovrund{\to}{a}{b}` | a symbol with a above and b below |

**Operator names**, upright with the right spacing: `\Hom \End \Aut \Gal \Spec \Pic \Ker \coker \img \Tr \tr \rank \Span \lcm \ord \GL \SL \PGL \PSL \Res \Ind \Frob \Ext \Tor \Ann \supp \Var` and more. For a one-off, `\w{name}` (e.g. `\w{Sym}^2 V`).

**Standard commands that yalatex changes:**

| Command | In yalatex | Normally |
|---|---|---|
| `\bar` `\hat` `\tilde` | wide versions (`\overline`, `\widehat`, `\widetilde`) | narrow accents |
| `\P` `\H` | ℙ, ℍ | ¶, a Hungarian accent |
| `\Re` `\Im` | Re, Im (upright) | ℜ, ℑ |
| `\div` | div (an operator name) | ÷ |
| `\mod{n}`, `\pmod{n}` | `a \mod{n}`, `a \pmod{n}` with wider spacing | similar |
| `\th` (also `\st`, `\nd`) | superscript: `n\th` gives nᵗʰ | þ |

## Interactive HTML notes

`html/` turns a course of yalatex notes into a web page: hover previews of references, equations and defined words, folding, TeX-aware find, and the same Palatino as the PDF. It's built for yalatex's notes mode, so other templates won't get the interactive parts. See [html/README.md](html/README.md).

## Troubleshooting

| Problem | Fix |
|---|---|
| ``File `yalatex.sty' not found`` | LaTeX can't find the template: run `install.sh`, or check with `kpsewhich yalatex.sty`. |
| `yalatex: command not found` | Open a new terminal. If that doesn't help, run `echo $SHELL`: the installer wrote to that shell's startup file, and a terminal running a different shell won't read it. |
| `\cref` prints "Section" instead of "Theorem" | The `\label` is outside the environment, or inside an unnumbered `*` one. |
| Anything else | `yalatex check` shows what's missing. |

## Acknowledgements

A huge thank you to [Gilles Castel](https://castel.dev) and [Jason Chen](https://github.com/chezbgone). Gilles's famous write-ups on taking lecture notes in LaTeX with Vim, and Jason's own setup, inspired this one. Much of what is here started as an attempt to get something as fast and pleasant as theirs.

## License

MIT. See [LICENSE](LICENSE).
