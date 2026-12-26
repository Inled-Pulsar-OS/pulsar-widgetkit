# 2. Your first widget, step by step

You are going to create a [widget](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widget]]--> with one [command](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20command%20in%20the%20Linux%20terminal%20is%20and%20how%20you%20type%20one%2C%20with%20very%20basic%20examples.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[command|command]]-->, understand **every line** of what gets created, see it on your [desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]-->, change it, check it and package it. Take your time: this is the longest page in the guide, and the one that teaches you the most.

What you need: a [terminal](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20terminal%20or%20command%20line%20is%20on%20Linux%20and%20how%20to%20start%20using%20it%20without%20fear.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[terminal|terminal]]--> and a text editor. Every command starts with `pulsar-widget`, the command-line program ([CLI](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20CLI%20%28command-line%20interface%29%20tool%20is%20and%20how%20it%20differs%20from%20an%20app%20with%20windows.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[cli|CLI]]-->) of [WidgetKit](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20widget%20toolkit%20is%20%28Pulsar%20OS%20WidgetKit%29%20and%20what%20problem%20it%20solves.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widgetkit|WidgetKit]]-->.

Check that you have it:

```sh
pulsar-widget --version
```

It should answer something like `pulsar-widget 1.0.0 (WidgetKit API 2.0)`. If it says "command not found", install your system's `pulsar-widgetkit` package (on [Arch](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20pacman%20is%20on%20Arch%20Linux%20and%20how%20you%20install%20a%20package%20with%20pacman%20-S.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[pacman|Arch]]-->: `pacman -S pulsar-widgetkit`; see [System package](publish/system-package.md)).

## Step 1. Create it: `pulsar-widget init`

```sh
pulsar-widget init org.example.hello --name "Hello" --author "Your Name <you@example.org>"
cd org.example.hello
```

**What it does.** It copies the `hello-widget` template into a new folder with the name you give, and changes a few things in its `widget.json`: the id, the name, the author, the version (`0.1.0`) and a placeholder description.

**What you should see:**

```
Created org.example.hello
Next: `pulsar-widget link org.example.hello` to try it in your desktop while you edit, `pulsar-widget validate org.example.hello` to check it.
```

**The name `org.example.hello` is not a whim.** It is the widget's *identifier* (id), and it must be a domain name written backwards ([reverse DNS](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20reverse-DNS%20notation%20is%2C%20used%20for%20app%20identifiers%20like%20com.example.app.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[reverse-dns|reverse DNS]]-->) in lowercase: if your website is `example.com` and the widget is a clock, `com.example.clock`. That way two people never choose the same name. If you have no domain, use something that is yours, for example `io.github.yourname.clock`. The **folder must have the same name as the id**; `init` already does this for you.

What you have now:

```
org.example.hello/
├── widget.json      the sheet (manifest)
├── widget.js        the code
├── icon.svg         the gallery icon
├── LICENSE          the licence (CC0: you can swap it for your own)
└── locale/
    ├── en.json      texts in English
    └── es.json      texts in Spanish
```

## Step 2. Understand `widget.json`, line by line

Open it with your editor. It is a [manifest](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20JSON%20manifest%20is%20and%20what%20it%20is%20for%20in%20an%20application%20or%20plugin.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[manifest|manifest]]--> in [JSON](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20JSON%20format%20is%20and%20how%20it%20is%20written%2C%20for%20someone%20who%20has%20never%20programmed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[json|JSON]]-->. JSON is a way of writing data as `"name": value` pairs, between braces `{ }`. Texts go between double quotes; lists go between square brackets `[ ]`; items are separated by commas, and **there can be no comma after the last one**. It is the number one source of [errors](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20error%20or%20exception%20is%20in%20programming%20and%20how%20to%20read%20an%20error%20message%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[error|errors]]--> for beginners: if something does not work, look at the commas.

This is what the template contains (after `init`, the name, description, version and author change; the rest is the same):

