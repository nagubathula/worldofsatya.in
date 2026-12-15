"""Check every PDF in out/: pages, font types, clean text, last-page fill. Saves previews."""
import re
import sys
from pathlib import Path

import pymupdf
from docx import Document

out = Path(__file__).parent / "out"
prev = Path(sys.argv[1]) if len(sys.argv) > 1 else out / "previews"
prev.mkdir(exist_ok=True)

for pdf in sorted(out.glob("*.pdf")):
    d = pymupdf.open(pdf)
    fonts = {f[2] for p in d for f in p.get_fonts()}
    text = "".join(p.get_text() for p in d)
    broken = re.findall(r"\b[A-Z] [a-z]{2,}", text)  # "L ed" style splits
    last = d[-1]
    bottom = max((b[3] for b in last.get_text("blocks")), default=0)
    fill = round(bottom / last.rect.height * 100)
    dates_ok = "May 2025" in text or "MAY 2025" in text
    print(f"{pdf.stem:52} pages={len(d)} last-page-fill={fill}% fonts={sorted(fonts)} dates={dates_ok} broken={broken[:3]}")
    for i, p in enumerate(d):
        p.get_pixmap(dpi=70).save(prev / f"{pdf.stem}-p{i + 1}.png")

for dx in sorted(out.glob("*.docx")):
    doc = Document(dx)
    print(f"{dx.stem:52} docx paragraphs={len(doc.paragraphs)}")
