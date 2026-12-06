#!/usr/bin/env python3
"""Usage: python3 build_script.py <episode folder>. Reads script.src.txt, writes script.md, coverage.md, voice/narration.json.
Source format: '# Title' first, '!ranges 1:100 2:43' (sarga:last verse), '## section', '> picture note',
'@ sarga | verses | event | told/compressed/shown' ('-' sarga = narrator link), '~~ ' note for coverage.md,
any other line = one narration line; end it with ' ~1.4' to set the pause after it."""
import json, re, sys, pathlib
root = pathlib.Path(sys.argv[1]).resolve(); eid = root.name.split("-")[0]
src = (root / "script.src.txt").read_text().strip().splitlines()
title = src[0].lstrip("# ").strip()
lines, rows, notes, body, ranges, block = [], [], [], [], {}, None
for raw in src[1:]:
    s = raw.strip()
    if not s: continue
    if s.startswith("!ranges"): ranges = dict(x.split(":") for x in s.split()[1:])
    elif s.startswith("~~ "): notes.append("- " + s[3:])
    elif s.startswith("## "): body += ["", s, ""]
    elif s.startswith("> "): body += [f"*चित्र: {s[2:]}*", ""]
    elif s.startswith("@ "):
        sg, v, ev, how = [x.strip() for x in s[2:].split("|")]
        block = {"sg": sg, "v": v, "ev": ev, "how": how, "ids": []}; rows.append(block)
    else:
        pause = 0.7
        m = re.search(r"\s*~([\d.]+)\s*$", s)
        if m: pause, s = float(m[1]), s[:m.start()]
        i = f"{eid}-{len(lines)+1:03d}"
        lines.append({"id": i, "text": s, "pause": pause}); block["ids"].append(i)
        body.append(f"- `{i.split('-')[1]}` {s}")
empty = [r["ev"] for r in rows if not r["ids"]]
assert not empty, f"events with no line: {empty}"
def span(v):
    a, _, b = v.partition("-"); return range(int(a), int(b or a) + 1)
gaps = [f"{sg}:{n}" for sg, last in ranges.items() for n in range(1, int(last) + 1)
        if not any(r["sg"] == sg and n in span(r["v"]) for r in rows)]
n = lambda i: i.split("-")[1]
(root / "script.md").write_text("\n".join([f"# {eid} · {title}", "",
    "Source: Valmiki Ramayana (Gita Press), see coverage.md. Narrator: Shardul. Not voiced yet.",
    f"Edit `script.src.txt`, then run `python3 ../build_script.py .`", ""] + body) + "\n")
(root / "voice").mkdir(exist_ok=True)
(root / "voice" / "narration.json").write_text(json.dumps(lines, ensure_ascii=False, indent=1))
cov = [f"# {eid} coverage sheet", "", "told = spoken; compressed = spoken in shorter form.",
    f"Verse numbers with no row: {', '.join(gaps) or 'none'}. (Mapping is by reading; verse limits are approximate where the book merges verses.)",
    "", "| Sarga | Verses | Event | Lines | How |", "|---|---|---|---|---|"]
for r in sorted((r for r in rows if r["sg"] != "-"), key=lambda r: (int(r["sg"]), span(r["v"]).start)):
    cov.append(f"| {r['sg']} | {r['v']} | {r['ev']} | {n(r['ids'][0])}-{n(r['ids'][-1])} | {r['how']} |")
(root / "coverage.md").write_text("\n".join(cov + ["", "## Notes"] + (notes or ["- none"])) + "\n")
chars = sum(len(l["text"]) for l in lines)
words = sum(len(re.sub(r"\[[^\]]*\]", "", l["text"]).split()) for l in lines)
pauses = sum(l["pause"] for l in lines)
print(eid, "lines", len(lines), "chars", chars, "words", words, "est_minutes", round((words / 2.5 + pauses) / 60, 1), "gaps", gaps)
