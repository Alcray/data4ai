"""Drop every <a:pPr> after the first one inside each <a:p>.

pptxgenjs emits one <a:pPr> per run when a paragraph mixes run styles; the
schema allows only one, and PowerPoint re-lays-out those paragraphs.
"""
import re, shutil, sys, zipfile

src = sys.argv[1]
tmp = src + ".fixed"

with zipfile.ZipFile(src) as zin:
    names = zin.namelist()
    data = {n: zin.read(n) for n in names}

pat = re.compile(rb"<a:p>(.*?)</a:p>", re.S)
inner = re.compile(rb"<a:pPr(?:[^>]*/>|[^>]*>.*?</a:pPr>)", re.S)

def fix_para(m):
    body = m.group(1)
    first = inner.search(body)
    if not first:
        return m.group(0)
    body = body[: first.end()] + inner.sub(b"", body[first.end():])
    return b"<a:p>" + body + b"</a:p>"

changed = 0
for n in names:
    if n.startswith("ppt/slides/slide") and n.endswith(".xml"):
        new = pat.sub(fix_para, data[n])
        if new != data[n]:
            data[n] = new
            changed += 1

with zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zout:
    zout.writestr("[Content_Types].xml", data["[Content_Types].xml"])
    for n in names:
        if n != "[Content_Types].xml":
            zout.writestr(n, data[n])

shutil.move(tmp, src)
print(f"fixed {changed} slide(s)")
