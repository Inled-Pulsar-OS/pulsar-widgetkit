#!/usr/bin/env python3
"""Suggests (and with --write inserts) glossary marks for terms that a page uses but does not link yet.

Helper for authors, stdlib only. For every page under --docs-dir it finds, for each glossary term that the page does
not mark yet, the FIRST place where the term's name or one of its `match` patterns appears in running text, and
turns it into a mark `[[id|text as written]]`. Run `docs_glossary.py all` afterwards to expand the marks.

Never touched: code blocks, `inline code`, headings, existing links and marks, HTML comments, URLs.
The optional `match` field of a term in terms.json has regular expressions per language:

    "match": {"es": ["manifiestos?"], "en": ["manifests?"]}

Review the result (git diff): a pattern is a guess, and a word can mean something else in a sentence (for example
"extension" of a file name). To keep one place plain, write it inside `inline code` or rephrase.

    tools/docs_autolink.py --glossary docs/glossary/terms.json --docs-dir docs            (dry run: lists what it would mark)
    tools/docs_autolink.py --glossary docs/glossary/terms.json --docs-dir docs --write
"""
import argparse
import pathlib
import re
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import docs_glossary as dg  # noqa: E402

PROTECTED = re.compile(r"`[^`\n]*`|\[\[[^\]\n]*\]\]|\[[^\]\n]*\]\([^)\n]*\)|<!--.*?-->|https?://[^\s)]+|<[^>\n]+>")


def collapse(line):
    """Expanded glossary form -> mark form (same logic as docs_glossary.transform)."""
    line = dg.LINK.sub(lambda m: m.group(3), line)
    res, pos = [], 0
    for m in dg.HIDDEN.finditer(line):
        text_ = m.group(3)
        start = m.start()
        if line[:start].endswith(text_) and pos <= start - len(text_):
            res.append(line[pos:start - len(text_)])
            res.append(m.group(1))
            pos = m.end()
    res.append(line[pos:])
    return "".join(res)


def patterns(term, lang):
    pats = list(term.get("match", {}).get(lang, []))
    name = re.sub(r"\s*\(.*\)\s*$", "", term["name"][lang]).strip()
    if name and term.get("nameMatch", True):
        pats.append(re.escape(name))
    return sorted(set(pats), key=len, reverse=True)


def process(text, gl, lang):
    in_fence, lines = None, text.split("\n")
    for i, line in enumerate(lines):
        f = dg.FENCE.match(line)
        if in_fence:
            if f and f.group(1)[0] == in_fence[0] and len(f.group(1)) >= len(in_fence):
                in_fence = None
            continue
        if f:
            in_fence = f.group(1)
            continue
        lines[i] = collapse(line)
    used = {m.group(1) for m in dg.MARK.finditer("\n".join(lines))}
    order = sorted(gl.terms.values(), key=lambda t: -max(len(p) for p in patterns(t, lang) or [""]))
    added = []
    for term in order:
        if term["id"] in used:
            continue
        rx = re.compile(r"(?<![\w-])(?:%s)(?![\w-])" % "|".join(patterns(term, lang)), re.I)
        done = False
        in_fence = None
        for i, line in enumerate(lines):
            f = dg.FENCE.match(line)
            if in_fence:
                if f and f.group(1)[0] == in_fence[0] and len(f.group(1)) >= len(in_fence):
                    in_fence = None
                continue
            if f:
                in_fence = f.group(1)
                continue
            if line.lstrip().startswith(("#", "<!--", "|---", "|:")):
                continue
            pos = 0
            out = []
            for m in PROTECTED.finditer(line):
                out.append((line[pos:m.start()], True))
                out.append((m.group(0), False))
                pos = m.end()
            out.append((line[pos:], True))
            new = []
            for seg, open_ in out:
                if open_ and not done:
                    mm = rx.search(seg)
                    if mm:
                        seg = seg[:mm.start()] + f"[[{term['id']}|{mm.group(0)}]]" + seg[mm.end():]
                        done = True
                        added.append((i + 1, term["id"], mm.group(0)))
                new.append(seg)
            lines[i] = "".join(new)
            if done:
                break
        if done:
            used.add(term["id"])
    return "\n".join(lines), added


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--glossary", required=True)
    ap.add_argument("--docs-dir", required=True)
    ap.add_argument("--write", action="store_true", help="modify the pages (default: only list)")
    ap.add_argument("--skip", action="append", default=[], help="page (relative to --docs-dir) to leave alone; repeatable")
    a = ap.parse_args(argv)
    gl = dg.Glossary(a.glossary)
    for tid, t in gl.terms.items():
        t.setdefault("match", {})
    docs = pathlib.Path(a.docs_dir)
    # the raw JSON has the optional `match` field that the Glossary class ignores: reload it
    import json
    raw = json.loads(pathlib.Path(a.glossary).read_text(encoding="utf-8"))
    for t in raw["terms"]:
        gl.terms[t["id"]]["match"] = t.get("match", {})
        gl.terms[t["id"]]["nameMatch"] = t.get("nameMatch", True)
    total = 0
    for p, rel, lang in dg.pages(docs, gl):
        if str(rel) in a.skip:
            continue
        text = p.read_text(encoding="utf-8")
        new, added = process(text, gl, lang)
        for line, tid, shown in added:
            print(f"{rel}:{line}: [[{tid}|{shown}]]")
        total += len(added)
        if a.write and added:
            p.write_text(new, encoding="utf-8")
    print(f"{total} mark(s) {'inserted' if a.write else 'suggested'}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
