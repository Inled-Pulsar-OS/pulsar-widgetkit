# Host API reference (API 2.0)

Your [module](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20module%20is%20in%20JavaScript%20%28import%20and%20export%29%2C%20with%20a%20simple%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[module|module]]--> exports `{ create(host) }`; `create` returns `{ actor, refresh?, destroy? }`. `host` is a frozen [object](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20object%20is%20in%20JavaScript%2C%20with%20a%20form%20or%20index-card%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[object|object]]-->.
Members marked *live* are getters that always return the current value. A v1 [widget](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widget]]--> (`spec: 1`) only receives the
members marked *v1* (and `host.settings` is `null`), see [migration.md](migration.md).

```js
export default {
    create(host) {
        const root = new St.BoxLayout({x_expand: true, y_expand: true});
        return {actor: root, refresh() {}, destroy() {}};
    },
};
```

You may [import](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20import%20keyword%20does%20in%20JavaScript%20and%20what%20it%20is%20for%2C%20with%20a%20very%20simple%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[import|import]]--> any GI library the [shell](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20shell%20is%20on%20Linux%20%28bash%29%20and%20why%20building%20commands%20by%20joining%20user%20text%20is%20dangerous%20%28command%20injection%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[shell|shell]]--> can: `gi://St`, `Clutter`, `GLib`, `Gio`, `Pango`, `Cairo`… Do not import shell
resources (`resource:///org/gnome/shell/…`); they are not part of the contract. `create` must return synchronously.

## Always available

