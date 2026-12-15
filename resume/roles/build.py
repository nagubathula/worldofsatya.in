"""Build ATS and designed resumes for each role in content.ROLES.

Writes, per role, into out/:
  <name>_<Role>_ATS.html / .docx   plain single column for applicant tracking systems
  <name>_<Role>_Designed.html      for people reading it: header, number strip, grid
Render the HTML to PDF with render.ps1 (headless Chrome).
"""
import re
from html import unescape
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Pt, RGBColor, Mm

import content as C

OUT = Path(__file__).parent / "out"
OUT.mkdir(exist_ok=True)
FILE_STEM = "Nagubathula_Satya_Sai"

FONTS = """
  @font-face { font-family: "Inter Resume"; font-weight: 400; src: url("../../fonts/Inter-Regular.ttf") format("truetype"); }
  @font-face { font-family: "Inter Resume"; font-weight: 500; src: url("../../fonts/Inter-Medium.ttf") format("truetype"); }
  @font-face { font-family: "Inter Resume"; font-weight: 700; src: url("../../fonts/Inter-Bold.ttf") format("truetype"); }
"""


def experience_for(role):
    """Yield (company, where, company_dates, [(title, dates, [bullets])]) with empty roles dropped."""
    for exp in C.EXPERIENCE:
        roles = []
        for r in exp["roles"]:
            keys = role["bullets"].get(r["key"], [])
            if keys:
                roles.append((r["title"], r["dates"] or exp["dates"], [C.B[k] for k in keys]))
        if roles:
            yield exp["company"], exp["where"], exp["dates"], roles


def plain(html):
    return unescape(re.sub(r"<[^>]+>", "", html))


# ---------------------------------------------------------------- ATS (HTML)

ATS_CSS = FONTS + """
  @page { size: A4; margin: 12mm 15mm 11mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: "Inter Resume", Arial, sans-serif; font-feature-settings: "liga" 0, "clig" 0;
         color: #111; font-size: 9.4pt; line-height: 1.38; letter-spacing: -0.01em; }
  a { color: #111; text-decoration: none; }
  h1 { font-size: 19pt; font-weight: 700; letter-spacing: -0.02em; line-height: 1.15; }
  .headline { font-size: 10.6pt; font-weight: 500; margin-top: 0.6mm; }
  .contact { margin-top: 1mm; color: #222; }
  h2 { font-size: 10.4pt; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em;
       margin: 4mm 0 1.5mm; padding-bottom: 0.6mm; border-bottom: 0.7pt solid #111; break-after: avoid; }
  .job { margin-bottom: 2.2mm; break-inside: avoid; }
  .job-line { font-weight: 700; }
  .job-line span { font-weight: 400; }
  ul { margin: 0.6mm 0 0 4.6mm; }
  li { margin-bottom: 0.5mm; }
  b { font-weight: 700; }
  p.skill { margin-bottom: 0.7mm; }
"""


def ats_html(role):
    c = C.CONTACT
    links = " | ".join(text for text, _ in c["links"])
    parts = [f"""<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>{c['name']} - {role['title']} - Resume</title><style>{ATS_CSS}</style></head><body>
<h1>{c['name']}</h1>
<p class="headline">{role['headline']}</p>
<p class="contact">{c['location']} | {c['email']} | {c['phone']}</p>
<p class="contact">{links}</p>
<h2>Summary</h2><p>{role['summary']}</p>
<h2>Skills</h2>"""]
    for k in role["skills"]:
        label, items = C.SK[k]
        parts.append(f'<p class="skill"><b>{label}:</b> {items}</p>')
    parts.append("<h2>Experience</h2>")
    for company, where, _, roles in experience_for(role):
        for title, dates, bullets in roles:
            parts.append(f'<div class="job"><p class="job-line">{title} <span>| {company} | {where} | {dates}</span></p><ul>')
            parts += [f"<li><b>{label}:</b> {text}</li>" for label, text in bullets]
            parts.append("</ul></div>")
    parts.append("<h2>Projects</h2>")
    for key in role["projects"]:
        name, path, stack, text = C.PROJECTS[key]
        url = f" | worldofsatya.in{path}" if path else ""
        parts.append(f'<div class="job"><p class="job-line">{name} <span>| {stack}{url}</span></p><ul><li>{text}</li></ul></div>')
    deg, school, gpa, year = C.EDUCATION
    parts.append(f"<h2>Education</h2><p><b>{deg}</b>, {school}, {gpa}, {year}</p>")
    parts.append("<h2>Achievements and Community</h2><ul>")
    parts += [f"<li>{a}</li>" for a in C.ACHIEVEMENTS]
    parts.append("</ul></body></html>")
    return "\n".join(parts)


# ---------------------------------------------------------------- ATS (DOCX)

