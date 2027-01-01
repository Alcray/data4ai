"""Render concrete evaluation examples for Lecture 8."""
from pathlib import Path
from html import escape
from hashlib import sha256
import math
import re

ROOT = Path(__file__).resolve().parents[1]
INK, MUTED, ACCENT, TINT, BORDER = '#111827', '#6B7280', '#7253ED', '#F2EFFE', '#E5E7EB'


def text(x, y, lines, size=26, color=INK, bold=False):
    if isinstance(lines, str): lines = [lines]
    return f'<text x="{x}" y="{y}" fill="{color}" font-family="Arial, sans-serif" font-size="{size}" font-weight="{700 if bold else 400}">' + ''.join(f'<tspan x="{x}" dy="{0 if i == 0 else size*1.35}">{escape(line)}</tspan>' for i, line in enumerate(lines)) + '</text>'


def box(x, y, w, h, fill=TINT):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" fill="{fill}" stroke="{BORDER}" stroke-width="2"/>'


def arrow(x1,y1,x2,y2):
    return f'<path d="M{x1} {y1}L{x2} {y2}" fill="none" stroke="{ACCENT}" stroke-width="2" marker-end="url(#arrow)"/>'


def svg(body, title):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="600" viewBox="0 0 1400 600" role="img"><title>{escape(title)}</title><defs><marker id="arrow" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0 0L9 5L0 10Z" fill="{ACCENT}"/></marker></defs>{body}</svg>\n'


def calculation(steps, y, width=400):
    s=''
    for i,(label,value,detail) in enumerate(steps):
        x=35+i*455
        s+=box(x,y,width,150)+text(x+24,y+36,label,25,MUTED)+text(x+24,y+84,value,37,ACCENT,True)+text(x+24,y+123,detail,24)
        if i<2:s+=arrow(x+width,y+75,x+455,y+75)
    return s


