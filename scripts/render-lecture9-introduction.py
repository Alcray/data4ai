"""Render the opening examples and method map for display Lecture 9."""
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
INK, MUTED, ACCENT, TINT, HAIR = '#111827', '#6B7280', '#7253ED', '#F2EFFE', '#E5E7EB'


def text(x, y, lines, size=28, color=INK, bold=False, mono=False, center=False):
    if isinstance(lines, str):
        lines = [lines]
    family = 'Consolas, monospace' if mono else 'Arial, sans-serif'
    anchor = ' text-anchor="middle"' if center else ''
    return f'<text x="{x}" y="{y}" fill="{color}" font-family="{family}" font-size="{size}" font-weight="{700 if bold else 400}"{anchor}>' + ''.join(
        f'<tspan x="{x}" dy="{0 if i == 0 else size * 1.4}">{escape(line)}</tspan>'
        for i, line in enumerate(lines)
    ) + '</text>'


def box(x, y, w, h, tint=False):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" fill="{TINT if tint else "#fff"}" stroke="{HAIR}" stroke-width="2"/>'


def path(d):
    return f'<path d="{d}" fill="none" stroke="{ACCENT}" stroke-width="2.5" marker-end="url(#arrow)"/>'


def svg(body, title, description):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="560" viewBox="0 0 1400 560" role="img" aria-labelledby="title desc"><title id="title">{escape(title)}</title><desc id="desc">{escape(description)}</desc><defs><marker id="arrow" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0 0L9 5L0 10Z" fill="{ACCENT}"/></marker></defs>{body}</svg>\n'


def build():
    body = text(25, 42, '3 retries after the first attempt. Return total attempts as JSON.', 30, bold=True)
    outputs = [
        ('Wrong answer', ['{"answer": 3,', ' "unit": "attempts"}'], ['Valid JSON', 'Incorrect total']),
        ('Wrong format', ['Four attempts in total.'], ['Correct total', 'Plain text instead of JSON']),
        ('Expected output', ['{"answer": 4,', ' "unit": "attempts"}'], ['Correct total', 'Required JSON format']),
    ]
    for i, (label, response, checks) in enumerate(outputs):
        x = 25 + i * 460
        body += text(x + 18, 178, label, 30, ACCENT, True)
        body += box(x, 205, 430, 180, tint=i == 2)
        body += text(x + 20, 270, response, 27, mono=True)
        body += text(x + 18, 450, checks, 27)
    figures = {
        'assistant-output-examples.svg': svg(body, 'One task with three assistant outputs', 'Three retries after the initial attempt require four total attempts. The first output is valid JSON with the wrong total of three. The second gives four in prose but violates the JSON format. The third gives four attempts in the required JSON format. These are constructed outputs, not measured model responses.')
    }

    # Connectors are drawn first, routed entirely through the gaps between nodes.
    body = path('M700 75V105H345V130') + path('M700 105H1055V130')
    body += path('M345 200V219H218V238') + path('M345 219H548V238')
    body += path('M1055 200V219H890V238') + path('M1055 219H1220V238')
    body += path('M890 385V404H1055V428')
    body += f'<path d="M1220 385V404H1055" fill="none" stroke="{ACCENT}" stroke-width="2.5"/>'
    body += box(390, 5, 620, 70, True)
    body += text(700, 50, 'How to improve a language model', 28, INK, True, center=True)
    body += box(25, 130, 640, 70)
    body += text(345, 174, 'Prompting · fixed weights', 29, INK, True, center=True)
    body += box(735, 130, 640, 70, True)
    body += text(1055, 174, 'Training · parameter updates', 29, ACCENT, True, center=True)

    body += box(25, 238, 385, 292)
    body += text(45, 278, 'Prompt design', 28, bold=True)
    body += text(45, 328, ['Zero-shot instructions', 'Few-shot examples', 'Chain-of-thought prompts', 'Self-checking prompts'], 26)
    body += box(435, 238, 230, 292)
    body += text(455, 278, 'Retrieval (RAG)', 26, bold=True)
    body += text(455, 335, ['Add retrieved', 'passages to', 'the context'], 26)

    body += box(735, 238, 310, 147, True)
    body += text(755, 278, 'CPT', 29, ACCENT, True)
    body += text(755, 321, ['Next-token prediction', 'on additional text'], 25)
    body += box(1065, 238, 310, 147, True)
    body += text(1085, 278, 'SFT', 29, ACCENT, True)
    body += text(1085, 321, ['Imitate desired', 'responses to inputs'], 25)
    body += box(735, 428, 640, 102)
    body += text(1055, 490, 'Full fine-tuning  or  LoRA', 27, ACCENT, True, center=True)
    figures['adaptation-methods.svg'] = svg(body, 'Prompting, context, and training methods', 'The root branches left to prompting and context, with unchanged model weights, and right to training, the focus of this lecture. The left branch contains zero-shot, few-shot, chain-of-thought and self-checking prompts, plus retrieval of context passages. The right branch contains continued pretraining and supervised fine-tuning as objectives. Either objective can use full fine-tuning or LoRA for parameter updates; LoRA is not a third objective or a required stage after SFT.')
    return figures


if __name__ == '__main__':
    folder = ROOT / 'public/lecture-10'
    folder.mkdir(exist_ok=True)
    for name, content in build().items():
        (folder / name).write_text(content)