def add_rich(par, html, size=10):
    """Add text to a paragraph, bolding <b> runs and dropping other tags."""
    # re.split with a capture group alternates: outside <b>, inside <b>, outside, ...
    for i, chunk in enumerate(re.split(r"<b>(.*?)</b>", html)):
        text = plain(chunk)
        if text:
            run = par.add_run(text)
            run.bold = i % 2 == 1
            run.font.size = Pt(size)


def ats_docx(role, path):
    c = C.CONTACT
    doc = Document()
    sec = doc.sections[0]
    sec.page_width, sec.page_height = Mm(210), Mm(297)
    sec.left_margin = sec.right_margin = Mm(16)
    sec.top_margin = sec.bottom_margin = Mm(13)
    normal = doc.styles["Normal"]
    normal.font.name = "Arial"
    normal.font.size = Pt(10)
    normal.paragraph_format.space_after = Pt(2)

    def heading(text):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(9)
        p.paragraph_format.space_after = Pt(3)
        r = p.add_run(text.upper())
        r.bold = True
        r.font.size = Pt(11)

    def bullet(html):
        p = doc.add_paragraph(style="List Bullet")
        p.paragraph_format.space_after = Pt(1.5)
        add_rich(p, html)

    p = doc.add_paragraph()
    r = p.add_run(c["name"])
    r.bold = True
    r.font.size = Pt(18)
    p = doc.add_paragraph()
    r = p.add_run(role["headline"])
    r.font.size = Pt(11)
    doc.add_paragraph(f"{c['location']} | {c['email']} | {c['phone']}")
    doc.add_paragraph(" | ".join(text for text, _ in c["links"]))

    heading("Summary")
    add_rich(doc.add_paragraph(), role["summary"])
    heading("Skills")
    for k in role["skills"]:
        label, items = C.SK[k]
        add_rich(doc.add_paragraph(), f"<b>{label}:</b> {items}")
    heading("Experience")
    for company, where, _, roles in experience_for(role):
        for title, dates, bullets in roles:
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(4)
            add_rich(p, f"<b>{title}</b> | {company} | {where} | {dates}")
            for label, text in bullets:
                bullet(f"<b>{label}:</b> {text}")
    heading("Projects")
    for key in role["projects"]:
        name, proj_path, stack, text = C.PROJECTS[key]
        url = f" | worldofsatya.in{proj_path}" if proj_path else ""
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(4)
        add_rich(p, f"<b>{name}</b> | {stack}{url}")
        bullet(text)
    heading("Education")
    deg, school, gpa, year = C.EDUCATION
    add_rich(doc.add_paragraph(), f"<b>{deg}</b>, {school}, {gpa}, {year}")
    heading("Achievements and Community")
    for a in C.ACHIEVEMENTS:
        bullet(a)
    doc.core_properties.author = c["name"]
    doc.core_properties.title = f"{c['name']} - {role['title']} - Resume"
    doc.save(path)


# ---------------------------------------------------------------- Designed

ACCENT = "#2f5bff"
DES_CSS = FONTS + f"""
  @page {{ size: A4; margin: 12mm 14mm 11mm; }}
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  body {{ font-family: "Inter Resume", Arial, sans-serif; font-feature-settings: "liga" 0, "clig" 0;
         color: #16161c; font-size: 9pt; line-height: 1.36; letter-spacing: -0.012em; }}
  a {{ color: inherit; text-decoration: none; }}
  b {{ font-weight: 700; }}
  main a {{ color: {ACCENT}; }}
  header {{ display: flex; justify-content: space-between; align-items: flex-end; gap: 8mm;
           padding-bottom: 4mm; border-bottom: 1.6pt solid #16161c; }}
  h1 {{ font-size: 27pt; font-weight: 700; letter-spacing: -0.04em; line-height: 1; }}
  .headline {{ margin-top: 2mm; font-size: 10.8pt; font-weight: 500; color: {ACCENT}; letter-spacing: -0.015em; }}
  header > div {{ flex: 1 1 auto; min-width: 0; }}
  .contact {{ flex: 0 0 auto; text-align: right; font-size: 8.2pt; line-height: 1.55; color: #4a4a55; white-space: nowrap; }}
  .contact a {{ color: #16161c; }}
  .summary {{ margin-top: 3.4mm; font-size: 9.5pt; line-height: 1.46; color: #2a2a33; }}
  .stats {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 4mm; margin-top: 4mm; }}
  .stat {{ border-top: 0.8pt solid #d6d6de; padding-top: 1.8mm; }}
  .stat .n {{ font-size: 17pt; font-weight: 700; letter-spacing: -0.035em; color: {ACCENT}; line-height: 1.05; }}
  .stat .l {{ font-size: 7.9pt; color: #5a5a66; margin-top: 0.6mm; line-height: 1.3; }}
  h2 {{ font-size: 8pt; font-weight: 700; text-transform: uppercase; letter-spacing: 0.14em; color: {ACCENT};
       margin: 4.6mm 0 1.9mm; break-after: avoid; }}
  .job {{ margin-bottom: 2.5mm; break-inside: avoid; }}
  .job-head {{ display: flex; justify-content: space-between; gap: 6mm; }}
  .company {{ font-size: 10.2pt; font-weight: 700; letter-spacing: -0.02em; }}
  .meta {{ font-size: 7.6pt; font-weight: 500; text-transform: uppercase; letter-spacing: 0.08em; color: #7a7a86;
          white-space: nowrap; padding-top: 0.6mm; }}
  .title {{ font-weight: 500; color: #3a3a44; margin-top: 0.3mm; }}
  .sub {{ display: flex; justify-content: space-between; margin-top: 1.4mm; }}
  ul {{ margin: 0.8mm 0 0 4mm; }}
  li {{ margin-bottom: 0.5mm; padding-left: 0.6mm; }}
  li::marker {{ color: {ACCENT}; }}
  .projects {{ display: grid; grid-template-columns: 1fr 1fr; gap: 3mm 6mm; }}
  .proj {{ break-inside: avoid; border-left: 1.4pt solid {ACCENT}; padding-left: 3mm; }}
  .proj .name {{ font-weight: 700; font-size: 9.6pt; }}
  .proj .stack {{ font-size: 7.6pt; color: #7a7a86; margin: 0.4mm 0 0.8mm; }}
  .foot {{ display: grid; grid-template-columns: 1.15fr 1fr; gap: 8mm; break-inside: avoid; }}
  .skill {{ margin-bottom: 1.2mm; }}
  .skill b {{ display: block; font-size: 7.8pt; text-transform: uppercase; letter-spacing: 0.06em; color: #4a4a55; }}
  .edu b {{ font-weight: 700; }}
  .foot ul {{ margin-top: 1.2mm; }}
"""