def build():
    probabilities=[.5,.25,.5,.25]
    losses=[-math.log(p) for p in probabilities]
    total=sum(losses)
    body=text(30,43,'1. Read one held-out sentence; hide its next token from the model.',28,bold=True)
    body+=box(30,75,860,100,'white')+text(54,108,'Context sent to the model',23,MUTED)+text(54,151,'The cat sat on the',36)
    body+=box(990,75,380,100)+text(1010,108,'Observed next token',23,MUTED)+text(1010,151,'mat',36,ACCENT,True)
    body+=arrow(890,125,990,125)
    body+=text(30,245,'2. Model probabilities',28,bold=True)+text(850,245,'3. Score the observed word',28,bold=True)
    for i,(word,p) in enumerate([('mat (observed)',.5),('floor',.25),('sofa',.25)]):
        y=275+i*75
        body+=box(30,y,710,65,TINT if i==0 else 'white')+text(49,y+42,word,28,ACCENT if i==0 else INK,i==0)
        body+=f'<rect x="330" y="{y+19}" width="{500*p}" height="26" rx="3" fill="{ACCENT if i==0 else BORDER}"/>'
        body+=text(631,y+42,f'{p:.0%}',28)
    body+=box(850,275,520,215)+text(872,321,'Use p(mat) = 0.50',30,ACCENT,True)
    body+=text(872,375,'−ln(0.50) = 0.6931 nats',30)
    body+=text(872,430,['Score the word in the text,','even if another word ranks first.'],23,MUTED)+arrow(740,308,850,308)
    body+=text(30,545,'If p(mat) drops to 0.25, its loss rises to 1.3863 nats.',28,ACCENT,True)
    body+=text(30,587,'Whole-text loss: repeat for every scored next token, then add the losses.',25,MUTED)
    figures={'nll-worked-example.svg':svg(body,'The held-out next token is mat. Its model probability is 50 percent, so its negative log-likelihood is 0.6931 nats. Lower probability gives greater loss.')}
    body=text(30,43,'Same prefix: “I like ___”. Toy vocabulary: each choice is one token.',28,bold=True)
    body+=text(40,111,'Two equally likely choices',30,bold=True)+text(740,111,'Ten equally likely choices',30,bold=True)
    for x,word in [(60,'apple'),(350,'pear')]:
        body+=box(x,158,240,105)+text(x+24,200,word,30,ACCENT,True)+text(x+24,241,'50% probability',24)
    words=['apple','pear','peach','plum','mango','banana','orange','grape','cherry','melon']
    for i,word in enumerate(words):
        x=740+(i%5)*128;y=150+(i//5)*106
        body+=box(x,y,115,90)+text(x+10,y+34,word,22,ACCENT,True)+text(x+28,y+69,'10%',23)
    body+=text(55,385,'Observed token probability: 1/2',27)+text(740,385,'Observed token probability: 1/10',27)
    body+=text(55,440,'exp(−ln(1/2)) = 2',34,ACCENT,True)+text(740,440,'exp(−ln(1/10)) = 10',34,ACCENT,True)
    body+=text(55,493,'Perplexity 2',40,ACCENT,True)+text(740,493,'Perplexity 10',40,ACCENT,True)
    body+=text(30,552,'Equal probabilities make perplexity exactly the number of choices.',27)
    body+=text(30,590,'In general it is an equivalent average uncertainty, not a count of all possible tokens.',25,MUTED)
    figures['perplexity-worked-example.svg']=svg(body,'Two equally likely next tokens give perplexity two; ten equally likely next tokens give perplexity ten. The equality requires uniform probabilities.')
    body=text(30,43,'Byte-counting example: “I go.” contains five UTF-8 bytes.',28,bold=True)
    body+=text(30,130,'4 tokens',27,MUTED,True)+text(30,260,'5 bytes',27,MUTED,True)
    for x,w,label in [(300,140,'I'),(460,140,'space'),(620,300,'go'),(940,140,'.')]:body+=box(x,86,w,68)+text(x+(14 if label=='space' else 30),131,label,28 if label=='space' else 34,ACCENT,True)
    for x,label in zip([300,460,620,780,940],['49','20','67','6F','2E']):body+=box(x,216,140,68,'white')+text(x+35,260,label,30)
    for x in [370,530,1010]:body+=arrow(x,154,x,216)
    body+=f'<path d="M770 154V184H690V206M770 184H850V206" fill="none" stroke="{ACCENT}" stroke-width="2"/>'
    body+=arrow(690,206,690,216)+arrow(850,206,850,216)
    body+=text(1120,246,['Hexadecimal','byte values'],25,MUTED)
    body+=calculation([('1. Total loss',f'{total:.4f} nats','Same scored content'),('2. Convert to bits',f'{total/math.log(2):.0f} bits',f'{total:.4f} ÷ ln(2)'),('3. Bits per byte','1.2 bits/byte','6 bits ÷ 5 bytes')],360)
    body+=text(35,576,'Count the space and punctuation; exclude the unscored [START] context.',25,MUTED)
    figures['bpb-worked-example.svg']=svg(body,'I go. has four toy tokens but five UTF-8 bytes. A loss of 4.1589 nats is six bits, or 1.2 bits per byte.')
    body=text(30,42,'Question: What is the maximum upload size?',28,bold=True)
    body+=text(30,90,'Approved source limits-v1: “Maximum upload size: 20 MB.”',27)
    body+=box(30,122,1340,78,'white')+text(54,171,'Model response: {"answer":20, "unit":"MB", "citation":"limits-v1"}',29)
    steps=[('1. Parse JSON',['Valid JSON','All fields present']),('2. Value and unit',['20 MB matches','the reference']),('3. Evidence',['limits-v1 exists','and states 20 MB']),('4. Outcome',['All three pass','Success: yes'])]
    for i,(label,lines) in enumerate(steps):
        x=30+i*347
        body+=box(x,282,299,205)+text(x+18,325,label,25,ACCENT,True)+text(x+18,389,lines,26)
        if i<3:body+=arrow(x+299,385,x+347,385)
    body+=text(30,553,'A valid JSON answer can still fail on its value, unit, or supporting citation.',26,MUTED)
    figures['task-checks-example.svg']=svg(body,'One upload-limit task is checked for valid JSON, correct value and unit, supporting citation, and final all-checks success.')
    body=text(30,43,'pass@5: Is at least one of the five answers correct?',29,bold=True)
    body+=text(30,91,'majority@5: Is the most frequent answer correct?',29,bold=True)
    body+=text(30,167,'Generate five answers to 8 × 9 − 5. Correct answer: 67.',28,MUTED)
    for i,a in enumerate([65,65,67,65,66]):
        x=115+i*250
        body+=box(x,220,180,85,TINT if a==67 else 'white')+text(x+57,267,str(a),37,ACCENT if a==67 else INK,a==67)
        if a==67:body+=text(x+49,294,'correct',20,ACCENT)
    body+=f'<path d="M115 315V330H1295V315M700 330V365" fill="none" stroke="{ACCENT}" stroke-width="2"/>'
    body+=f'<path d="M700 365H350V400M700 365H1050V400" fill="none" stroke="{ACCENT}" stroke-width="2" marker-end="url(#arrow)"/>'
    body+=arrow(350,390,350,400)
    body+=box(30,400,640,135)+text(54,444,'pass@5: SUCCESS',31,ACCENT,True)+text(54,495,'67 appears among the five answers.',27)
    body+=box(730,400,640,135)+text(754,444,'majority@5: FAILURE',31,ACCENT,True)+text(754,495,'65 gets three votes, but it is wrong.',27)
    body+=text(30,585,'Across tasks, report the fraction of successful outcomes for each rule.',25,MUTED)
    figures['majority-vote-example.svg']=svg(body,'Five answers are 65, 65, 67, 65, 66. Pass at five succeeds because 67 is present. Majority at five fails because the most frequent answer is 65.')
    return figures


if __name__=='__main__':
    folder=ROOT/'public/lecture-9';folder.mkdir(exist_ok=True)
    for name,data in build().items():
        (folder/name).write_text(data)
        target='lecture-9/'+name
        revision=sha256(data.encode()).hexdigest()[:12]
        for rel in ['content/lectures/lecture-9.qmd','app/future-decks/lecture-9.ts']:
            p=ROOT/rel;s=p.read_text();s=re.sub(re.escape(target)+r'(?:\?v=[a-f0-9]+)?',target+'?v='+revision,s);p.write_text(s)
