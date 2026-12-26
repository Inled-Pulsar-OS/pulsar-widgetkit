#!/usr/bin/env python3
"""Checks that the documentation tells the truth about the code (stdlib only). Run: tools/docs_check.py [repo-root]

What it verifies, and fails (exit 1) when it does not hold:

  1. Code shown in the guide IS the code of the example (or of the template). A fenced block right after
         <!-- file: examples/org.example.clock/widget.js -->      must equal that whole file;
         <!-- excerpt: templates/hello-widget/.../widget.js -->    must be lines that appear, in a row, in that file.
  2. Every file of every example (except icon and LICENSE) is shown, in Spanish and in English.
  3. Commands: in sh blocks, each `pulsar-widget <command> [options]` uses a command and options that exist
     (asked to the real CLI with --help), and every PULSAR_* variable named in the docs exists in the source.
  4. `host.<member>` used in the examples and in the guide's js blocks is documented in docs/host-api.md, and (when the
     Pulsar-Liquid-Glass sources are next to this repository, or PULSAR_LIQUID_GLASS points to them) exists in the host.
  5. Hashes and sizes printed in the guide are the real ones (clock example packed twice; `init` + `pack` of the tutorial).
  6. The PKGBUILD and the Debian control file of the guide really install the widget (the PKGBUILD's package() is run
     with a temporary directory; makepkg is never run; dpkg-deb is used if present).
  7. Relative links and #anchors in the Markdown pages resolve.
  8. Spanish and English have the same pages and the same code markers.
"""
import hashlib
import json
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ".").resolve()
DOCS = ROOT / "docs"
CLI = [sys.executable, str(ROOT / "usr" / "bin" / "pulsar-widget")]
LANGS = ("es", "en")
errors = []


def err(msg):
    errors.append(msg)


def rel(p):
    return str(pathlib.Path(p).relative_to(ROOT))


def md_pages():
    return sorted(p for p in DOCS.rglob("*.md"))


def read(p):
    return pathlib.Path(p).read_text(encoding="utf-8")


FENCE = re.compile(r"^(\s*)(`{3,}|~{3,})(\S*)\s*$")


def blocks(text):
    """Yields (marker, info, body, first_line) for every fenced block; marker is the HTML comment right before it."""
    lines = text.split("\n")
    i, marker = 0, None
    while i < len(lines):
        line = lines[i]
        m = re.match(r"^<!--\s*(file|excerpt|pkgbuild|debcontrol):?\s*(.*?)\s*-->\s*$", line)
        if m:
            marker = (m.group(1), m.group(2))
            i += 1
            continue
        f = FENCE.match(line)
        if f:
            fence, info, start = f.group(2), f.group(3), i
            i += 1
            body = []
            while i < len(lines) and not (lines[i].strip().startswith(fence) and lines[i].strip() == fence):
                body.append(lines[i])
                i += 1
            yield marker, info, "\n".join(body), start + 1
            marker = None
        elif line.strip():
            marker = None
        i += 1


# ---------------------------------------------------------------- 1, 2, 8: code in the pages is the real code
def check_blocks():
    shown = {lang: set() for lang in LANGS}
    markers = {}
    for p in md_pages():
        r = p.relative_to(DOCS)
        lang = r.parts[0] if r.parts[0] in LANGS else None
        seq = []
        for marker, info, body, line in blocks(read(p)):
            if not marker:
                continue
            kind, arg = marker
            seq.append((kind, arg))
            if kind in ("file", "excerpt"):
                src = ROOT / arg
                if not src.is_file():
                    err(f"{rel(p)}:{line}: <!-- {kind}: {arg} --> but there is no such file")
                    continue
                real = read(src)
                if kind == "file":
                    if body.rstrip("\n") != real.rstrip("\n"):
                        err(f"{rel(p)}:{line}: the block is not identical to {arg}")
                else:
                    want, have = body.rstrip("\n").split("\n"), real.rstrip("\n").split("\n")
                    if not any(have[k:k + len(want)] == want for k in range(len(have) - len(want) + 1)):
                        err(f"{rel(p)}:{line}: the lines are not found, in a row, in {arg}")
                if lang:
                    shown[lang].add(arg)
        if lang:
            markers[(lang, str(r.relative_to(r.parts[0])))] = seq
    # every example file is shown in each language
    ex = ROOT / "examples"
    for d in sorted(ex.glob("org.example.*")):
        for f in sorted(d.rglob("*")):
            if not f.is_file() or f.name in ("icon.svg", "LICENSE"):
                continue
            for lang in LANGS:
                if rel(f) not in shown[lang]:
                    err(f"{rel(f)} is not shown (<!-- file: --> block) in any {lang} page")
    # same pages and same markers
    pages = {lang: {k[1] for k in markers if k[0] == lang} for lang in LANGS}
    es_all = {str(p.relative_to(DOCS / "es")) for p in (DOCS / "es").rglob("*.md")}
    en_all = {str(p.relative_to(DOCS / "en")) for p in (DOCS / "en").rglob("*.md")}
    for name in sorted(es_all ^ en_all):
        err(f"docs/{'es' if name in es_all else 'en'}/{name} has no counterpart in the other language")
    for name in sorted(pages["es"] & pages["en"]):
        if markers[("es", name)] != markers[("en", name)]:
            err(f"{name}: the code markers differ between es and en")


