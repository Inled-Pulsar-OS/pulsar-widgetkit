#!/bin/sh
# Pulsar-Liquid-Glass (the desktop host) and Pulsar-Notification-Center load widgets at runtime and test themselves
# against this repository's conformance fixtures. They keep VENDORED copies of what they need:
#   schema/*.schema.json, templates/hello-widget/org.example.hello, tests/widgetkit/conformance/manifests.json
# Usage: scripts/export-to-liquid-glass.sh [path/to/Pulsar-Liquid-Glass]   (default: ../Pulsar-Liquid-Glass, which is
# where it sits inside the PKG repository). Then commit in the host repository. `--check` only compares.
set -eu
here=$(cd "$(dirname "$0")/.." && pwd)
check=0
if [ "${1:-}" = "--check" ]; then check=1; shift; fi
lg=${1:-"$here/../Pulsar-Liquid-Glass"}
[ -d "$lg/macos" ] || { echo "not a Pulsar-Liquid-Glass checkout: $lg" >&2; exit 2; }
status=0
copy() { # <source> <destination>
    if [ "$check" = 1 ]; then
        diff -r "$1" "$2" >/dev/null 2>&1 || { echo "differs: $2"; status=1; }
    else
        rm -rf "$2"; mkdir -p "$(dirname "$2")"; cp -r "$1" "$2"
    fi
}
copy "$here/schema" "$lg/schema"
copy "$here/templates/hello-widget/org.example.hello" "$lg/templates/hello-widget/org.example.hello"
copy "$here/conformance" "$lg/tests/widgetkit/conformance"
[ "$check" = 1 ] && { [ "$status" = 0 ] && echo "vendored copies are up to date"; exit "$status"; }
echo "exported to $lg"
