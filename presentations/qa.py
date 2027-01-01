"""QA the deck: reopen with python-pptx, flag out-of-bounds shapes and
rough text overflow, then render to PNG via LibreOffice + pypdfium2."""
import subprocess, sys, glob, os
from pptx import Presentation
from pptx.util import Emu

PPTX = sys.argv[1] if len(sys.argv) > 1 else "/home/aayrapetyan/data4ai/presentations/lecture-1-frontier-language-model-lifecycle.pptx"
OUT = sys.argv[2] if len(sys.argv) > 2 else "/home/aayrapetyan/data4ai/presentations/render"
os.makedirs(OUT, exist_ok=True)

EMU_IN = 914400
prs = Presentation(PPTX)
W, H = prs.slide_width / EMU_IN, prs.slide_height / EMU_IN
print(f"slide size: {W:.2f} x {H:.2f} in, {len(prs.slides)} slides")

def walk(shapes):
    for sh in shapes:
        if sh.shape_type == 6:
            yield from walk(sh.shapes)
        else:
            yield sh

issues = 0
for i, slide in enumerate(prs.slides, 1):
    for sh in walk(slide.shapes):
        try:
            x, y = sh.left / EMU_IN, sh.top / EMU_IN
            w, h = sh.width / EMU_IN, sh.height / EMU_IN
        except TypeError:
            continue
        if x < -0.02 or y < -0.02 or x + w > W + 0.02 or y + h > H + 0.02:
            print(f"  S{i:02d} OUT-OF-BOUNDS {sh.shape_type} at ({x:.2f},{y:.2f}) {w:.2f}x{h:.2f}")
            issues += 1
        if sh.has_text_frame:
            t = sh.text_frame.text
            if not t.strip():
                continue
            # crude width check for single-line labels: chars * pt * 0.0075 in/pt-char
            for para in sh.text_frame.paragraphs:
                text = para.text
                if not text:
                    continue
                pt = max((r.font.size.pt if r.font.size else 14) for r in para.runs) if para.runs else 14
                est_w = len(text) * pt * 0.0079
                if est_w > w * 1.12 and "\n" not in text and w > 0.3 and h < 0.45:
                    print(f"  S{i:02d} TIGHT-LINE est {est_w:.2f}in > box {w:.2f}in @{pt:.0f}pt: {text[:60]!r}")
                    issues += 1
print(f"qa issues: {issues}")

env = dict(os.environ, HOME="/home/aayrapetyan/data4ai/presentations/.tools/lohome")
os.makedirs(env["HOME"], exist_ok=True)
pdf = os.path.join(OUT, os.path.splitext(os.path.basename(PPTX))[0] + ".pdf")
r = subprocess.run(["/home/aayrapetyan/data4ai/presentations/.tools/lo/opt/libreoffice25.8/program/soffice",
                    "--headless", "--convert-to", "pdf", "--outdir", OUT, PPTX],
                   env=env, capture_output=True, text=True, timeout=300)
print(r.stdout.strip() or r.stderr.strip())
import pypdfium2 as pdfium
doc = pdfium.PdfDocument(pdf)
for p in range(len(doc)):
    doc[p].render(scale=2.0).to_pil().save(os.path.join(OUT, f"s{p+1:02d}.png"))
print(f"rendered {len(doc)} pages -> {OUT}")