# ---------------------------------------------------------------- 3: commands and variables
_help_cache = {}


def cli_help(*args):
    key = args
    if key not in _help_cache:
        env = dict(os.environ, LC_ALL="C")
        r = subprocess.run(CLI + list(args) + ["--help"], capture_output=True, text=True, env=env)
        _help_cache[key] = r.stdout + r.stderr if r.returncode == 0 else None
    return _help_cache[key]


def top_commands():
    out = cli_help() or ""
    names = set()
    for m in re.finditer(r"^    ([a-z]+)(?: \(([a-z, ]+)\))? ", out, re.M):
        names.add(m.group(1))
        for a in (m.group(2) or "").split(","):
            if a.strip():
                names.add(a.strip())
    return names


def check_commands():
    cmds = top_commands()
    if not cmds:
        err("could not read the command list from `pulsar-widget --help`")
        return
    for p in md_pages():
        for marker, info, body, line in blocks(read(p)):
            if info not in ("sh", "bash", "shell", "console"):
                continue
            joined = re.sub(r"\\\n\s*", " ", body)
            for ln in joined.split("\n"):
                s = ln.strip().lstrip("$ ").strip()
                m = re.search(r"(?:^|[;&|] *|=\S+ )pulsar-widget(?: +(.*))?$", s)
                if not m:
                    continue
                rest = re.split(r"\s+#", m.group(1) or "")[0].strip()
                words = rest.split()
                if not words:
                    continue
                sub = words[0]
                if sub.startswith("<"):
                    continue            # a placeholder such as `pulsar-widget <command> --help`
                if sub.startswith("-"):
                    if sub not in ("--help", "--version", "-h"):
                        err(f"{rel(p)}:{line}: `pulsar-widget {sub}` is not an option of the CLI")
                    continue
                if sub not in cmds:
                    err(f"{rel(p)}:{line}: `pulsar-widget {sub}` is not a command of the CLI ({s})")
                    continue
                helptext = cli_help(sub) or ""
                for w in words[1:]:
                    if w.startswith("-") and not w.startswith("---") and re.fullmatch(r"-{1,2}[A-Za-z][\w-]*(=.*)?", w):
                        flag = w.split("=")[0]
                        if not re.search(r"(?<![\w-])" + re.escape(flag) + r"(?![\w-])", helptext):
                            err(f"{rel(p)}:{line}: `pulsar-widget {sub}` has no option {flag}")
    src = "".join(read(f) for f in (ROOT / "usr" / "lib").rglob("*.py"))
    for p in md_pages():
        for var in set(re.findall(r"PULSAR_[A-Z_]+", read(p))):
            if var not in src:
                err(f"{rel(p)}: names {var}, which the CLI does not read")


# ---------------------------------------------------------------- 4: host API members
def host_members(text):
    return set(re.findall(r"\bhost\.([A-Za-z_]\w*)", text))


def check_host_api():
    documented = host_members(read(DOCS / "host-api.md"))
    documented |= {"api", "id", "version"}
    lg = os.environ.get("PULSAR_LIQUID_GLASS") or str(ROOT.parent / "Pulsar-Liquid-Glass")
    host_src = ""
    for name in ("widgetkit.js", "widgetkitApi.js"):
        f = pathlib.Path(lg) / "macos" / "lib" / name
        if f.is_file():
            host_src += read(f)
    used = {}
    for f in sorted((ROOT / "examples").glob("org.example.*/widget.js")) + [ROOT / "templates/hello-widget/org.example.hello/widget.js"]:
        for m in host_members(read(f)):
            used.setdefault(m, set()).add(rel(f))
    for p in md_pages():
        if p.relative_to(DOCS).parts[0] in LANGS:
            for marker, info, body, line in blocks(read(p)):
                if info in ("js", "javascript"):
                    for m in host_members(body):
                        used.setdefault(m, set()).add(f"{rel(p)}:{line}")
    for m, where in sorted(used.items()):
        if m not in documented:
            err(f"host.{m} is used ({', '.join(sorted(where))[:120]}) but docs/host-api.md does not document it")
        elif host_src and not re.search(r"\b" + re.escape(m) + r"\b", host_src):
            err(f"host.{m} is documented but not found in the host sources ({lg})")
    return bool(host_src)


