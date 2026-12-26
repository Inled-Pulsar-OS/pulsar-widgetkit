# pulsar-widgetkit

WidgetKit is the widget format of the Pulsar OS desktop and Notification Center. This repository is the **source of truth** for:

| Path | What |
|---|---|
| `docs/` | the **beginner learning path** in Spanish and English (`docs/es/`, `docs/en/`), the glossary (`docs/glossary/terms.json`), and the reference pages and the normative specification (`spec-v2.md`) |
| `examples/` | eight working example widgets (clock, greeting, counter, countdown, temperature, battery, sizes, locale) used by the guide, with `examples/check.sh` |
| `tools/` | `docs_glossary.py`, `docs_autolink.py`, `docs_check.py`: glossary links, and checks that the guide matches the real code and CLI |
| `schema/` | JSON Schemas of `widget.json` and of catalogue `index.json` |
| `templates/hello-widget/` | the widget template `pulsar-widget init` copies |
| `conformance/manifests.json` | the shared fixtures every implementation (JS host, Python CLI) must agree on |
| `usr/bin/pulsar-widget`, `usr/lib/pulsar-widgetkit/` | the `pulsar-widget` CLI (create, check, pack, install, update widgets) |
| `tests/`, `po/` | CLI tests (Python `unittest`), translations (gettext) |
| `DEBIAN/`, `prepare-assets.sh` | Debian packaging (the Arch PKGBUILD lives in the PKG repository) |

The **host** that runs widgets (the JavaScript loader and UI) stays in
[Pulsar-Liquid-Glass](https://github.com/Inled-Pulsar-OS/Pulsar-Liquid-Glass) and
[Pulsar-Notification-Center](https://github.com/Inled-Pulsar-OS/Pulsar-Notification-Center). They keep vendored copies of
`schema/`, the template and `conformance/`: run `scripts/export-to-liquid-glass.sh` after changing them (`--check` only compares).

## Get it

Inside the Pulsar OS monorepo it is a submodule:

```sh
git clone --recurse-submodules git@github.com:Inled-Pulsar-OS/PKG.git      # PKG/pulsar-widgetkit
# or on its own
git clone git@github.com:Inled-Pulsar-OS/pulsar-widgetkit.git
```

## Use and test

No build step: pure Python 3 (>= 3.9), no third-party packages.

```sh
usr/bin/pulsar-widget --help                 # run from the checkout
python3 -m unittest discover -s tests        # CLI, schemas, fixtures and archive hardening
scripts/sync-share.sh                        # after editing schema/ or templates/: refresh usr/share copies
```

Start with [docs/README.md](docs/README.md). New to widgets? Follow the learning path: [English](docs/en/README.md) · [Español](docs/es/README.md).

```sh
examples/check.sh                            # validates, packs, installs (in a temp dir) and tests the 8 examples and the docs
python3 tools/docs_glossary.py check --glossary docs/glossary/terms.json --docs-dir docs
python3 tools/docs_check.py .                # the guide's code, commands and links against the real thing
```

`examples/check.sh` needs `gjs` for the logic tests (it says so when it is missing); nothing starts GNOME Shell or opens a window.

## Layout notes

* `usr/share/pulsar-widgetkit/{schema,templates}` are packaged copies of `schema/` and `templates/`
  (`tests/test_sync.py` fails if they drift). `prepare-assets.sh` removes everything that must not land in `/`.
* Releases are git tags (`v1.0.0`, matching `DEBIAN/control` and the PKGBUILD `pkgver`).

## Licence

[MIT-INLED](https://license.inled.es) (see [LICENSE](LICENSE)). The widget template in `templates/` is CC0 on purpose
(widget authors replace its licence). See [NOTICE](NOTICE) and [CONTRIBUTORS.md](CONTRIBUTORS.md).
