# latexmk settings for yalatex documents. Install it as ~/.latexmkrc (the
# leading dot makes it hidden), e.g.
#   ln -s ~/LaTeX/yalatex/latexmkrc ~/.latexmkrc
# latexmk reads it on every run: in the terminal, in VS Code (LaTeX Workshop)
# and in the yalatex editor (which passes the same options itself).

# Everything LaTeX writes (.aux, .log, .toc, .synctex.gz, ..., and the PDF)
# goes into a build/ folder next to the document; then the PDF alone is copied
# next to the .tex. So a document's folder holds just the .tex and its .pdf.
$aux_dir = 'build';
$out_dir = 'build';
$out2_dir = '.';
@out2_exts = ('pdf');

# Only run biber/bibtex when the document actually uses a .bib file
# (\addbibresource{...} or \bibliography{...}). yalatex always loads biblatex,
# so without this latexmk may run biber, plus an extra pdflatex pass, on every
# build of notes that have no citations.
$bibtex_use = 1;

# Always write SyncTeX data (build/<name>.synctex.gz), as the yalatex editor
# does, so editor and terminal builds agree and a viewer finds a current file.
$pdflatex = 'pdflatex -synctex=1 %O %S';
$lualatex = 'lualatex -synctex=1 %O %S';
$xelatex  = 'xelatex -synctex=1 %O %S';