# ---------------------------------------------------------------- 5 and 6: hashes, packaging
def sh(args, **kw):
    return subprocess.run(args, capture_output=True, text=True, **kw)


def sandbox_env(tmp):
    env = dict(os.environ)
    for k, v in {"HOME": "home", "PULSAR_WIDGETS_DIR": "user", "PULSAR_WIDGETS_SYSTEM_DIR": "system", "PULSAR_WIDGETS_CONFIG": "config",
                 "PULSAR_WIDGETS_STATE": "state", "PULSAR_WIDGETS_CACHE": "cache"}.items():
        env[k] = str(tmp / v)
    env["LC_ALL"] = "C"
    return env


def pack_hash(folder, out):
    r = sh(CLI + ["pack", str(folder), "-o", str(out)], env=sandbox_env(out.parent))
    m = re.search(r"sha256 ([0-9a-f]{64})", r.stdout)
    return (m.group(1), next(out.glob("*.pulsarwidget")).stat().st_size) if m else (None, None)


def check_hashes():
    with tempfile.TemporaryDirectory(prefix="docs-check-") as t:
        tmp = pathlib.Path(t)
        clock = ROOT / "examples" / "org.example.clock"
        digest, size = pack_hash(clock, tmp / "o1")
        if not digest:
            err("could not pack the clock example")
            return
        for lang in LANGS:
            for name in ("publish/package.md", "publish/catalogue.md"):
                text = read(DOCS / lang / name)
                if digest not in text:
                    err(f"docs/{lang}/{name}: the sha256 of examples/org.example.clock is {digest}")
                if str(size) not in text:
                    err(f"docs/{lang}/{name}: the size of the packed clock is {size} bytes")
        # the tutorial: `init` then `pack . -o ..`, with the options the page itself shows
        for lang in LANGS:
            text = read(DOCS / lang / "02-first-widget.md")
            m = re.search(r'pulsar-widget init (\S+) --name "([^"]*)" --author "([^"]*)"', text)
            h = re.search(r"\n(?:\.\./)?org\.example\.hello-[\d.]+\.pulsarwidget\nsha256 ([0-9a-f]{64})", text)
            if not (m and h):
                err(f"docs/{lang}/02-first-widget.md: cannot find the init command and the sha256 of its pack")
                continue
            work = tmp / f"tut-{lang}"
            work.mkdir()
            env = sandbox_env(tmp)
            r = sh(CLI + ["init", m.group(1), "--name", m.group(2), "--author", m.group(3)], cwd=work, env=env)
            if r.returncode:
                err(f"docs/{lang}/02-first-widget.md: init failed: {r.stderr.strip()}")
                continue
            got, _ = pack_hash(work / m.group(1), work / "out")
            if got != h.group(1):
                err(f"docs/{lang}/02-first-widget.md: sha256 after init + pack is {got}, the page says {h.group(1)}")


