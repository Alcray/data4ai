"""Render the continuous paired-comparison example for Lecture 8."""
from pathlib import Path
from hashlib import sha256
import re
import runpy

ROOT = Path(__file__).resolve().parents[1]
helpers = runpy.run_path(str(ROOT / 'scripts/render-evaluation-likelihood-examples.py'))
text, box, arrow, svg = [helpers[k] for k in ('text', 'box', 'arrow', 'svg')]
INK, MUTED, ACCENT, TINT, BORDER = [helpers[k] for k in ('INK', 'MUTED', 'ACCENT', 'TINT', 'BORDER')]


def build():
    figures = {}
    body = text(30,43,'Hypothetical MATH-500 results: the same 500 questions for both models.',28,bold=True)
    for x,label in [(45,'Outcome'),(600,'Questions'),(890,'B − A per question')]:
        body += text(x,112,label,26,MUTED,True)
    rows = [('Both correct',380,'0'),('Only A correct',20,'−1'),('Only B correct',30,'+1'),('Both wrong',70,'0')]
    for i,(label,count,diff) in enumerate(rows):
        y=144+i*70
        body += f'<path d="M30 {y+53}H1370" stroke="{BORDER}"/>'
        body += text(45,y+33,label,29)+text(620,y+33,str(count),31,ACCENT,True)+text(990,y+33,diff,31,ACCENT,True)
    body += text(45,464,'A: 380 + 20 = 400 correct → 80%',28)+text(740,464,'B: 380 + 30 = 410 correct → 82%',28)
    body += box(30,490,1340,80)+text(54,541,'30 gains − 20 losses = 10 net gains; 10 ÷ 500 = +2 percentage points',30,ACCENT,True)
    figures['paired-mean-example.svg'] = svg(body,'Hypothetical MATH-500 comparison. Both models answer 380 questions correctly; A alone answers 20, B alone answers 30, and both miss 70. B improves by ten out of 500, or two percentage points.')

    body = text(30,43,'Same 500 questions. Mean paired difference: 0.02.',29,bold=True)
    for x,label in [(45,'Paired differences'),(595,'Distance from mean, squared'),(1150,'Contribution')]:
        body += text(x,116,label,25,MUTED,True)
    for i,(label,calc,value) in enumerate([
        ('450 ties: difference 0','450 × (0 − 0.02)²','0.180'),
        ('20 losses: difference −1','20 × (−1 − 0.02)²','20.808'),
        ('30 gains: difference +1','30 × (1 − 0.02)²','28.812'),
    ]):
        y=168+i*76
        body += text(45,y,label,28)+text(595,y,calc,28)+text(1160,y,value,28,ACCENT,True)
    body += text(45,397,'Sum of squared deviations: 49.8',29,ACCENT,True)
    steps=[('1. Sample variance','0.0998','49.8 ÷ 499'),('2. Standard deviation','0.3159','√0.0998'),('3. Standard error','0.01413','0.3159 ÷ √500')]
    for i,(label,value,detail) in enumerate(steps):
        x=30+i*455
        body += box(x,424,400,124)+text(x+20,455,label,24,MUTED)+text(x+20,494,value,33,ACCENT,True)+text(x+20,529,detail,24)
        if i<2:body += arrow(x+400,486,x+455,486)
    body += text(30,589,'Standard error: 1.41 percentage points, assuming independent task pairs.',26,MUTED)
    figures['paired-se-example.svg'] = svg(body,'Continue the same 500-question example. Squared deviations total 49.8; dividing by 499 gives variance 0.0998. The standard error of the paired mean is 0.01413, or 1.41 percentage points.')

    body = text(30,43,'Same example: a 2-point gain with a 1.41-point standard error.',29,bold=True)
    body += text(50,139,'Approximate 95% interval',28,MUTED)
    body += text(50,198,'2.00 ± 1.96 × 1.413 = [−0.77, +4.77] percentage points',36,ACCENT,True)
    # Axis uses percentage points; the error bar spans the unrounded endpoints.
    axis=lambda v: 160+(v+2)*160
    body += f'<path d="M{axis(-2)} 343H{axis(5)}" stroke="{MUTED}" stroke-width="2"/>'
    for v in range(-2,6):
        x=axis(v)
        body += f'<path d="M{x} 336V351" stroke="{MUTED}" stroke-width="2"/>'
        body += text(x-17,383,f'{v:+d}' if v else '0',25,MUTED)
    x0=axis(0)
    body += f'<path d="M{x0} 234V343" stroke="{MUTED}" stroke-width="2" stroke-dasharray="6 6"/>'
    lo,hi=axis(-.76908),axis(4.76908)
    body += f'<path d="M{lo} 287H{hi}M{lo} 272V302M{hi} 272V302" stroke="{ACCENT}" stroke-width="7"/>'
    body += f'<circle cx="{axis(2)}" cy="287" r="10" fill="{ACCENT}"/>'
    body += text(axis(2)-60,255,'Gain: +2',27,ACCENT,True)
    body += text(50,459,'The interval crosses zero: this sample does not establish a positive population gain.',28)
    body += text(50,516,'The saved benchmark scores are exactly 80% and 82%.',28)
    body += text(50,565,'The interval concerns similar future tasks under the sampling assumptions.',27,MUTED)
    figures['paired-interval-example.svg'] = svg(body,'The approximate 95 percent paired normal interval is minus 0.77 to plus 4.77 percentage points. It crosses zero, so this hypothetical sample does not establish a positive population gain. Fixed benchmark scores themselves are exact.')

    body = text(30,43,'Constructed math benchmark: each family shares one seed or solution template.',28,bold=True)
    families=[
        ('F1 · One-step equation',['Solve x + 3 = 7. → 4','A number plus 3 is 7. → 4','Solve x + 5 = 11. → 6']),
        ('F2 · Rectangle area',['Sides 3 and 4: area? → 12','3-by-4 garden: area? → 12','Sides 5 and 6: area? → 30']),
        ('F3 · Integer remainder',['23 divided by 5: left? → 3','23 beads in groups of 5. → 3','34 divided by 6: left? → 4']),
    ]
    for i,(label,variants) in enumerate(families):
        x=30+i*455
        body += box(x,88,430,226,'white')+text(x+18,129,label,27,ACCENT,True)
        for j,line in enumerate(variants):body += text(x+18,181+j*48,line,23)
    body += text(30,365,'One bootstrap draw of 3 families, with replacement:',29,bold=True)
    for i,label in enumerate(['F2 + all variants','F2 + all variants','F1 + all variants']):
        x=30+i*455
        body += box(x,395,430,75)+text(x+24,443,label,30,ACCENT,True)
    body += text(30,516,'Keep A and B outcomes together for every variant; recompute the gain.',28)
    body += text(30,564,'F2 is repeated; F3 is absent in this draw. Repeat many times for an interval.',27,MUTED)
    figures['benchmark-families-example.svg'] = svg(body,'A constructed math benchmark groups equation, area, and remainder variants into three seed families. A toy bootstrap draw selects family two twice and family one once, carrying every variant and both models’ outcomes together. These are not official MATH-500 family labels.')
    return figures


if __name__ == '__main__':
    folder=ROOT/'public/lecture-9'
    for name,data in build().items():
        (folder/name).write_text(data)
        target='lecture-9/'+name
        revision=sha256(data.encode()).hexdigest()[:12]
        for rel in ['content/lectures/lecture-9.qmd','app/future-decks/lecture-9.ts']:
            p=ROOT/rel;s=p.read_text()
            s=re.sub(re.escape(target)+r'(?:\?v=[a-f0-9]+)?',target+'?v='+revision,s)
            p.write_text(s)