| Member | Meaning |
|---|---|
| `host.api` | `{major, minor}` of the [host](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|host]]--> API (2.0). Compare before using something newer than your `minApi` |
| `host.id`, `host.version` | your [manifest](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20JSON%20manifest%20is%20and%20what%20it%20is%20for%20in%20an%20application%20or%20plugin.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[manifest|manifest]]--> values |
| `host.kind` (*live*, v1) | `'desktop'` or `'nc'` |
| `host.size` (*live*, v1) | `[w, h]` available to your [actor](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20actor%20is%20in%20Clutter%20and%20GNOME%20Shell%2C%20with%20a%20Lego-bricks%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[actor|actor]]--> |
| `host.theme` (*live*, v1) | `{foreground, background, dark, accent}`. Do not paint `background`; the host draws the card |
| `host.onTheme(cb)` (v1) | `cb(theme)` on light/[dark](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20dark%20mode%20is%20and%20why%20apps%20should%20adapt%20to%20the%20light%20or%20dark%20theme.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[dark-mode|dark]]-->, tint or accent changes |
| `host.onResize(cb)` (v1) | `cb([w, h])` when the size changes (for example the user picked another size) |
| `host.dir` (v1) | absolute path of the package |
| `host.strings`, `host.tr(key, fallback)` (v1) | [locale](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20locale%20is%20in%20computing%20and%20what%20changes%20between%20es_ES%20and%20en_US.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[locale|locale]]--> [strings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20string%20%28piece%20of%20text%29%20is%20in%20programming%20and%20how%20you%20write%20one%20in%20JavaScript.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[string|strings]]-->, see [manifest.md](manifest.md#localised-strings) |
| `host.locale`, `host.languages` | primary language (`'es'`) and the ordered list the user prefers |
| `host.a11y` (*live*) | `{reducedMotion, textScale, highContrast}` read from the [desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]--> [settings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20app%27s%20settings%20or%20preferences%20are%20and%20how%20they%20are%20declared%20declaratively.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[settings|settings]]--> |
| `host.settings` | per-widget settings, see below and [settings.md](settings.md) |
| `host.storage` | [private key](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20public-key%20cryptography%20%28public%20and%20private%20keys%29%20is%2C%20explained%20with%20a%20simple%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[public-key|private key]]-->/value store, below |
| `host.permissions` | `{declared: [...], granted: [...]}`; use it to explain a missing feature |
| `host.timer(seconds, fn)` (v1) | repeating [timer](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20timer%20is%20in%20programming%20and%20the%20difference%20between%20a%20repeating%20one%20and%20a%20one-shot%20one.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[timer|timer]]-->, at least 1 s. Returns an id |
| `host.after(seconds, fn)` | one-shot timer, at least 0.1 s. Returns an id |
| `host.clear(id)` | cancel a timer made by `timer` or `after` |
| `host.requestRefresh()` | ask for a `refresh()` now (forced, at most once per second) |
| `host.log(...args)` | writes `[WidgetKit] <id>: …` to the [journal](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20journalctl%20is%20on%20Linux%20and%20how%20to%20use%20it%20to%20read%20a%20program%27s%20errors%2C%20with%20simple%20examples.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[journal|journal]]--> |
| `host.openPreferences()` (v1) | opens the Liquid Glass preferences |

All timers are removed when the widget is destroyed. A widget may hold at most 8.

## `host.settings`

`get(key)`, `set(key, value)` (throws if invalid), `reset(key?)`, `values` (object with everything), `schema` (the
definitions), `onChange((key, value, all) => …)` returning an unsubscribe [function](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20function%20is%20in%20programming%2C%20with%20a%20cooking-recipe%20analogy%20and%20a%20JavaScript%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[function|function]]-->. If the manifest has no settings
it is still an object, with `get()` returning `undefined`.

## `host.storage`

For things the user did not choose (a cache, a counter, a last-seen id): `get(key, fallback)`, `set(key, value)`,
`remove(key)`, `keys()`, `clear()`. Values must be [JSON](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20JSON%20format%20is%20and%20how%20it%20is%20written%2C%20for%20someone%20who%20has%20never%20programmed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[json|JSON]]-->. At most 256 KiB in total (writing more throws). Stored in
`~/.local/state/pulsar-widgets/<id>/storage.json`, written a moment after the last change. Never keep secrets here.

## Mediated APIs: exist only if declared AND allowed

If you did not declare the [permission](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20permission%20is%20in%20an%20app%20or%20plugin%20and%20what%20declaring%20permissions%20and%20asking%20for%20consent%20means.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[permission|permission]]-->, or the user has not allowed it, the member is simply absent
(`host.http === undefined`). Every call rejects with a plain `Error` whose message says what was refused.

| Permission | Member | Behaviour |
|---|---|---|
| `network` / `network:<host>` | `host.http.get(url, opts?)`, `host.http.post(url, body, opts?)` | [HTTPS](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20HTTPS%20is%20and%20how%20it%20differs%20from%20HTTP%2C%20with%20a%20sealed-letter%20versus%20postcard%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[https|HTTPS]]--> only (plain http only to loopback). Host checked against your list, again after every redirect (max 3). Resolves to `{status, ok, text, json(), header(name)}`. [Defaults](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20default%20value%20is%20in%20a%20program%27s%20configuration%20and%20why%20choosing%20a%20good%20one%20matters.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[default-value|Defaults]]-->: 15 s timeout, 1 MiB. At most 4 [requests](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20HTTP%20GET%20request%20is%20and%20what%20the%20response%20contains%20%28status%20code%2C%20body%29%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[http-request|requests]]--> at once |
| `exec:<cmd>` | `host.exec(argv, opts?)` | `argv` is an [array](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20array%20%28list%29%20is%20in%20JavaScript%20and%20why%20counting%20starts%20at%20zero.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[array|array]]-->, never a shell string. `argv[0]` must match a declared [command](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20command%20in%20the%20Linux%20terminal%20is%20and%20how%20you%20type%20one%2C%20with%20very%20basic%20examples.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[command|command]]--> (name or absolute path). Resolves to `{status, stdout, stderr}`. Defaults: 10 s timeout (the [process](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20process%20is%20in%20an%20operating%20system%20and%20how%20one%20program%20starts%20another.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[process|process]]--> is killed), 1 MiB of output. At most 2 at once. `opts.stdin` is optional |
| `filesystem-read:<path>` | `host.readFile(path, opts?)` | Absolute path or `~/…`. [Symlinks](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20symbolic%20link%20%28symlink%29%20is%20on%20Linux%20and%20how%20it%20differs%20from%20copying%20a%20file.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[symlink|Symlinks]]--> are resolved first, then the real path must lie under a declared path. Regular files only, up to 1 MiB. Resolves to text |
| `notifications` | `host.notify(title, body)` | At most 6 per hour |
| `open-url` | `host.openUrl(url)` | `http(s)` only, at most once every 2 s |
| `launch-app:<id>` | `host.launchApp(id)` | Only the declared desktop ids, at most once every 2 s |

`options` shared by http/exec/readFile: `timeoutSeconds` (seconds, 1 to 60; the host reads this name, not `timeout`), `maxBytes` (capped at the defaults above).
`dbus`, `gsettings` and `filesystem-write` are declarations only: there is no mediated member, see
[permissions.md](permissions.md).

## Lifecycle

1. The host reads and validates `widget.json`. Invalid or too-new packages are skipped with a [log](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20log%20is%20in%20programming%20and%20how%20it%20is%20used%20to%20find%20errors.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[log|log]]--> line.
2. `create(host)` runs (budget 250 ms; slower is logged). Throwing, or returning no `actor`, shows a warning card.
3. `refresh()` is called when `refreshInterval` has passed. The host ticks every 5 s but never calls you earlier than
   your interval; `host.requestRefresh()` overrides that.
4. `host.settings.onChange`, `onTheme`, `onResize` fire as things change.
5. `destroy()` is called on removal, reload or shutdown. Free signals and timers you made outside `host`.

[Exceptions](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20error%20or%20exception%20is%20in%20programming%20and%20how%20to%20read%20an%20error%20message%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[error|Exceptions]]--> in `refresh`, timers and [callbacks](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20callback%20is%20in%20JavaScript%2C%20with%20an%20everyday%20analogy%20and%20a%20very%20simple%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[callback|callbacks]]--> are caught and logged; after 3 consecutive failures the instance is
destroyed and the card shows a warning. A callback slower than 50 ms is logged. This does not protect against
infinite loops or blocking calls, which freeze the whole desktop.

## Performance

Budget for the reference machine (MacBook Air 2014: two cores, shared memory, no GPU to spare):

* no continuous timers: use `refreshInterval` of 30 s or more, or [events](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20event%20is%20in%20programming%20and%20how%20a%20program%20reacts%20to%20one%2C%20with%20an%20everyday%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[event|events]]-->. Never animate in a loop;
* no work in `create()` beyond building actors: fetch in `refresh()`;
* [asynchronous](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20how%20async%20and%20await%20work%20in%20JavaScript%2C%20with%20an%20analogy%20and%20a%20simple%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[async-await|asynchronous]]--> APIs only: `host.http`, `host.exec`, `Gio` `_async` calls. A call that blocks 100 ms drops frames;
* keep the actor tree small (tens of actors); update [labels](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20text%20label%20is%20in%20a%20graphical%20interface%20and%20how%20you%20change%20its%20text.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[label|labels]]--> instead of rebuilding;
* keep `host.storage` and settings small; they are written to disk.

## Accessibility

* Respect `host.a11y.reducedMotion`: skip animations. React to `textScale` for font sizes and `highContrast` for
  colours. The values are read each time you ask, so re-read them in `refresh()`.
* Give actors an [accessible name](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20accessible%20name%20of%20an%20element%20is%20in%20accessibility%20and%20how%20screen%20readers%20use%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[accessible-name|accessible name]]--> when they are informative (`actor.accessible_name = '…'`) and use real text, not
  text drawn on images.
* Contrast: use `host.theme.foreground`; never assume a dark or light backdrop. Do not rely on colour alone.
* The settings editor ("Edit Widget…") is built by the host from your `label`/`description`; write them as sentences.

## Localisation

All user-visible text goes through `host.tr` or `{lang: text}` objects. Formats of dates, numbers and units are yours
to [localise](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20software%20localization%20%28l10n%29%20is%20and%20how%20it%20differs%20from%20internationalization.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[l10n|localise]]--> with `host.locale`. Right-to-left languages: do not hard-code left/right; use `x_align` with
`START`/`END`. Missing keys fall back to the `fallback` argument, then the key itself.