<!-- excerpt: templates/hello-widget/org.example.hello/widget.json -->
```json
{
  "$schema": "https://inled.es/pulsar/widgetkit/widget.schema.json",
  "apiVersion": 2,
  "id": "org.example.hello",
  "name": { "en": "Hello", "es": "Hola" },
  "description": {
    "en": "A greeting, the time and a counter. Starting point for your own widget.",
    "es": "Un saludo, la hora y un contador. Punto de partida para tu propio widget."
  },
  "version": "1.0.0",
  "author": "Your Name <you@example.org>",
  "license": "CC0-1.0",
  "entry": "widget.js",
```

| Line | What it means |
|---|---|
| `"$schema": "…"` | An address that tells your editor which rules this file follows, so it can warn you about mistakes and complete fields. It is a [schema](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20JSON%20Schema%20is%20and%20why%20you%20validate%20a%20JSON%20file%20with%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[schema|schema]]-->. WidgetKit ignores it when loading: it is just for you. |
| `"apiVersion": 2` | Which version of the WidgetKit rules the widget is written for. Today it is 2. |
| `"id"` | The unique identifier (see above). It has to match the folder name. |
| `"name": { "en": …, "es": … }` | The name people see. It goes by language: everyone sees theirs. It can also be a simple text: `"name": "Hello"`. |
| `"description"` | One or two sentences about what it does. Same: by language. |
| `"version": "1.0.0"` | The version, shaped `MAJOR.MINOR.PATCH` ([semantic versioning](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20semantic%20versioning%20%28semver%29%20MAJOR.MINOR.PATCH%20is%20and%20when%20to%20bump%20each%20number.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[semver|semantic versioning]]-->). Raise it each time you publish changes. |
| `"author"` | Who made it. Free text; the custom is `Name <email>`. |
| `"license"` | Under which conditions it can be copied. Use an [SPDX](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20SPDX%20licence%20identifier%20is%20and%20why%20software%20projects%20use%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[spdx|SPDX]]--> identifier (`MIT`, `GPL-3.0-or-later`, `CC0-1.0`…). If missing, `validate` warns you. |
| `"entry": "widget.js"` | Which file holds the code. If you leave it out, it is `widget.js`. |

Next comes the part about sizes and frequency:

<!-- excerpt: templates/hello-widget/org.example.hello/widget.json -->
```json
  "hosts": {
    "desktop": { "size": [200, 140], "sizes": [[200, 140], [260, 180]] },
    "nc": { "size": "half" }
  },
  "category": "clock",
  "refreshInterval": 30,
  "permissions": [],
```

| Line | What it means |
|---|---|
| `"hosts"` | Where the widget can appear. Required: at least one (`desktop` or `nc`). |
| `"desktop": { "size": [200, 140] … }` | On the desktop, 200 wide by 140 high, measured in logical [pixels](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20pixel%20is%20and%20what%20logical%20pixels%20are%20compared%20with%20physical%20ones%20on%20HiDPI%20screens.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[pixel|pixels]]--> (a "screen" size, which the system adjusts if your screen is very sharp). |
| `"sizes": [[200, 140], [260, 180]]` | The sizes the user can choose from in "Edit Widget…". The `size` one is where it starts. |
| `"nc": { "size": "half" }` | In the Notification Centre, half width (146 x 146). Other options: `"full"` (301 x 146) or `[width, height]`. |
| `"category": "clock"` | Which section of the gallery it appears in. |
| `"refreshInterval": 30` | Every how many **seconds** the system asks your code to update the card. It is the heartbeat of the widget. 0 means "never by itself". |
| `"permissions": []` | The list of "dangerous" things it needs. Empty: this widget asks for nothing. See [Permissions](concepts/permissions.md). |

And finally the [settings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20app%27s%20settings%20or%20preferences%20are%20and%20how%20they%20are%20declared%20declaratively.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[settings|settings]]-->, that is, what the user can change without touching code. Here are the first two (the template has four):

