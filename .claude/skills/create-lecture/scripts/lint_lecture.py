#!/usr/bin/env python3
"""Flag wording and structure the author removes from lectures.

Usage (from the repository root):
    python3 .claude/skills/create-lecture/scripts/lint_lecture.py content/lectures/lecture-10.qmd
    python3 .claude/skills/create-lecture/scripts/lint_lecture.py --summary content/lectures/*.qmd

The checks are heuristics. A hit is a place to look, not proof of a problem: Lectures 1 and 2
keep contrasts that are themselves the lesson ("Preference is not truth"). Read the negation
list line by line; aim for zero in the structural checks (draft-block, checkpoint, maxim-quote,
disclaimer, meta, cross-lecture, formula-terms).
"""
import re
import sys

PROSE_CHECKS = [
    (
        "negation",
        "contrast or negation: keep it only if the contrast is the lesson; drop hedges and defensive tails",
        re.compile(
            r", not |—not | rather than |\bdoes not (?:imply|establish|prove|mean|guarantee|by itself)|"
            r"\bis not (?:a|an|the) |\bare not (?:a|an|the)? ?"
        ),
    ),
    (
        "disclaimer",
        "comments on the example instead of teaching; delete or reduce to an asterisk note",
        re.compile(
            r"\billustrative\b|\bconstructed (?:example|output|outputs|for teaching|numbers)|\btoy (?:example|corpus|case)|"
            r"not a production|not results from|not (?:a )?(?:universal|recommended|proposed)|for teaching\b",
            re.I,
        ),
    ),
    (
        "meta",
        "talks about the lecture, the reader's question, or a running fictional project",
        re.compile(
            r"\bThe (?:useful|central|key|real|right|important) question\b|\bfirst cut\b|\bOur (?:continuing|running|multilingual)|"
            r"\bour (?:multilingual )?technical assistant\b|\bIn this (?:section|lecture),? we\b|\bThis (?:section|lecture) (?:follows|will)|"
            r"\bwe will\b|\bWe will\b|\bRecall that\b|\bAs (?:we saw|discussed)\b|more precise than saying",
        ),
    ),
    (
        "cross-lecture",
        "points to another lecture; a lecture stands alone",
        re.compile(r"\bLectures? \d+(?:\.\d+)?(?:[–-]\d+)?\b"),
    ),
    (
        "trailing-and",
        "list item ends with 'and'; the author removes it",
        re.compile(r"^\s*(?:[-*]|\d+\.)\s.*[;,] and\s*$"),
    ),
]

STRUCTURE_CHECKS = [
    (
        "draft-block",
        "replace with one '## Learning objectives' numbered list",
        re.compile(r"^\*\*(?:Objective|Prerequisites|Learning outcomes|A \d+-minute route)\.?\*\*"),
    ),
    (
        "checkpoint",
        "labs, studios, checkpoints and quizzes are left out unless requested",
        re.compile(
            r"<details|^#+ .*\b(?:Laboratory|Lab|Studio|Checkpoint|Check your understanding|Practical checkpoint|Exercise)\b",
        ),
    ),
    (
        "slogan-heading",
        "heading is a maxim; name the topic plainly",
        re.compile(r"^#+ .*(?:, not |—not |[a-z]\.\s*(?:\{#[^}]*\})?\s*$)"),
    ),
    (
        "maxim-quote",
        "bold block-quoted maxim; state it as an ordinary sentence or delete",
        re.compile(r"^>\s*\*\*"),
    ),
]

CITATION = re.compile(r"\[@[^\]]+\]")
EXPLAINS = re.compile(r"\b(?:Here|here|where|Where|denotes|is the|are the|means|stands for)\b")


def strip_blocks(lines):
    """Yield (line_number, line, in_code, in_math) so checks can skip code and raw HTML."""
    in_code = False
    in_math = False
    for number, line in enumerate(lines, 1):
        stripped = line.strip()
        if stripped.startswith("```"):
            in_code = not in_code
            yield number, line, True, in_math
            continue
        if stripped == "$$":
            in_math = not in_math
            yield number, line, in_code, True
            continue
        yield number, line, in_code, in_math


