# Languages and localisation

Making a [widget](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widget]]--> speak each person's language. Two words that get mixed up:

* [Internationalising](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20internationalization%20%28i18n%29%20of%20software%20is%20and%20how%20texts%20are%20separated%20from%20code.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[i18n|Internationalising]]-->: getting the widget ready so it can be translated (not writing the texts inside the code).
* [Localising](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20software%20localization%20%28l10n%29%20is%20and%20how%20it%20differs%20from%20internationalization.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[l10n|Localising]]-->: actually doing the [translations](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20how%20a%20program%27s%20texts%20are%20translated%20with%20language%20files%20and%20keys%2C%20with%20a%20JSON%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[translation|translations]]--> and adapting dates, numbers and formats.

## Where the texts go

| What | Where | How it is read |
|---|---|---|
| Name and description of the widget; [labels](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20text%20label%20is%20in%20a%20graphical%20interface%20and%20how%20you%20change%20its%20text.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[label|labels]]--> of the [settings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20app%27s%20settings%20or%20preferences%20are%20and%20how%20they%20are%20declared%20declaratively.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[settings|settings]]--> | `widget.json`, as a simple text or `{ "es": "…", "en": "…" }` | used by the [host](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|host]]--> for the gallery and the editor |
| Texts inside the widget | `locale/<language>.json`, a flat dictionary `{"key": "text"}` | `host.tr('key', 'fallback')` |
| Dates, times, numbers | [JavaScript](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20JavaScript%20is%20and%20what%20it%20is%20for%2C%20explained%20for%20someone%20who%20has%20never%20programmed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[javascript|JavaScript]]-->'s `Intl` with `host.locale` | example 8 |

## How the language is chosen

**In the [manifest](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20JSON%20manifest%20is%20and%20what%20it%20is%20for%20in%20an%20application%20or%20plugin.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[manifest|manifest]]-->** (names and labels), the host tries in this order: the full language (`es_ES`), the language (`es`), English `en`, and finally whatever entry there is.

**In `locale/`**, `host.tr` looks for files according to the user's preferred languages (for example `es_ES`, `es`, and at the end `en`) and **uses the first file that exists, whole**. Two important consequences:

1. **Repeat all the keys** in every file. If `es.json` does not have `"night"`, it will not go looking in `en.json`: the fallback you wrote in the code appears.
2. **Always include `en.json`**: it is the final safety net. `pulsar-widget validate` warns you if it is missing or if some language lacks keys that English has.

## Rules for writing translatable texts

1. **No sentence "bare"** in the code. Everything goes through `host.tr('key', 'fallback')`.
2. **Do not chop sentences up**: `tr('hello') + ' ' + name` cannot be translated into languages with a different word order. Use a slot: `"Hello, %s"` and `.replace('%s', name)`.
3. **[Plurals](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20how%20plurals%20are%20handled%20in%20software%20translation%20and%20why%20some%20languages%20have%20more%20than%20two%20forms.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[plural|Plurals]]-->**: "1 day" / "2 days". Use `Intl.PluralRules` and `_one`/`_other` keys (example 8). Do not write "day(s)".
4. **Always a fallback**: a widget must never show a key like `night` to the user.
5. **Dates and numbers with `Intl`**, not by hand.
6. **Short texts**: in German or Finnish words are long; leave some room.

## Right-to-left languages

Arabic and Hebrew are written right to left. Do not write "left"/"right": use **`START`** and **`END`** (`Clutter.ActorAlign.START`), which mean "where reading starts" and "where it ends", and flip by themselves. The centre (`CENTER`) does not change.

## How to add a language, step by step

1. Copy `locale/en.json` to `locale/fr.json` (the language code: `fr`, `pt`, `pt_BR`, `de`…).
2. Translate **the values**, not the keys.
3. Add the language to `name` and `description` in `widget.json` if you wish: `"fr": "…"`.
4. `pulsar-widget validate .`: it will tell you if a key is missing.
5. Change the language of your session and see how it looks.

## What of the tool is translated

The `pulsar-widget` tool is also translated (gettext, in `po/`). That is independent of your widgets.

Reference: [manifest.md, localised strings](../../manifest.md#localised-strings), [host-api.md, Localisation](../../host-api.md#localisation). Next: [5. Publish and distribute](../publish/package.md).
