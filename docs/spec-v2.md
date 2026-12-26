# Pulsar WidgetKit: specification v2 (normative)

The key words MUST, MUST NOT, SHOULD and MAY are used as in RFC 2119. Friendly versions of each part are in the other
pages of this folder; where they disagree, this page wins.

**Status.** API 2.0. Every section ends with its implementation status. "Implemented" means code exists and is covered
by [tests](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20automated%20%28unit%29%20test%20is%20in%20programming%20and%20why%20people%20write%20them.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[unit-test|tests]]--> that run without a [desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]--> (see [testing.md](testing.md)); parts that only a live [GNOME Shell](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20GNOME%20Shell%20is%20on%20Linux%2C%20what%20it%20draws%20and%20what%20it%20means%20that%20a%20widget%20runs%20inside%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[gnome-shell|GNOME Shell]]--> can exercise are
marked *not verified live*.

## 1. Conformance and compatibility

1.1 A [manifest](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20JSON%20manifest%20is%20and%20what%20it%20is%20for%20in%20an%20application%20or%20plugin.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[manifest|manifest]]--> declares its API with `apiVersion` (integer) or, for v1, `spec` equal to `1`. If both are present,
`apiVersion` decides for [hosts](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|hosts]]--> that know it and `spec` for older ones (dual manifest). `spec` other than `1` without
`apiVersion` MUST be rejected.

1.2 A host declares the majors it supports (now `1` and `2`) and its own `major.minor` (now `2.0`). It MUST skip a
package whose `apiVersion` it does not support, or whose `minApi` is greater than its own, and MUST [log](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20log%20is%20in%20programming%20and%20how%20it%20is%20used%20to%20find%20errors.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[log|log]]--> why.

1.3 Within a major, a host MAY add optional manifest fields and `host` members. Removing or changing meaning requires a
new major. A host MUST warn and continue on unknown top-level manifest fields; validators SHOULD report them as [errors](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20error%20or%20exception%20is%20in%20programming%20and%20how%20to%20read%20an%20error%20message%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[error|errors]]-->
(except `$schema` and `x-*`).

*Implemented.* `widgetkitCore.js` (`apiCompatible`, `validateManifest`) and the Python port `core.py` run the same 108
conformance cases (`conformance/manifests.json` here; vendored as `tests/widgetkit/conformance/manifests.json` in Pulsar-Liquid-Glass).

## 2. Package

2.1 Locations: `/usr/share/pulsar-widgets/<id>/` (system) and `~/.local/share/pulsar-widgets/<id>/` (user). A user
package shadows a system package of the same id. Hosts MUST ignore directories whose name starts with `.` and manifests
over 64 KiB.

2.2 The directory name MUST equal `id`. `widget.json` MUST exist and the `entry` file ([default](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20default%20value%20is%20in%20a%20program%27s%20configuration%20and%20why%20choosing%20a%20good%20one%20matters.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[default-value|default]]--> `widget.js`) MUST exist
inside the package.

2.3 `id`: v2 pattern `^[a-z][a-z0-9]*(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$`, at most 100 characters.