def designed_html(role):
    c = C.CONTACT
    contact = "<br>".join([
        f'<a href="mailto:{c["email"]}">{c["email"]}</a>',
        f'<a href="{c["phone_href"]}">{c["phone"]}</a>',
        *[f'<a href="{url}">{text}</a>' for text, url in c["links"]],
        "Hyderabad · open to remote, relocation",
    ])
    stats = "".join(f'<div class="stat"><div class="n">{n}</div><div class="l">{l}</div></div>' for n, l in role["stats"])
    parts = [f"""<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>{c['name']} - {role['title']} - Resume</title><style>{DES_CSS}</style></head><body>
<header>
  <div><h1>{c['name']}</h1><p class="headline">{role['headline']}</p></div>
  <p class="contact">{contact}</p>
</header>
<p class="summary">{role['summary']}</p>
<div class="stats">{stats}</div>
<main>
<h2>Experience</h2>"""]
    for company, where, dates, roles in experience_for(role):
        parts.append('<div class="job">')
        if len(roles) == 1:
            title, d, bullets = roles[0]
            parts.append(f'<div class="job-head"><p class="company">{company}</p><p class="meta">{where} · {d}</p></div>'
                         f'<p class="title">{title}</p><ul>')
            parts += [f"<li><b>{label}.</b> {text}</li>" for label, text in bullets]
            parts.append("</ul>")
        else:
            parts.append(f'<div class="job-head"><p class="company">{company}</p><p class="meta">{where} · {dates}</p></div>')
            for title, d, bullets in roles:
                parts.append(f'<div class="sub"><p class="title">{title}</p><p class="meta">{d}</p></div><ul>')
                parts += [f"<li><b>{label}.</b> {text}</li>" for label, text in bullets]
                parts.append("</ul>")
        parts.append("</div>")
    parts.append('<h2>Selected Projects</h2><div class="projects">')
    for key in role["projects"]:
        name, path, stack, text = C.PROJECTS[key]
        nm = C.link(name, path) if path else name
        parts.append(f'<div class="proj"><p class="name">{nm}</p><p class="stack">{stack}</p><p>{text}</p></div>')
    parts.append("</div>")
    skills = "".join(f'<p class="skill"><b>{C.SK[k][0]}</b>{C.SK[k][1]}</p>' for k in role["skills"])
    deg, school, gpa, year = C.EDUCATION
    ach = "".join(f"<li>{a}</li>" for a in C.ACHIEVEMENTS)
    parts.append(f"""<div class="foot">
  <div><h2>Skills</h2>{skills}</div>
  <div><h2>Education</h2><p class="edu"><b>{deg}</b><br>{school} · {gpa} · {year}</p>
       <h2>Achievements and Community</h2><ul>{ach}</ul></div>
</div>
</main></body></html>""")
    return "\n".join(parts)


if __name__ == "__main__":
    for slug, role in C.ROLES.items():
        stem = f"{FILE_STEM}_{slug}"
        (OUT / f"{stem}_ATS.html").write_text(ats_html(role), encoding="utf-8")
        (OUT / f"{stem}_Designed.html").write_text(designed_html(role), encoding="utf-8")
        ats_docx(role, OUT / f"{stem}_ATS.docx")
        print("built", stem)