def check_packaging():
    clock = ROOT / "examples" / "org.example.clock"
    for lang in LANGS:
        text = read(DOCS / lang / "publish" / "system-package.md")
        found = {m: b for m, i, b, ln in blocks(text) if m}
        pk, deb = found.get(("pkgbuild", "")), found.get(("debcontrol", ""))
        if pk is None or deb is None:
            err(f"docs/{lang}/publish/system-package.md: missing the <!-- pkgbuild --> or <!-- debcontrol --> block")
            continue
        with tempfile.TemporaryDirectory(prefix="docs-pkg-") as t:
            tmp = pathlib.Path(t)
            (tmp / "PKGBUILD").write_text(pk + "\n")
            if sh(["bash", "-n", str(tmp / "PKGBUILD")]).returncode:
                err(f"docs/{lang}/publish/system-package.md: the PKGBUILD has a bash syntax error")
                continue
            src = tmp / "src" / "pulsar-widget-clock-1.0.0" / "usr" / "share" / "pulsar-widgets"
            src.mkdir(parents=True)
            shutil.copytree(clock, src / "org.example.clock")
            pkgdir = tmp / "pkg"
            script = f'source "{tmp}/PKGBUILD"; srcdir="{tmp}/src"; pkgdir="{pkgdir}"; package'
            r = sh(["bash", "-c", script])
            if r.returncode:
                err(f"docs/{lang}/publish/system-package.md: package() of the PKGBUILD failed: {r.stderr.strip()[:200]}")
                continue
            inst = pkgdir / "usr" / "share" / "pulsar-widgets" / "org.example.clock"
            r = sh(CLI + ["validate", "-W", str(inst)], env=sandbox_env(tmp))
            if r.returncode:
                err(f"docs/{lang}/publish/system-package.md: the widget installed by package() does not validate: {r.stderr.strip()[:200]}")
            if not (pkgdir / "usr" / "share" / "licenses" / "pulsar-widget-clock" / "LICENSE").is_file():
                err(f"docs/{lang}/publish/system-package.md: package() does not install the licence")
            ver = re.search(r"^pkgver=(\S+)", pk, re.M)
            manifest = json.loads(read(clock / "widget.json"))
            if not ver or ver.group(1) != manifest["version"]:
                err(f"docs/{lang}/publish/system-package.md: pkgver must equal the manifest version {manifest['version']}")
            if shutil.which("dpkg-deb"):
                stage = tmp / "staging"
                shutil.copytree(tmp / "src" / "pulsar-widget-clock-1.0.0" / "usr", stage / "usr")
                (stage / "DEBIAN").mkdir()
                (stage / "DEBIAN" / "control").write_text(deb.rstrip("\n") + "\n")
                r = sh(["dpkg-deb", "--root-owner-group", "--build", str(stage), str(tmp / "x.deb")])
                if r.returncode:
                    err(f"docs/{lang}/publish/system-package.md: dpkg-deb cannot build the control file: {r.stderr.strip()[:200]}")
                else:
                    contents = sh(["dpkg-deb", "--contents", str(tmp / "x.deb")]).stdout
                    if "usr/share/pulsar-widgets/org.example.clock/widget.json" not in contents:
                        err(f"docs/{lang}/publish/system-package.md: the .deb does not contain the widget")
                if f"Version: {manifest['version']}" not in deb:
                    err(f"docs/{lang}/publish/system-package.md: Debian Version must equal the manifest version")


# ---------------------------------------------------------------- 7: links
def slug(heading):
    h = re.sub(r"<[^>]+>|`", "", heading).strip().lower()
    h = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", h)
    h = re.sub(r"[^\w\- ]", "", h)
    return h.replace(" ", "-")


def anchors(path):
    text = read(path)
    out = set()
    in_fence = False
    counts = {}
    for line in text.split("\n"):
        if FENCE.match(line):
            in_fence = not in_fence
        if in_fence:
            continue
        m = re.match(r"^#{1,6}\s+(.*?)\s*#*\s*$", line)
        if m:
            s = slug(m.group(1))
            n = counts.get(s, 0)
            counts[s] = n + 1
            out.add(s if n == 0 else f"{s}-{n}")
        for a in re.findall(r'<a id="([^"]+)"', line):
            out.add(a)
    return out


def check_links():
    cache = {}
    for p in md_pages():
        in_fence = False
        for n, line in enumerate(read(p).split("\n"), 1):
            if FENCE.match(line):
                in_fence = not in_fence
            if in_fence:
                continue
            for m in re.finditer(r"(?<!\!)\[[^\]]*\]\(([^)\s]+)(?: \"[^\"]*\")?\)", re.sub(r"`[^`]*`", "", line)):
                target = m.group(1)
                if re.match(r"^(https?:|mailto:)", target):
                    continue
                path, _, frag = target.partition("#")
                dest = p if not path else (p.parent / path).resolve()
                if not dest.exists():
                    err(f"{rel(p)}:{n}: broken link {target}")
                    continue
                if frag and dest.suffix == ".md":
                    if dest not in cache:
                        cache[dest] = anchors(dest)
                    if frag not in cache[dest]:
                        err(f"{rel(p)}:{n}: link {target}: no heading with that anchor in {rel(dest)}")


def main():
    check_blocks()
    check_commands()
    host_checked = check_host_api()
    check_hashes()
    check_packaging()
    check_links()
    for e in sorted(set(errors)):
        print("error:", e, file=sys.stderr)
    if errors:
        print(f"{len(set(errors))} problem(s)", file=sys.stderr)
        return 1
    print("ok: code blocks match the files, commands and options exist, host members documented"
          + (" and present in the host" if host_checked else " (host sources not found: not compared)")
          + ", hashes real, packaging builds, links resolve, es/en in step")
    return 0


if __name__ == "__main__":
    sys.exit(main())