2.4 [Archive](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20compressed%20archive%20%28zip%29%20is%20and%20why%20you%20bundle%20several%20files%20into%20one.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[archive|Archive]]--> `.pulsarwidget`: see [distribution.md](distribution.md#install-checks); installers MUST enforce those limits
and MUST NOT write anything outside the destination.

*Implemented* (archive: Python [CLI](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20CLI%20%28command-line%20interface%29%20tool%20is%20and%20how%20it%20differs%20from%20an%20app%20with%20windows.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[cli|CLI]]-->, 27 dedicated tests).

## 3. Manifest

The fields, types and limits are those of [manifest.md](manifest.md) and the [JSON](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20JSON%20format%20is%20and%20how%20it%20is%20written%2C%20for%20someone%20who%20has%20never%20programmed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[json|JSON]]--> [Schema](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20JSON%20Schema%20is%20and%20why%20you%20validate%20a%20JSON%20file%20with%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[schema|Schema]]-->
`schema/widget.schema.json`. Additionally:

3.1 `name` and `version` are REQUIRED in v2; `version` MUST be [semver](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20semantic%20versioning%20%28semver%29%20MAJOR.MINOR.PATCH%20is%20and%20when%20to%20bump%20each%20number.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[semver|semver]]--> 2.0.0.
3.2 `hosts` MUST contain at least one of `desktop`, `nc`. `cc` MUST be accepted and ignored with a warning. Any other
key MUST be an error.
3.3 `desktop.sizes` has at most 6 entries; `size` is the default and SHOULD be one of them.
3.4 `refreshInterval` is an integer 0 to 3600, default 30 in v2 and 5 in v1.
3.5 The schema is deliberately stricter than the loader in two places (unknown fields; `x-` names allowed) and cannot
express cross-field rules (default within a range, `min < max`, name equals folder); the loader enforces those and the
conformance fixtures record which is which.

*Implemented.*

## 4. Hosts and sizes

| Host | Status |
|---|---|
| `desktop` | implemented; size from `size` or the user's pick among `sizes` (`~/.config/pulsar-widgets/<id>/host.json`) |
| `nc` | implemented; `half` 146x146, `full` 301x146, or `[w,h]` |
| `cc` | **not implemented.** Design: a compact tile with an optional detail view, `hosts.cc = {"style": "tile"}`, fed by the same `create(host)`. The Control Centre is a 4800-line [module](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20module%20is%20in%20JavaScript%20%28import%20and%20export%29%2C%20with%20a%20simple%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[module|module]]--> (`pannelli.js`) and a change there was judged too risky without a way to test it live |

*Desktop size switching and the picker: not verified live.*

## 5. Entry module and lifecycle

5.1 The entry exports `default { create(host) }`; `create` MUST return synchronously an [object](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20object%20is%20in%20JavaScript%2C%20with%20a%20form%20or%20index-card%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[object|object]]--> with an `actor` and MAY
include `refresh()` and `destroy()`.
5.2 A host calls `refresh()` no more often than `refreshInterval` seconds (except `host.requestRefresh()`, at most once
per second), calls `destroy()` exactly once, and MUST isolate exceptions: log, count, and after 3 consecutive failures
destroy the instance and show a warning card.
5.3 A host SHOULD log `create()` over 250 ms and [callbacks](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20callback%20is%20in%20JavaScript%2C%20with%20an%20everyday%20analogy%20and%20a%20very%20simple%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[callback|callbacks]]--> over 50 ms.
5.4 [Timers](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20timer%20is%20in%20programming%20and%20the%20difference%20between%20a%20repeating%20one%20and%20a%20one-shot%20one.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[timer|Timers]]-->: at most 8 per instance; repeating at least 1 s; `after` at least 0.1 s; all released on destroy.

*Implemented; [shell](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20shell%20is%20on%20Linux%20%28bash%29%20and%20why%20building%20commands%20by%20joining%20user%20text%20is%20dangerous%20%28command%20injection%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[shell|shell]]--> integration not verified live.*

## 6. Host API

Members, types and limits: [host-api.md](host-api.md). The `host` object MUST be frozen; `kind`, `size`, `theme` and
`a11y` MUST be live. A v1 package MUST receive only the v1 members and `settings === null`.

## 7. Settings

Types `bool`, `int`, `number`, `choice`, `text`, `color`; at most 32 per [widget](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widget]]-->, 32 options per choice, 4096
characters per text. Values are stored as overrides in `~/.config/pulsar-widgets/<id>/settings.json`. `get` MUST return a
valid value for every key (the default if the stored one is invalid). External edits of the file MUST reach
`onChange`. Details: [settings.md](settings.md).

*Implemented and tested (store, defaults, [validation](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20it%20means%20to%20validate%20a%20configuration%20file%20and%20why%20it%20is%20useful%20before%20running%20a%20program.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[validate|validation]]-->, external edit). Editor UI: tested only with [mocks](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20mock%20%28test%20double%29%20is%20in%20programming%2C%20with%20a%20practice-dummy%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[mock|mocks]]-->; not verified live.*

## 8. Permissions

8.1 Grammar and risk levels: [permissions.md](permissions.md). Unknown or malformed [permissions](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20permission%20is%20in%20an%20app%20or%20plugin%20and%20what%20declaring%20permissions%20and%20asking%20for%20consent%20means.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[permission|permissions]]--> make the manifest
invalid.
8.2 Mediated members (`http`, `exec`, `readFile`, `notify`, `openUrl`, `launchApp`) MUST exist only when the
permission is declared and granted, and MUST enforce the declared scope and the limits of [host-api.md](host-api.md).
8.3 A grant exists when the package is a system package, or `consent.json` lists the exact permission [string](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20string%20%28piece%20of%20text%29%20is%20in%20programming%20and%20how%20you%20write%20one%20in%20JavaScript.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[string|string]]--> for the
id. Installing from a [package manager](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20package%20manager%20on%20Linux%20%28pacman%2C%20apt%29%20is%20and%20why%20it%20beats%20downloading%20loose%20installers.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[package-manager|package manager]]--> is [consent](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20user%27s%20consent%20is%20when%20installing%20software%20that%20asks%20for%20permissions.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[consent|consent]]-->.
8.4 `dbus`, `gsettings` and `filesystem-write` are declarations only. Hosts and documentation MUST NOT claim they are
enforced.
8.5 **No [sandbox](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20sandbox%20is%20in%20computer%20security%20and%20why%20a%20plugin%20without%20one%20can%20reach%20everything.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[sandbox|sandbox]]-->.** Hosts and documentation MUST NOT describe [WidgetKit](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20widget%20toolkit%20is%20%28Pulsar%20OS%20WidgetKit%29%20and%20what%20problem%20it%20solves.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widgetkit|WidgetKit]]--> as sandboxed or secure against malicious
widgets.