<!-- excerpt: templates/hello-widget/org.example.hello/widget.json -->
```json
  "settings": [
    {
      "key": "greeting", "type": "text", "default": "Hello", "maxLength": 24,
      "label": { "en": "Greeting", "es": "Saludo" },
      "placeholder": { "en": "Hello", "es": "Hola" }
    },
    {
      "key": "use24h", "type": "bool", "default": true,
      "label": { "en": "24-hour clock", "es": "Reloj de 24 horas" }
    },
```

| Line | What it means |
|---|---|
| `"key": "greeting"` | The internal name of the setting: this is how your code asks for it. |
| `"type": "text"` | What kind of data it is: `text` (a phrase), `bool` (yes/no), `int` (whole number), `number` (with decimals), `choice` (pick from a list), `color`. |
| `"default": "Hello"` | The value if the user touches nothing. It is required, and it has to be valid. |
| `"maxLength": 24` | Maximum number of characters. |
| `"label"` | What the user sees next to the control. |
| `"placeholder"` | The grey example text when the box is empty. |
| `"key": "use24h"`, `"type": "bool"` | A switch. `true` = 24-hour clock. |

The other two settings are `scale` (a whole number from 50 to 150) and `tint` (a choice between two colours). The full reference is in [Settings](concepts/settings.md).

**You do not write any settings window.** The [host](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|host]]--> reads this list and draws the controls.

## Step 3. Check it: `pulsar-widget validate`

```sh
pulsar-widget validate .
```

**What it does.** It reads your `widget.json` and checks that everything is well written: that the id looks like an id, that the sizes are reasonable, that the settings are valid… It also looks at your code and warns you if it uses something you have not declared. It is like a spell checker, but for widgets. It does not run your widget.

**What you should see** (with the freshly created template):

```
OK  org.example.hello 0.1.0  (apiVersion 2)
```

There are three kinds of answer:

* `error:` — the widget **will not load**. Fix it. Real example: `error: refreshInterval: must be an integer from 0 (never) to 3600 seconds` (you wrote `"30"` with quotes, which is a text, instead of `30`).
* `warning:` — it loads, but something is not right. Real example: `warning: widget.js: calls host.http but network is not declared (the host will not provide it)`.
* `OK` — all good. If it asks for [permissions](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20permission%20is%20in%20an%20app%20or%20plugin%20and%20what%20declaring%20permissions%20and%20asking%20for%20consent%20means.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[permission|permissions]]-->, it lists them below.

Add `-W` (`pulsar-widget validate -W .`) so warnings count as errors. It is what you should use before publishing.

Try breaking it on purpose: change `"refreshInterval": 30` to `"refreshInterval": "30"` and [validate](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20it%20means%20to%20validate%20a%20configuration%20file%20and%20why%20it%20is%20useful%20before%20running%20a%20program.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[validate|validate]]--> again. Read the message. Put the value back and validate once more. Learning to read these messages is half of the craft.

## Step 4. Understand `widget.js`, line by line

Now the brain. It is a [module](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20module%20is%20in%20JavaScript%20%28import%20and%20export%29%2C%20with%20a%20simple%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[module|module]]--> of [JavaScript](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20JavaScript%20is%20and%20what%20it%20is%20for%2C%20explained%20for%20someone%20who%20has%20never%20programmed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[javascript|JavaScript]]--> that runs on [GJS](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20GJS%2C%20GNOME%27s%20JavaScript%2C%20is%20and%20how%20it%20differs%20from%20JavaScript%20on%20a%20web%20page.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[gjs|GJS]]-->, the way of using JavaScript with the GNOME libraries. First the opening lines:

<!-- excerpt: templates/hello-widget/org.example.hello/widget.js -->
```js
import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import St from 'gi://St';

export default {
    create(host) {
```

