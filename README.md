# yalatex

This README is a work in progress.

My $\LaTeX$ template for math notes, homework, papers and presentations. Once installed, every document on your machine can use it, so you keep one copy of the preamble.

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

![Notes mode: theorem boxes, references and a tikz-cd diagram](docs/images/notes.png)

To try it without installing anything, [use it on Overleaf](#overleaf-and-other-editors).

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
- **A full TeX distribution:** [MacTeX](https://www.tug.org/mactex/) (not BasicTeX) on a Mac, TeX Live on Linux.
- **git**

## Quick install

Put yalatex somewhere that iCloud, Dropbox, OneDrive and the like don't sync. I use `~/LaTeX/yalatex`.

```bash
git clone https://github.com/YuvalAmit2/yalatex.git ~/LaTeX/yalatex
~/LaTeX/yalatex/install.sh
```

Then open a new terminal and run `yalatex check`; everything should get a ✓.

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

# 2. The yalatex command, and your name for new documents
#    (zsh shown; for bash use ~/.bash_profile on a Mac, ~/.bashrc on Linux)
echo 'export PATH="$HOME/LaTeX/yalatex/bin:$PATH"' >> ~/.zshrc
echo 'export YALATEX_AUTHOR="Your Name"' >> ~/.zshrc
```

## Overleaf and other editors

On Overleaf, upload `yalatex.sty`, the `ya-*.sty` files and `ya-macros.tex` next to your main `.tex` file.

Any editor works. `editor/` and `starters/` are used by my own editor (yalatex-editor); elsewhere you can ignore them.

## Compiling from the terminal

```bash
latexmk -pdf filename.tex
```

To keep `.aux`, `.log` and the rest in a `build/` folder, with only the PDF next to the `.tex`, use yalatex's [`latexmkrc`](latexmkrc) (it applies to every latexmk run, so the installer leaves it to you):

```bash
ln -s ~/LaTeX/yalatex/latexmkrc ~/.latexmkrc
```

## Updating and uninstalling

```bash
yalatex update
~/LaTeX/yalatex/install.sh --uninstall   # then delete the folder if you like
```

---

# Usage

## Modes

Load yalatex right after `\documentclass`, with one mode:

| Mode | Document class | What you get |
|---|---|---|
| `\usepackage[notes]{yalatex}` | `article` (or `report` for chapters) | colored theorem boxes, section names in the header |
| `\usepackage[homework]{yalatex}` | `article` | plain theorems numbered 1, 2, 3, ... |
| `\usepackage[paper]{yalatex}` | `amsart` | the usual journal style |
| `\usepackage[beamer]{yalatex}` | `beamer` | Madrid theme with serif fonts |
| `\usepackage[essay]{yalatex}` | `article` | statements and essays: 1in margins, "Page X of Y" footer |

With no option, the mode follows the class. Add `bib` for a [bibliography](#bibliography).

## Fonts

Notes and homework use Palatino; papers, beamer and essays use Latin Modern. Add `palatino` or `lm` to switch:

```latex
\usepackage[paper,palatino]{yalatex}
```

(Palatino's `\mathbb` has no lowercase letters.)

## The yalatex command

```bash
yalatex newnotes math606 'Math 606: Algebraic Geometry'
yalatex newcourse math606 'Algebraic Geometry I'     # notes with chapters
yalatex newhw hw03 'Homework 3'
yalatex newpaper hodge 'Hodge Theory on $\mathbb{C}$'
yalatex newbeamer jmm-talk 'My Talk'
yalatex newessay sop 'Statement of Purpose'
```

Each makes `./<name>/<name>.tex` (plus a `graphics/` folder) from `starters/`, with your title and name filled in. Use single quotes around titles with `$`. `yalatex help` lists the other commands.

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

Add `*` for unnumbered (`thm*`). Beamer uses its own environments.

```latex
\begin{thm}[Fundamental Theorem of Algebra]   % notes boxes thm/prop/lem/conj: the title replaces "Theorem"
\begin{defn}[Group]                           % everywhere else: "Definition (Group)"
\begin{notebox}[Warning]                      % "Warning" instead of "Note"
\begin{notethm}[Warning][Signs]               % heading word, then title
\begin{lem}[][colback=yellow!10]              % notes boxes: tcolorbox options go second
```

Notes and papers number per section (Theorem 2.1, Definition 2.2); homework numbers 1, 2, 3, ...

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

```latex
\begin{thm}[Main]\label{thm:main} ... \end{thm}
By \cref{thm:main} ...          % "By Theorem 1.2 ..."
\cref{thm:main,lem:a}           % "Theorem 1.2 and Lemma 1.3"
```

`eq` is `align*` where a line is numbered only if it has a `\label`:

```latex
\begin{eq}
  f(x) &= (x+1)^2 \\
       &= x^2 + 2x + 1 \label{eq:square}   % only this line is numbered
\end{eq}
```

## Figures

```latex
\includegraphics[width=0.5\linewidth]{diagram}    % from the document's graphics/ folder
\figbox{\includegraphics{diagram}}                % centered, works inside a theorem box
```

`tikzcd` (try [q.uiver.app](https://q.uiver.app)) and `ytableau` are loaded.

## Bibliography

```latex
\usepackage[notes,bib]{yalatex}
\addbibresource{references.bib}
...
\cite{hartshorne}
...
\printbibliography
```

biblatex with biber, alphabetic labels like [Har77].

## Macros

All of them are in `ya-macros.tex`. The main ones:

**Letters**

| | |
|---|---|
| `\N \Z \Q \R \C \F \A \P \H \D \T` | ℕ ℤ ℚ ℝ ℂ 𝔽 𝔸 ℙ ℍ 𝔻 𝕋 |
| `\cF \cO \cU \cE \cG \cH \cM \cC \cD` | 𝓕 𝓞 𝓤 ... |
| `\mb{X}`, `\mc{X}`, `\mf{p}` | `\mathbb`, `\mathcal`, `\mathfrak` |
| `\veps` | ε |

**Delimiters** (they grow with their contents)

| | |
|---|---|
| `\paren{x}` `\braks{x}` `\brax{x}` | ( x )  [ x ]  { x } |
| `\abs{x}` `\norm{x}` `\floor{x}` | \|x\|  ‖x‖  ⌊x⌋ |
| `\angles{x}` `\aangles{x}` | ⟨x⟩  ⟨⟨x⟩⟩ |
| `\brax{x \in G \setbar x^2 = e}` | set-builder notation |

**Arrows** (labels above, then below: `\arr[f]`, `\inj[f][\sim]`)

| | |
|---|---|
| `\arr` `\lrarr` `\inj` `\surj` `\maps` | →  ↔  ↪  ↠  ↦ |
| `\xsim{f}` `\xsimeq{f}` | ∼ and ≃ with a label |

**With arguments**

| | |
|---|---|
| `\matr{a & b \\ c & d}` | matrix in parentheses |
| `\case{1 & x > 0 \\ 0 & \text{otherwise}}` | cases |
| `\leg{a}{p}` | Legendre symbol |
| `\partder{f}{x}`, `\partder[2]{f}{x}` | ∂f/∂x, ∂²f/∂x² |
| `\restr{f}{U}` | f\|_U |
| `\ovrbr{x+y}{n}`, `\undbr{x+y}{n}` | labeled brace over/under |
| `\ovrund{\to}{a}{b}` | a symbol with a above and b below |

**Operators:** `\Hom \End \Aut \Gal \Spec \Pic \Ker \coker \img \Tr \tr \rank \Span \lcm \ord \GL \SL \PGL \PSL \Res \Ind \Frob \Ext \Tor \Ann \supp \Var` and more; `\w{Sym}` for a one-off.

**Standard commands that yalatex changes:**

| Command | In yalatex | Normally |
|---|---|---|
| `\bar` `\hat` `\tilde` | wide versions | narrow accents |
| `\P` `\H` | ℙ, ℍ | ¶, a Hungarian accent |
| `\Re` `\Im` | Re, Im | ℜ, ℑ |
| `\div` | div | ÷ |
| `\th` (also `\st`, `\nd`) | `n\th` gives nᵗʰ | þ |

## Interactive HTML notes

`html/` turns a course of yalatex notes into an interactive web page. See [html/README.md](html/README.md).

## Troubleshooting

| Problem | Fix |
|---|---|
| ``File `yalatex.sty' not found`` | Run `install.sh`. |
| `yalatex: command not found` | Open a new terminal. Still missing? The installer wrote to the startup file of `echo $SHELL`'s shell. |
| `\cref` says "Section" instead of "Theorem" | The `\label` is outside the environment, or in a `*` one. |
| Anything else | `yalatex check` |

## Acknowledgements

A huge thank you to [Gilles Castel](https://castel.dev) and [Jason Chen](https://github.com/chezbgone). Gilles's famous write-ups on taking lecture notes in LaTeX with Vim, and Jason's own setup, inspired this one. Much of what is here started as an attempt to get something as fast and pleasant as theirs.

## License

MIT. See [LICENSE](LICENSE).