*Implemented and tested with [gjs](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20GJS%2C%20GNOME%27s%20JavaScript%2C%20is%20and%20how%20it%20differs%20from%20JavaScript%20on%20a%20web%20page.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[gjs|gjs]]--> (allow-lists, [symlink](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20symbolic%20link%20%28symlink%29%20is%20on%20Linux%20and%20how%20it%20differs%20from%20copying%20a%20file.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[symlink|symlink]]--> resolution, redirects, [rate limits](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20rate%20limit%20is%20in%20software%20and%20why%20it%20exists.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[rate-limit|rate limits]]-->). Real notifications, [URL](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20parts%20of%20a%20URL%20are%20%28protocol%2C%20server%2C%20path%2C%20parameters%29%2C%20explained%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[url|URL]]-->
opening and app launching: not verified live.*

## 9. Errors and isolation

A package that fails validation is skipped and logged as `[WidgetKit] <path>: <reason>`. A failing instance never
affects others or the host. Callbacks run under a guard; the guard does not interrupt infinite loops or blocking calls.

## 10. Performance (non-functional, SHOULD)

Target hardware: MacBook Air 2014. No continuous timers; `refreshInterval` of at least 30 s unless data is live;
no work in `create()` beyond building [actors](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20actor%20is%20in%20Clutter%20and%20GNOME%20Shell%2C%20with%20a%20Lego-bricks%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[actor|actors]]-->; [asynchronous](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20how%20async%20and%20await%20work%20in%20JavaScript%2C%20with%20an%20analogy%20and%20a%20simple%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[async-await|asynchronous]]--> I/O only; small actor trees. The host ticks every 5 s and
throttles per widget; [storage](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20persistent%20local%20key-value%20storage%20is%20for%20an%20app%20and%20how%20it%20differs%20from%20settings.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[storage|storage]]--> writes are debounced; [settings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20app%27s%20settings%20or%20preferences%20are%20and%20how%20they%20are%20declared%20declaratively.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[settings|settings]]--> are written atomically.

## 11. Accessibility and localisation (SHOULD)

Honour `host.a11y`; name informative actors; no colour-only information; all strings in `locale/<lang>.json` or
`{lang: text}` objects; no hard-coded left/right. [Locale](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20locale%20is%20in%20computing%20and%20what%20changes%20between%20es_ES%20and%20en_US.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[locale|Locale]]--> resolution: full locale, language, `en`, first entry.

## 12. Distribution

`.pulsarwidget` archives, `index.json` [catalogues](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20package%20catalogue%20or%20index%20%28like%20a%20repository%29%20is%20and%20how%20a%20program%20uses%20it%20to%20install%20software.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[catalogue|catalogues]]-->, mandatory [SHA-256](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20SHA-256%20is%20and%20how%20you%20calculate%20it%20with%20sha256sum%20on%20Linux%20to%20verify%20a%20download.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[sha256|SHA-256]]-->, optional [gpg](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20GPG%20%28GnuPG%29%20is%20and%20how%20you%20sign%20a%20file%20with%20a%20key%2C%20step%20by%20step%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[gpg|gpg]]-->/[minisign](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20minisign%20is%20and%20how%20it%20differs%20from%20gpg%20for%20signing%20files.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[minisign|minisign]]--> signatures, consent at
install: [distribution.md](distribution.md). Default catalogue URL: not published.

## 13. Roadmap (not implemented)

Control Centre host; out-of-process rendering (the only route to a real sandbox); a graphical store; enforcement of
`dbus`/`gsettings`/`filesystem-write`; per-widget preference pages beyond the generated editor; catalogue signing of
the index itself.

## 14. Differences from v1

[migration.md](migration.md).