| Line | What it means |
|---|---|
| `import Clutter from 'gi://Clutter';` | "Bring me a toolbox". [Clutter](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20Clutter%20is%20in%20GNOME%20and%20what%20it%20does%2C%20explained%20to%20a%20beginner.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[clutter|Clutter]]--> is the library that draws things on screen. `gi://` means it comes from the system (GNOME), not from your folder. One [import](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20import%20keyword%20does%20in%20JavaScript%20and%20what%20it%20is%20for%2C%20with%20a%20very%20simple%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[import|import]]--> for each tool you use. |
| `import GLib from 'gi://GLib';` | `GLib` is the box of general utilities: dates, times, [timers](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20timer%20is%20in%20programming%20and%20the%20difference%20between%20a%20repeating%20one%20and%20a%20one-shot%20one.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[timer|timers]]-->. |
| `import St from 'gi://St';` | [St](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20St%2C%20the%20GNOME%20Shell%20Toolkit%2C%20is%20and%20which%20elements%20it%20offers%20%28St.Label%2C%20St.BoxLayout%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[st-toolkit|St]]--> ("Shell Toolkit") brings the visual elements of the desktop: labels, boxes, buttons. |
| `export default {` | "What this file offers to the world is this". The host looks for exactly that object: an [object](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20object%20is%20in%20JavaScript%2C%20with%20a%20form%20or%20index-card%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[object|object]]--> (a set of named things) with a [function](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20function%20is%20in%20programming%2C%20with%20a%20cooking-recipe%20analogy%20and%20a%20JavaScript%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[function|function]]--> called `create`. |
| `create(host) {` | That function is the **entry point**. The host calls it once, when the widget appears. It receives one parameter, `host`, which is your link with the desktop: it gives you the [theme](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20theme%20%28light%2C%20dark%2C%20accent%20colour%29%20is%20and%20why%20a%20program%20should%20respect%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[theme|theme]]-->, the settings, the size, the timers… It is documented in [The host object](concepts/host.md). |

The preparation continues:

<!-- excerpt: templates/hello-widget/org.example.hello/widget.js -->
```js
        // Colours come from the host: they follow light/dark mode and the wallpaper. Never hard-code them.
        let theme = host.theme;
        // host.storage is private to this widget and survives restarts (not for user choices: those are settings).
        let launches = (host.storage.get('launches', 0)) + 1;
        host.storage.set('launches', launches);
```

| Line | What it means |
|---|---|
| `let theme = host.theme;` | A [variable](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20variable%20is%20in%20programming%20and%20the%20difference%20between%20let%20and%20const%20in%20JavaScript.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[variable|variable]]-->: a named box where you keep a piece of data. `host.theme` holds the colours (`foreground`, `accent`…) the desktop uses right now. They are asked from the host, not written by hand, so the widget looks good in light and dark mode ([dark mode](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20dark%20mode%20is%20and%20why%20apps%20should%20adapt%20to%20the%20light%20or%20dark%20theme.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[dark-mode|dark mode]]-->). |
| `let launches = (host.storage.get('launches', 0)) + 1;` | `host.storage` is a private drawer of your widget that **survives restarts**. `get('launches', 0)` says: "give me what was saved as `launches`, or `0` if there is nothing yet". We add 1: this is start number N. |
| `host.storage.set('launches', launches);` | Saves the new value for next time. |

Now the drawing. A widget does not "paint pixels": it builds a tree of **actors**. An [actor](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20actor%20is%20in%20Clutter%20and%20GNOME%20Shell%2C%20with%20a%20Lego-bricks%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[actor|actor]]--> is any visual element: a text, a box, an image. It is like building with Lego: some pieces contain others.

<!-- excerpt: templates/hello-widget/org.example.hello/widget.js -->
```js
        const box = new St.BoxLayout({
            orientation: Clutter.Orientation.VERTICAL,
            x_expand: true,
            y_expand: true,
            x_align: Clutter.ActorAlign.CENTER,
            y_align: Clutter.ActorAlign.CENTER,
            style: 'spacing: 4px;',
        });
        const greeting = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        const clock = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        const counter = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        box.add_child(greeting);
        box.add_child(clock);
        box.add_child(counter);
        // Screen readers read the container as one thing.
        box.accessible_name = host.tr('name', 'Hello');
```