def lint(path):
    text = open(path, encoding="utf-8").read()
    lines = text.split("\n")
    body_start = 0
    if lines and lines[0].strip() == "---":
        for index in range(1, len(lines)):
            if lines[index].strip() == "---":
                body_start = index + 1
                break
    findings = []
    words = 0
    math_blocks = []
    math_open = None
    for number, line, in_code, in_math in strip_blocks(lines):
        if number <= body_start:
            continue
        if line.strip() == "$$":
            if math_open is None:
                math_open = number
            else:
                math_blocks.append((math_open, number))
                math_open = None
        if in_code or in_math:
            continue
        is_html = line.lstrip().startswith("<") or line.lstrip().startswith(":::")
        if not is_html:
            words += len(line.split())
        for name, advice, pattern in STRUCTURE_CHECKS:
            if pattern.search(line):
                findings.append((name, number, advice, line.strip()))
        if is_html or line.startswith("#"):
            continue
        for name, advice, pattern in PROSE_CHECKS:
            if pattern.search(line):
                findings.append((name, number, advice, line.strip()))
        for match in CITATION.finditer(line):
            before = line[: match.start()].rstrip()
            if not before.endswith(")") and not before.endswith("]"):
                findings.append(
                    ("citation-placement", number, "put the citation directly after the linked name", line.strip())
                )

    for start, end in math_blocks:
        following = ""
        for index in range(end, min(end + 6, len(lines))):
            candidate = lines[index].strip()
            if candidate and not candidate.startswith(":::"):
                following = lines[index]
                break
        if not EXPLAINS.search(following[:400]):
            findings.append(
                ("formula-terms", start, "explain every symbol right after the formula", following.strip() or "(nothing follows)")
            )

    headings = [line for line in lines[body_start:] if line.startswith("## ")]
    if not any(re.match(r"## Learning objectives\b", h) for h in headings):
        findings.append(("structure", 0, "missing '## Learning objectives'", ""))
    if not any(re.match(r"## What to remember\b", h) for h in headings):
        findings.append(("structure", 0, "missing '## What to remember'", ""))
    if not any(re.match(r"## References\s*$", h) for h in headings):
        findings.append(("structure", 0, "the last heading should be exactly '## References'", ""))
    topical = [h for h in headings if not re.match(r"## (?:Learning objectives|What to remember|References)", h)]
    if len(topical) > 13 and not any(h.startswith("## Part") for h in topical):
        findings.append(
            ("structure", 0, f"{len(topical)} top-level sections; group them into three to five parts", "")
        )
    if words > 9000:
        findings.append(
            ("length", 0, f"about {words} words of prose (Lectures 1–2: 5,000–6,500); look for recap, checklists and repetition", "")
        )
    figures = len(re.findall(r"!\[|<img|<figure|<video|data-[a-z-]+-(?:lab|chart|moments)\b", text))
    return findings, words, figures


def main(argv):
    summary = "--summary" in argv
    paths = [a for a in argv if not a.startswith("--")]
    if not paths:
        print(__doc__)
        return 2
    order = [name for name, _, _ in STRUCTURE_CHECKS] + [name for name, _, _ in PROSE_CHECKS] + [
        "citation-placement",
        "formula-terms",
        "structure",
        "length",
    ]
    if summary:
        print(f"{'file':<22}{'words':>7}{'figs':>6}  " + "  ".join(f"{name[:12]:>12}" for name in order))
    for path in paths:
        findings, words, figures = lint(path)
        counts = {name: 0 for name in order}
        for name, *_ in findings:
            counts[name] = counts.get(name, 0) + 1
        if summary:
            label = path.split("/")[-1]
            print(f"{label:<22}{words:>7}{figures:>6}  " + "  ".join(f"{counts[name]:>12}" for name in order))
            continue
        print(f"\n{path}: about {words} words of prose, {figures} figures/media")
        for name in order:
            group = [f for f in findings if f[0] == name]
            if not group:
                continue
            print(f"\n[{name}] {len(group)} — {group[0][2]}")
            for _, number, advice, excerpt in group:
                location = f"  line {number}: " if number else "  "
                detail = excerpt[:150] if excerpt else advice
                print(location + detail)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
