#!/bin/sh
# The JSON Schemas and the hello-widget template are authored at the top of this repository (schema/, templates/).
# The package ships copies under usr/share/pulsar-widgetkit/ so `pulsar-widget` works on its own when installed.
# Run this after changing either, then commit both; tests/test_sync.py fails if they drift apart.
set -eu
here=$(cd "$(dirname "$0")/.." && pwd)
share="$here/usr/share/pulsar-widgetkit"
mkdir -p "$share/schema" "$share/templates"
cp "$here/schema/widget.schema.json" "$here/schema/index.schema.json" "$share/schema/"
rm -rf "$share/templates/hello-widget"
mkdir -p "$share/templates/hello-widget"
cp -r "$here/templates/hello-widget/org.example.hello" "$share/templates/hello-widget/"
echo "synced usr/share/pulsar-widgetkit from $here"