| Line | What it means |
|---|---|
| `const box = new St.BoxLayout({…})` | `const` creates a variable that will not change owner. `new St.BoxLayout` creates a [box](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20BoxLayout%20is%20in%20graphical%20interfaces%20and%20how%20it%20lays%20out%20its%20children%20in%20a%20row%20or%20column.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[box-layout|box]]--> that places its children in a row or a column. |
| `orientation: Clutter.Orientation.VERTICAL` | The children go one below the other. |
| `x_expand: true, y_expand: true` | The box takes all the space it is given, in width and in height. |
| `x_align / y_align: …CENTER` | And its content is centred. |
| `style: 'spacing: 4px;'` | A style in [CSS](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20CSS%20is%20and%20how%20to%20write%20a%20simple%20rule%20%28color%2C%20font-size%29%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[css-style|CSS]]-->, the style language of the web: 4 pixels of space between children. |
| `new St.Label({…})` ×3 | Three text [labels](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20text%20label%20is%20in%20a%20graphical%20interface%20and%20how%20you%20change%20its%20text.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[label|labels]]-->: greeting, time and counter. They are still empty. |
| `box.add_child(…)` ×3 | Puts each label inside the box, in that order. |
| `box.accessible_name = host.tr('name', 'Hello');` | The name a [screen reader](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20screen%20reader%20%28like%20Orca%20on%20Linux%29%20is%20and%20how%20blind%20people%20use%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[screen-reader|screen reader]]--> will read aloud ([accessible name](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20accessible%20name%20of%20an%20element%20is%20in%20accessibility%20and%20how%20screen%20readers%20use%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[accessible-name|accessible name]]-->). `host.tr(key, fallback)` looks up the key `name` in `locale/<language>.json` and, if it is not found, uses `'Hello'`. |

Then, the colours and sizes, and the text:

<!-- excerpt: templates/hello-widget/org.example.hello/widget.js -->
```js
        const style = () => {
            // host.size is [width, height] in logical pixels; host.settings.get() returns the user's choice.
            const scale = host.settings.get('scale') / 100;
            const big = Math.round(Math.min(host.size[0], host.size[1]) / 4 * scale);
            const counterColor = host.settings.get('tint') === 'accent' ? theme.accent : theme.foreground;
            greeting.style = `color: ${theme.foreground}; font-size: ${Math.max(12, Math.round(big / 2))}px;`;
            clock.style = `color: ${theme.foreground}; font-size: ${Math.max(16, big)}px; font-weight: 700;`;
            counter.style = `color: ${counterColor}; font-size: ${Math.max(11, Math.round(11 * scale))}px;`;
        };
```

| Line | What it means |
|---|---|
| `const style = () => { … };` | Stores a function<!--[[function|function]]--> in a variable. `() => { … }` is an [arrow function](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20arrow%20function%20is%20in%20JavaScript%20and%20how%20it%20differs%20from%20a%20normal%20function.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[arrow-function|arrow function]]-->: the short way of writing one. It does not run yet: it is only defined. It will run when someone writes `style()`. |
| `host.settings.get('scale') / 100` | Reads the `scale` setting (for example 100) and turns it into a factor (1). |
| `host.size[0]`, `host.size[1]` | The width and height of the card, in an [list](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20array%20%28list%29%20is%20in%20JavaScript%20and%20why%20counting%20starts%20at%20zero.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[array|list]]-->: `[width, height]`. Counting starts at 0. |
| `Math.min(…) / 4 * scale` | The shorter side divided by four, times the factor: a font size proportional to the card. |
| `cond ? a : b` | A short [conditional (if)](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20if%2Felse%20conditional%20is%20in%20programming%2C%20with%20an%20everyday%20example%20and%20a%20JavaScript%20one.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[conditional|conditional (if)]]-->: "if `tint` is `accent`, use the [accent colour](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20operating%20system%27s%20accent%20colour%20is%20and%20what%20apps%20use%20it%20for.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[accent-color|accent colour]]-->; if not, the text one". |
| `` `color: ${theme.foreground}; …` `` | A [text with holes](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20template%20literal%20%28backtick%20string%20with%20%24%7B%7D%29%20is%20in%20JavaScript%2C%20with%20examples.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[template-literal|text with holes]]-->: whatever is inside `${ }` is replaced by its value. |

