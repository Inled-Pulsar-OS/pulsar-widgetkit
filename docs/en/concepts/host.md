# The `host` object: your link with the desktop

Your code cannot see the [desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]-->. It only sees an [object](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20object%20is%20in%20JavaScript%2C%20with%20a%20form%20or%20index-card%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[object|object]]--> called `host` that the system hands to `create(host)`. Think of `host` as the **butler**: you ask it for things ("what colours is the [theme](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20theme%20%28light%2C%20dark%2C%20accent%20colour%29%20is%20and%20why%20a%20program%20should%20respect%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[theme|theme]]--> using?", "save this for me", "tell me if the size changes") and it does them within certain limits.

The exact reference, with every limit, is in [host-api.md](../../host-api.md). Here is the map to find your way around.

## Always available

| What you need | Member of `host` | Example in the guide |
|---|---|---|
| Theme colours | `host.theme` → `{foreground, background, dark, accent}` ([CSS](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20CSS%20is%20and%20how%20to%20write%20a%20simple%20rule%20%28color%2C%20font-size%29%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[css-style|CSS]]--> texts like `rgba(255, 255, 255, 1)`) | all |
| Size of the card | `host.size` → `[width, height]` | 1, 7 |
| Which place it is | `host.kind` → `'desktop'` or `'nc'` | (better use the size) |
| Be told about changes | `host.onTheme(cb)`, `host.onResize(cb)` | 1, 7 |
| Translated texts | `host.tr(key, fallback)`, `host.locale`, `host.languages` | 2, 8 |
| The user's [settings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20app%27s%20settings%20or%20preferences%20are%20and%20how%20they%20are%20declared%20declaratively.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[settings|settings]]--> | `host.settings.get`, `.onChange`… | 4, 5 |
| Private drawer | `host.storage.get`, `.set`, `.remove`… | 3 |
| [Accessibility](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20accessibility%20means%20in%20software%20and%20what%20an%20app%20needs%20to%20be%20accessible.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[accessibility|Accessibility]]--> | `host.a11y` → `{reducedMotion, textScale, highContrast}` | 8 |
| [Timers](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20timer%20is%20in%20programming%20and%20the%20difference%20between%20a%20repeating%20one%20and%20a%20one-shot%20one.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[timer|Timers]]--> | `host.timer(sec, fn)`, `host.after(sec, fn)`, `host.clear(id)` | (see Performance) |
| Ask for an update | `host.requestRefresh()` | |
| Write to the [log](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20log%20is%20in%20programming%20and%20how%20it%20is%20used%20to%20find%20errors.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[log|log]]--> | `host.log(...)` | 5, 6 |
| Who you are | `host.id`, `host.version`, `host.api`, `host.permissions` | |

## Only if you declare it **and** the user allows it

| [Permission](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20permission%20is%20in%20an%20app%20or%20plugin%20and%20what%20declaring%20permissions%20and%20asking%20for%20consent%20means.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[permission|Permission]]--> you declare | What appears | Example |
|---|---|---|
| `network` or `network:<server>` | `host.http.get(url)`, `host.http.post(url, body)` | 5 |
| `exec:<program>` | `host.exec([program, ...arguments])` | 6 |
| `filesystem-read:<path>` | `host.readFile(path)` | |
| `notifications` | `host.notify(title, text)` | |
| `open-url` | `host.openUrl(url)` | |
| `launch-app:<id>` | `host.launchApp(id)` | |

If you do not declare it or it is not allowed, the member **does not exist** (`host.http === undefined`). Ask before using it: `if (!host.http) {…}`, as examples 5 and 6 do.

## "Live" and "frozen"

`host` is a **frozen** object: you cannot add to it or change things in it. But some members (`size`, `theme`, `kind`, `a11y`) are "live": every time you read them they give the value **right now**. That is why, in example 1, `paint` reads `host.size` inside the [function](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20function%20is%20in%20programming%2C%20with%20a%20cooking-recipe%20analogy%20and%20a%20JavaScript%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[function|function]]--> and not once at the start: if you saved it in a [variable](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20variable%20is%20in%20programming%20and%20the%20difference%20between%20let%20and%20const%20in%20JavaScript.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[variable|variable]]--> at the beginning, it would keep the old size.

## Things you can import

You can use any GNOME library the desktop already has (`gi://St`, `gi://Clutter`, `gi://GLib`, `gi://Gio`, `gi://Pango`, `gi://Cairo`…). **Do not [import](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20import%20keyword%20does%20in%20JavaScript%20and%20what%20it%20is%20for%2C%20with%20a%20very%20simple%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[import|import]]-->** internal pieces of the desktop (`resource:///org/gnome/shell/…`): they are not part of the contract and change between versions. `pulsar-widget validate` warns you if you do.

You can also use the standard [JavaScript](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20JavaScript%20is%20and%20what%20it%20is%20for%2C%20explained%20for%20someone%20who%20has%20never%20programmed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[javascript|JavaScript]]--> library (`Math`, `Date`, `Intl`, `JSON`, `Promise`…).

## Golden rules

1. Ask the `host` for colour, size and texts; do not invent them.
2. A member that depends on a permission is checked before it is used.
3. A [callback](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20callback%20is%20in%20JavaScript%2C%20with%20an%20everyday%20analogy%20and%20a%20very%20simple%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[callback|callback]]--> has to return quickly.
4. Whatever you open, close it in `destroy`.

Next: [Settings](settings.md).
