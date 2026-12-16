#!/bin/bash
# \maps / \xmapsto: the bar must be at the left end of the shaft (like \mapsto),
# not crossing it. Renders an empty-label arrow and checks that the leftmost
# ink column is the tall bar, not the thin shaft.
set -e
d=$(mktemp -d); cd "$d"
cat > t.tex <<'TEX'
\documentclass{article}
\usepackage[notes]{yalatex}
\pagestyle{empty}
\begin{document}
\Huge $\maps$
\end{document}
TEX
pdflatex -interaction=nonstopmode t.tex >/dev/null
gs -q -dNOPAUSE -dBATCH -sDEVICE=pbmraw -r1200 -sOutputFile=t.pbm t.pdf
python3 -I - <<'PY'
import re
raw=open('t.pbm','rb').read()
m=re.match(rb'P4\s+(?:#[^\n]*\n\s*)*(\d+)\s+(\d+)\s',raw)
w,h=int(m.group(1)),int(m.group(2)); rb=(w+7)//8; rows=raw[m.end():]
def ink(x,y): return (rows[y*rb+x//8]>>(7-x%8))&1
cols=[sum(ink(x,y) for y in range(h)) for x in range(w)]
first=next(x for x,c in enumerate(cols) if c)
# first ink column of the first line: bar height vs shaft thickness
bar=max(cols[first:first+3]); 
# shaft thickness = median ink count in the middle of the arrow
mid=sorted(c for c in cols if c)[len([c for c in cols if c])//2]
print('leftmost column ink',bar,'typical',mid)
import sys
sys.exit(0 if bar>=3*mid else 1)
PY
echo OK