<!-- excerpt: templates/hello-widget/org.example.hello/widget.js -->
```js
        const update = () => {
            // Text that needs translating goes through host.tr(key, fallback): it reads locale/<lang>.json.
            const format = host.settings.get('use24h') ? '%H:%M' : '%I:%M %p';
            clock.text = GLib.DateTime.new_now_local().format(format);
            greeting.text = host.settings.get('greeting') || host.tr('greeting', 'Hello');
            counter.text = host.tr('launches', 'Started %s times').replace('%s', String(launches));
        };
```

| Line | What it means |
|---|---|
| `const update = () => {` | Another function: the one that **writes the texts**. We keep it separate so we can call it many times. |
| `'%H:%M'` / `'%I:%M %p'` | Time templates: `%H` hour from 00 to 23, `%M` minutes, `%I` hour from 01 to 12, `%p` AM/PM. |
| `GLib.DateTime.new_now_local().format(format)` | "The time right now, in this computer's time zone, written with that template". |
| `clock.text = …` | Puts the text into the label. It is all it takes for it to change on screen. |
| `a \|\| b` | "Use `a`; if it is empty, use `b`". Here: the greeting from the setting, or the translated one if the setting is empty. |
| `.replace('%s', String(launches))` | Replaces the `%s` in the text with the number. |

And to finish, tell the host what interests you and return the result:

<!-- excerpt: templates/hello-widget/org.example.hello/widget.js -->
```js
        host.onTheme(t => { theme = t; style(); });      // appearance or wallpaper changed
        host.onResize(() => style());                    // the host resized the card
        host.settings.onChange(() => { style(); update(); });   // the user edited a setting (Edit Widget…)
        style();
        update();

        return {
            actor: box,
            refresh: update,   // optional; the host calls it every `refreshInterval` seconds (30 here)
            destroy() {},      // optional; free anything you created that the host does not know about
        };
```

| Line | What it means |
|---|---|
| `host.onTheme(t => {…})` | "Tell me when the theme changes". What you pass is a [callback](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20callback%20is%20in%20JavaScript%2C%20with%20an%20everyday%20analogy%20and%20a%20very%20simple%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[callback|callback]]-->: a function that someone else will call later. `t => {…}` receives the new theme. |
| `host.onResize(…)`, `host.settings.onChange(…)` | The same for a size change and for when the user edits a setting. Notice: there is no loop watching anything. The host tells you. |
| `style(); update();` | First pass: paint and write, so the card does not appear empty. |
| `return { actor: box, … }` | What `create` returns: the **actor** the host will put in the card, and two optional functions. |
| `refresh: update` | "Every `refreshInterval` seconds, call `update`". This is how the clock updates. |
| `destroy() {}` | Called when the widget is removed or reloaded. There is nothing to clean up here. If you created something on your own (your own timer, a subscription), you close it here. |

The important thing: **`create` must finish quickly** (the host complains if it takes more than 250 ms) and **must not block**. Build the pieces, note down the notifications and return.

## Step 5. See it on your desktop: `link` and `enable`

```sh
pulsar-widget link .
pulsar-widget enable org.example.hello
```

**What `link` does.** In the folder where Pulsar looks for user widgets (`~/.local/share/pulsar-widgets/`), it creates a [symbolic link](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20symbolic%20link%20%28symlink%29%20is%20on%20Linux%20and%20how%20it%20differs%20from%20copying%20a%20file.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[symlink|symbolic link]]--> (a shortcut) that points to your folder. That way the desktop sees your widget **as if it were installed**, but when you edit a file, you edit the real one. Before creating it, it validates; if there are errors, it does not.

