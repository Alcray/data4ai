"""Chat-template excerpts and response-only tool masking for display Lecture 9."""
from html import escape
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
INK, ACCENT, TINT, HAIR = '#111827', '#7253ED', '#F2EFFE', '#D7DCE5'
def text(x,y,s,size=28,color=INK,bold=False,mono=False):
    return f'<text x="{x}" y="{y}" font-family="{ "monospace" if mono else "Arial,sans-serif"}" font-size="{size}" fill="{color}" font-weight="{700 if bold else 400}">{escape(s)}</text>'
def rect(x,y,w,h,fill='white'):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="{fill}" stroke="{HAIR}" stroke-width="2"/>'
def save(name,title,desc,body):
    (ROOT/'public/lecture-10'/f'{name}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 560" width="1400" height="560" role="img" aria-labelledby="title desc"><title id="title">{escape(title)}</title><desc id="desc">{escape(desc)}</desc>{body}</svg>\n')

b=''
rows=[('Llama 3.1 Instruct', '<|start_header_id|>assistant<|end_header_id|>', 'Hello.<|eot_id|>'),('Qwen2.5 Instruct', '<|im_start|>assistant', 'Hello.<|im_end|>'),('Gemma 2 IT', '<start_of_turn>model', 'Hello.<end_of_turn>')]
for n,(name,header,reply) in enumerate(rows):
    y=25+n*150
    b+=text(25,y+65,name,28,bold=True)+rect(365,y,1005,130)
    b+=text(390,y+37,header,27,ACCENT,mono=True)
    b+=text(390,y+(105 if n==0 else 80),reply,27,mono=True)
b+=text(25,515,'Same assistant turn; conversation prefixes omitted.',28)
save('chat-template-examples','Chat templates use different control tokens','Assistant-turn excerpts with the same Hello reply: Llama 3.1 uses header markers and eot_id, Qwen2.5 uses im_start and im_end, Gemma 2 uses start_of_turn with model role and end_of_turn. Llama has two newlines after the header; the others have one. Full conversation prefixes are omitted.',b)

b=text(30,40,'Turn',28,bold=True)+text(345,40,'Serialized content',28,bold=True)+text(1090,40,'Loss mask',28,bold=True)
rows=[('User','5 total attempts. How many retries?',False),('Assistant call','calculator({"expression":"5 - 1"})',True),('Tool result','{"result":4}',False),('Assistant answer','Four retries.',True)]
for n,(role,body,scored) in enumerate(rows):
    y=65+n*95
    b+=rect(25,y,1350,80,TINT if scored else 'white')+text(45,y+50,role,29,bold=True)
    b+=text(345,y+50,body,25,mono=True)
    b+=text(1090,y+50,'1 · scored' if scored else '0 · masked',28,ACCENT if scored else INK,True)
b+=text(30,510,'Masked tool results stay in the context for the assistant’s next answer.',29,bold=True)
save('tool-result-mask','Tool results are masked from the loss','Four chronological turns: user prompt masked, assistant calculator call scored, tool result masked, assistant final answer scored. Zero mask removes prediction loss on a target, not the target from subsequent attention context.',b)
