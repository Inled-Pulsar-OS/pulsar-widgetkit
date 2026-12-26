# Manifest reference: `widget.json`

Machine-readable form: [`schema/widget.schema.json`](../schema/widget.schema.json). Add
`"$schema": "https://inled.es/pulsar/widgetkit/widget.schema.json"` (or a relative path) for editor completion; the
loader ignores it. The normative rules are in [spec-v2.md](spec-v2.md); this page is the friendly version. v1 [widgets](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widgets]]-->: see
[migration.md](migration.md).

```json
{
  "apiVersion": 2,
  "id": "org.example.hello",
  "name": { "en": "Hello", "es": "Hola" },
  "description": { "en": "A greeting and the time." },
  "version": "1.0.0",
  "author": "Your Name <you@example.org>",
  "license": "GPL-3.0-or-later",
  "entry": "widget.js",
  "minApi": "2.0",
  "category": "clock",
  "hosts": { "desktop": { "size": [200, 140], "sizes": [[200, 140], [260, 180]] }, "nc": { "size": "half" } },
  "refreshInterval": 30,
  "permissions": [],
  "settings": []
}
```

| Field | Required | Rules |
|---|---|---|
| `apiVersion` | yes | the number `2`. Alone it makes a v2 [manifest](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20JSON%20manifest%20is%20and%20what%20it%20is%20for%20in%20an%20application%20or%20plugin.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[manifest|manifest]]--> |
| `id` | yes | lowercase [reverse DNS](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20reverse-DNS%20notation%20is%2C%20used%20for%20app%20identifiers%20like%20com.example.app.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[reverse-dns|reverse DNS]]-->, `^[a-z][a-z0-9]*(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$`, at most 100 characters, equal to the folder name |
| `name` | yes | text or `{ "<lang>": text }`, at most 60 characters per language |
| `version` | yes | semantic version `MAJOR.MINOR.PATCH[-pre][+build]` |
| `hosts` | yes | [object](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20object%20is%20in%20JavaScript%2C%20with%20a%20form%20or%20index-card%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[object|object]]--> with at least one of `desktop`, `nc`. `cc` is accepted and ignored with a warning (roadmap). Any other key is an [error](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20error%20or%20exception%20is%20in%20programming%20and%20how%20to%20read%20an%20error%20message%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[error|error]]--> |
| `description` | no | like `name`, at most 500 characters |
| `author`, `license` | no | [strings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20string%20%28piece%20of%20text%29%20is%20in%20programming%20and%20how%20you%20write%20one%20in%20JavaScript.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[string|strings]]-->. `license` should be an [SPDX](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20SPDX%20licence%20identifier%20is%20and%20why%20software%20projects%20use%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[spdx|SPDX]]--> id; a missing one is a warning |
| `entry` | no | file in the package, [default](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20default%20value%20is%20in%20a%20program%27s%20configuration%20and%20why%20choosing%20a%20good%20one%20matters.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[default-value|default]]--> `widget.js`; no `/`, no `..` |
| `minApi` | no | `"MAJOR.MINOR"` of the API your code needs. A [host](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|host]]--> that is older ignores the widget with a clear message |
| `category` | no | `all`, `clock`, `calendar`, `weather`, `music`, `timer`, `system`, `productivity`, `ai`, `other` |
| `refreshInterval` | no | seconds between `refresh()` calls, 0 to 3600, default 30 (0 = never; use `host.requestRefresh()`) |
| `permissions` | no | list of strings, see [permissions.md](permissions.md) |
| `settings` | no | list of setting definitions (at most 32), see [settings.md](settings.md) |

Unknown top-level fields are a **warning** in the loader (so a newer manifest still loads on an older host) and an
**error** in the [schema](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20JSON%20Schema%20is%20and%20why%20you%20validate%20a%20JSON%20file%20with%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[schema|schema]]--> and `pulsar-widget validate`, except `$schema` and names starting with `x-` (yours to use).

## `hosts`

```json
"desktop": { "size": [200, 140], "sizes": [[200, 140], [260, 180]] },
"nc":      { "size": "half" }
```

* `desktop.size`: `[width, height]` in logical [pixels](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20pixel%20is%20and%20what%20logical%20pixels%20are%20compared%20with%20physical%20ones%20on%20HiDPI%20screens.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[pixel|pixels]]-->, each 80 to 1200. The default.
* `desktop.sizes`: up to 6 alternatives. The user picks one in **Edit Widget…**; the host sends `onResize`.
* `nc.size`: `"half"` (146 x 146), `"full"` (301 x 146) or `[w, h]` each 60 to 400.
* A widget is offered only where it declares a host.

## Localised strings

`name`, `description`, setting [labels](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20text%20label%20is%20in%20a%20graphical%20interface%20and%20how%20you%20change%20its%20text.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[label|labels]]--> and option labels accept `"text"` or `{ "en": "…", "es": "…" }`. Resolution order:
the full [locale](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20locale%20is%20in%20computing%20and%20what%20changes%20between%20es_ES%20and%20en_US.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[locale|locale]]--> (`es_ES`), the language (`es`), `en`, the first entry. In-widget text lives in `locale/<lang>.json` (a
flat object; the first existing file is used whole, so repeat every key) and is read with `host.tr(key, fallback)`.

## Package contents

Only these file types are accepted in a `.pulsarwidget`: `.js .mjs .json .svg .png .jpg .jpeg .webp .txt .md .css` and
files named `LICENSE`, `COPYING`, `NOTICE`, `AUTHORS`, `README`. No executables, [symlinks](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20symbolic%20link%20%28symlink%29%20is%20on%20Linux%20and%20how%20it%20differs%20from%20copying%20a%20file.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[symlink|symlinks]]--> or hidden files. Native code,
[shell](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20shell%20is%20on%20Linux%20%28bash%29%20and%20why%20building%20commands%20by%20joining%20user%20text%20is%20dangerous%20%28command%20injection%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[shell|shell]]--> scripts and binaries are not allowed; a widget that needs a tool declares `exec:<tool>` and depends on its package.