```
~/.local/share/pulsar-widgets/org.example.hello -> /path/to/your/org.example.hello
Place it from Edit Widgets… in the Notification Centre, or: pulsar-widget enable org.example.hello
Changes you save are picked up by the host within about a second. `pulsar-widget reload org.example.hello` forces it.
```

**What `enable` does.** Installing a widget does not place it: it is like buying a painting and not hanging it. `enable` writes it into Pulsar's list of visible widgets (a desktop setting, [GSettings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20GSettings%20%28dconf%29%20is%20in%20GNOME%20and%20how%20it%20stores%20desktop%20configuration.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[gsettings|GSettings]]-->). By [default](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20default%20value%20is%20in%20a%20program%27s%20configuration%20and%20why%20choosing%20a%20good%20one%20matters.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[default-value|default]]--> it puts it on the desktop; with `--host nc` it puts it in the Notification Centre.

```
enabled org.example.hello on: desktop
```

**You will see this on your desktop.** A glass card of about 200 x 140 pixels should appear with three centred lines, more or less like this (text sketch, not a screenshot):

```
┌──────────────────────┐
│        Hello         │   greeting
│        09:05         │   time, big
│   Started 1 times    │   counter
└──────────────────────┘
```

Right-click it and choose **Edit Widget…**: you will see the four settings (greeting, 24-hour clock, text size, counter colour) and a size selector. Change them and the card reacts instantly. You can also place it from **Edit Widgets…** in the Notification Centre.

> If nothing appears, go to [Questions and common errors](faq.md): the "it does not show up" checklist is there, step by step.

## Step 6. Change it and see the result

Open `widget.js` and change the size of the time's font. For example, in the `clock.style` line, replace `Math.max(16, big)` with `Math.max(16, big * 2)`. Save. In about a second the card reloads by itself. If it is slow, force it:

```sh
pulsar-widget reload org.example.hello
```

Also try these, from easiest to hardest:

1. Change `'Hello'` to your name in the default value of the `greeting` setting in `widget.json`.
2. Add a line to `locale/es.json` and use it with `host.tr`.
3. Raise `refreshInterval` to 120: how does it affect the time?
4. Break it on purpose (delete a `)`) and read the error (Step 8).

## Step 7. Settings from the terminal

Everything you can touch in "Edit Widget…" can also be touched from the terminal:

```sh
pulsar-widget settings org.example.hello list
pulsar-widget settings org.example.hello set greeting "Hola"
pulsar-widget settings org.example.hello reset greeting
```

The list shows each setting as `key = value [type] label`.

## Step 8. When something fails: reading the errors

The desktop tells what happens to it in the system **[log](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20log%20is%20in%20programming%20and%20how%20it%20is%20used%20to%20find%20errors.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[log|log]]-->** (the *[journal](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20journalctl%20is%20on%20Linux%20and%20how%20to%20use%20it%20to%20read%20a%20program%27s%20errors%2C%20with%20simple%20examples.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[journal|journal]]-->*). To see only the WidgetKit lines:

```sh
journalctl --user -b -o cat /usr/bin/gnome-shell | grep WidgetKit
```

What each part means: `journalctl` reads the log; `--user` the one from your session; `-b` only since the computer started; `-o cat` only the message, no decoration; `/usr/bin/gnome-shell` only what the desktop wrote; `| grep WidgetKit` filters the lines that contain that word (the `|` passes the output of one command to the next).

Every line starts with `[WidgetKit] <id>:`. Some you will really see:

