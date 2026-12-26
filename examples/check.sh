#!/bin/sh
# Checks every example widget in this folder. Starts no desktop, installs nothing, touches nothing outside a
# temporary directory (HOME and every XDG/PULSAR_WIDGETS_* location are redirected there).
#
#   examples/check.sh            validate + pack/verify + logic tests (gjs) + glossary and docs checks
#
# Needs python3. The logic tests need gjs; without it they are skipped and the script says so.
# If the Pulsar-Liquid-Glass sources sit next to this repository (or PULSAR_LIQUID_GLASS points to them), the
# examples are also run through the real host code.
set -eu
here=$(cd "$(dirname "$0")" && pwd)
repo=$(cd "$here/.." && pwd)
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT INT TERM
status=0

export HOME="$tmp/home"
export XDG_DATA_HOME="$tmp/data" XDG_CONFIG_HOME="$tmp/config" XDG_STATE_HOME="$tmp/state" XDG_CACHE_HOME="$tmp/cache"
export PULSAR_WIDGETS_DIR="$tmp/data/pulsar-widgets" PULSAR_WIDGETS_SYSTEM_DIR="$tmp/system" PULSAR_WIDGETS_CONFIG="$tmp/config/pulsar-widgets"
export PULSAR_WIDGETS_STATE="$tmp/state/pulsar-widgets" PULSAR_WIDGETS_CACHE="$tmp/cache/pulsar-widgets"
mkdir -p "$HOME" "$XDG_DATA_HOME" "$XDG_CONFIG_HOME" "$XDG_STATE_HOME" "$XDG_CACHE_HOME"
cli="$repo/usr/bin/pulsar-widget"

echo "== validate (warnings count as errors) =="
for d in "$here"/org.example.*; do
    id=$(basename "$d")
    if [ "$id" = org.example.battery ]; then
        # The only warning allowed anywhere: asking to run a program is high risk, and that is exactly what it does.
        python3 - "$cli" "$d" <<'PY' || status=1
import json, subprocess, sys
r = subprocess.run([sys.executable, sys.argv[1], "validate", "--json", sys.argv[2]], capture_output=True, text=True)
j = json.loads(r.stdout)
expected = ["declares high-risk permissions (exec:upower): users will be asked to confirm them"]
ok = j["ok"] and j["errors"] == [] and j["warnings"] == expected
print(("OK   " if ok else "FAIL ") + sys.argv[2].rsplit("/", 1)[1] + ("  (exactly the one expected warning: exec is high risk)" if ok else f"  {j}"))
sys.exit(0 if ok else 1)
PY
    elif "$cli" validate -W "$d" >"$tmp/out" 2>&1; then
        echo "OK   $id"
    else
        echo "FAIL $id"; cat "$tmp/out"; status=1
    fi
done

echo "== pack, verify and install into a temporary HOME =="
for d in "$here"/org.example.*; do
    id=$(basename "$d")
    if "$cli" pack "$d" -o "$tmp/pack" >"$tmp/out" 2>&1 && "$cli" verify "$tmp/pack/$id-1.0.0.pulsarwidget" >>"$tmp/out" 2>&1 \
        && "$cli" install -y "$tmp/pack/$id-1.0.0.pulsarwidget" >>"$tmp/out" 2>&1; then
        echo "OK   $id"
    else
        echo "FAIL $id"; cat "$tmp/out"; status=1
    fi
done

echo "== logic and widget tests (gjs) =="
if command -v gjs >/dev/null 2>&1; then
    # clean directories (the install step above recorded consent), and English texts whatever the machine's language
    rm -rf "$XDG_DATA_HOME/pulsar-widgets" "$XDG_CONFIG_HOME/pulsar-widgets" "$XDG_STATE_HOME/pulsar-widgets"
    export LC_ALL=C LANGUAGE=en
    gjs -m "$here/test/examples.test.js" || status=1
else
    echo "gjs not found: skipped (install gjs to run them)"
fi

echo "== glossary and documentation links =="
python3 "$repo/tools/docs_glossary.py" check --glossary "$repo/docs/glossary/terms.json" --docs-dir "$repo/docs" || status=1
python3 "$repo/tools/docs_check.py" "$repo" || status=1

[ "$status" -eq 0 ] && echo "ALL GOOD" || echo "SOMETHING FAILED"
exit "$status"
