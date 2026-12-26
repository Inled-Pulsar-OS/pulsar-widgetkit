#!/bin/bash
# Run by the Debian builder on the staging copy (and deleted afterwards): ship only the installed system.
# The source tree also holds tests, translation sources, the specification, the master copies of the schemas and
# template, the shared fixtures and maintenance scripts, none of which may land in "/".
set -e
stage="${1:?staging directory}"
# the licence travels as the Debian copyright file
if [ -f "$stage/LICENSE" ]; then
    install -Dm644 "$stage/LICENSE" "$stage/usr/share/doc/pulsar-widgetkit/copyright"
fi
rm -rf "$stage/tests" "$stage/po" "$stage/scripts" "$stage/docs" "$stage/schema" "$stage/templates" "$stage/conformance" \
       "$stage/README.md" "$stage/NOTICE" "$stage/CONTRIBUTORS.md" "$stage/LICENSE" "$stage/.gitignore"
find "$stage" -name __pycache__ -type d -prune -exec rm -rf {} +
find "$stage/usr" -type d -exec chmod 755 {} +
find "$stage/usr" -type f ! -path '*/usr/bin/*' -exec chmod 644 {} +
chmod 755 "$stage/usr/bin/pulsar-widget"