| Message | What happened | What to do |
|---|---|---|
| `[WidgetKit] org.example.hello: SyntaxError: …` | There is a writing mistake in the JavaScript (a missing parenthesis, brace or quote). The card shows the name and a ⚠. | Look at the line number in the message; fix; save. |
| `[WidgetKit] org.example.hello: ReferenceError: x is not defined` | You use a variable that does not exist (did you spell it differently? is an `import` missing?). | Check the name. |
| `[WidgetKit] org.example.hello refresh: TypeError: …` | Something fails inside `refresh`. After **3 failures in a row**, the widget is switched off. | Fix and save to reload. |
| `[WidgetKit] org.example.hello: create() took 400 ms (budget 250 ms)` | `create` takes too long. | Move the heavy work to `refresh`. |
| `permissions not granted yet (…); its host APIs are off` | It asks for a permission you have not accepted yet. | `pulsar-widget grant org.example.hello`. |
| `<path>: <reason>` with no id | The package does not pass validation and is ignored. | `pulsar-widget validate <folder>`. |

To write your own debugging messages, use `host.log('hello', value)`: it appears as `[WidgetKit] <id>: hello …`. It is the `print` of widgets.

## Step 9. Package it: `pack`

```sh
pulsar-widget pack . -o ..
```

**What it does.** It puts the widget into **a single file** `org.example.hello-0.1.0.pulsarwidget` (a [ZIP](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20ZIP%20format%20is%20and%20how%20file%20compression%20works%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[zip|ZIP]]--> compressed [archive](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20compressed%20archive%20%28zip%29%20is%20and%20why%20you%20bundle%20several%20files%20into%20one.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[archive|archive]]--> with another extension) and computes its [SHA-256 fingerprint](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20SHA-256%20is%20and%20how%20you%20calculate%20it%20with%20sha256sum%20on%20Linux%20to%20verify%20a%20download.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[sha256|SHA-256 fingerprint]]-->: a [string](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20string%20%28piece%20of%20text%29%20is%20in%20programming%20and%20how%20you%20write%20one%20in%20JavaScript.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[string|string]]--> of 64 letters and digits that is like the file's "[fingerprint](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20cryptographic%20hash%20is%20and%20how%20it%20is%20used%20to%20check%20a%20file%20has%20not%20changed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[hash|fingerprint]]-->". If someone changes a single byte, the fingerprint changes. It is also saved in a `.sha256` file next to it.

`-o ..` puts the result in the folder above. (Without `-o` it would leave it **inside** the widget, which is not what you want.)

```
../org.example.hello-0.1.0.pulsarwidget
sha256 d0a31b27574dbd35245dedb33fa8b8bea8775c70f93292e1a8269bab89065677
```

The fingerprint of your file will be different (it depends on its whole contents, including your author name); if you package twice without changing anything, you get **the same one** (packaging is reproducible).

## Step 10. Really install it: `install`

So it does not mix with your development link, remove that first:

```sh
pulsar-widget unlink org.example.hello
pulsar-widget install ../org.example.hello-0.1.0.pulsarwidget
```

**What `unlink` does.** It deletes only the shortcut; your folder is not touched.

**What `install` does.** It opens the file in a temporary folder, checks that it is safe (it does not write outside its place, carries no executables, is not a compression bomb…), validates the manifest, shows you author, [licence](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20software%20licence%20is%20and%20the%20differences%20between%20MIT%2C%20GPL%20and%20CC0%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[licence|licence]]--> and permissions, **asks you** whether to go on, and only then moves it into place. If anything fails, nothing is left half-done. Add `-y` to skip the question (but the checks always run).

Then place it with `pulsar-widget enable org.example.hello`. To see what is installed:

```sh
pulsar-widget list
```

```
org.example.hello  0.1.0      api2  user           placed: desktop
```

When you want to remove it completely: `pulsar-widget remove org.example.hello` (and `--purge` also deletes its settings and saved data).

## Checklist before calling the widget done

* `pulsar-widget validate -W .` says nothing bad.
* It looks good in light and dark mode, and at every size you declare.
* It copes with there being no [internet](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20network%20or%20the%20internet%20is%20in%20simple%20terms%20and%20how%20a%20program%20asks%20a%20server%20for%20data.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[network|internet]]--> or with a program failing (when you use them).
* There are no timers "beating" more than needed.
* Every visible text is in `locale/<language>.json`.

## Next step

Now that you can read a widget, let us build eight: [3. Learn by building](projects/README.md).
