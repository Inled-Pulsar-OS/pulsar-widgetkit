# Example 3: A counter that remembers

**Goal.** Count the days since you first saw the [widget](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widget]]--> and how many times it has started, and **not forget** it when you restart.

**New concepts:** [storage (host.storage)](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20persistent%20local%20key-value%20storage%20is%20for%20an%20app%20and%20how%20it%20differs%20from%20settings.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[storage|storage (host.storage)]]-->, [key-value pairs](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20key-value%20store%20and%20a%20key-value%20pair%20are%2C%20with%20an%20everyday%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[key-value|key-value pairs]]-->, [text](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20string%20%28piece%20of%20text%29%20is%20in%20programming%20and%20how%20you%20write%20one%20in%20JavaScript.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[string|text]]--> in a date format, fallback values.

**Folder:** `examples/org.example.counter/`. **[Permissions](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20permission%20is%20in%20an%20app%20or%20plugin%20and%20what%20declaring%20permissions%20and%20asking%20for%20consent%20means.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[permission|Permissions]]-->:** none.

## The card: `widget.json`

<!-- file: examples/org.example.counter/widget.json -->
```json
{
  "apiVersion": 2,
  "id": "org.example.counter",
  "name": { "en": "Days together", "es": "Días juntos" },
  "description": {
    "en": "Counts the days since you first saw this widget and how many times it started. It remembers across restarts.",
    "es": "Cuenta los días desde que viste este widget por primera vez y cuántas veces ha arrancado. Lo recuerda aunque reinicies."
  },
  "version": "1.0.0",
  "author": "Inled Group",
  "license": "CC0-1.0",
  "entry": "widget.js",
  "hosts": {
    "desktop": { "size": [200, 140] },
    "nc": { "size": "half" }
  },
  "category": "other",
  "refreshInterval": 600,
  "permissions": []
}
```
`refreshInterval: 600` is ten minutes: days change at midnight, so no more is needed (with this, the counter may take up to 10 minutes to change after 00:00).

## The texts

<!-- file: examples/org.example.counter/locale/es.json -->
```json
{ "caption": "días juntos", "starts": "arrancado %s veces" }
```
<!-- file: examples/org.example.counter/locale/en.json -->
```json
{ "caption": "days together", "starts": "started %s times" }
```
The `%s` is a gap: the code will replace it with the real number.

## The code: `widget.js`

<!-- file: examples/org.example.counter/widget.js -->
```js
// Example 3: a counter that remembers. Guide: docs/es/projects/03-counter.md
import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import St from 'gi://St';

const DAY_MS = 24 * 60 * 60 * 1000;

// Whole days between two dates written as 'YYYY-MM-DD'. Returns null if either is not a valid date.
export function daysBetween(from, to) {
    const parse = text => {
        const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(text));
        if (!m)
            return NaN;
        return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    };
    const a = parse(from);
    const b = parse(to);
    if (Number.isNaN(a) || Number.isNaN(b))
        return null;
    return Math.round((b - a) / DAY_MS);
}

export default {
    create(host) {
        const today = () => GLib.DateTime.new_now_local().format('%Y-%m-%d');

        // host.storage: a drawer only this widget can open. It survives restarts.
        // get(key, fallback) gives `fallback` the first time, when nothing was saved yet.
        const since = host.storage.get('since', null) ?? today();
        host.storage.set('since', since);
        const starts = host.storage.get('starts', 0) + 1;
        host.storage.set('starts', starts);

        const box = new St.BoxLayout({
            orientation: Clutter.Orientation.VERTICAL,
            x_expand: true,
            y_expand: true,
            x_align: Clutter.ActorAlign.CENTER,
            y_align: Clutter.ActorAlign.CENTER,
        });
        const big = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        const small = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        box.add_child(big);
        box.add_child(small);

        const paint = () => {
            big.style = `color: ${host.theme.accent}; font-size: 44px; font-weight: 700;`;
            small.style = `color: ${host.theme.foreground}; font-size: 13px;`;
        };

        const update = () => {
            const days = daysBetween(since, today()) ?? 0;
            big.text = String(days);
            small.text = host.tr('caption', 'days together') + ' · ' + host.tr('starts', 'started %s times').replace('%s', String(starts));
            box.accessible_name = `${big.text} ${host.tr('caption', 'days together')}`;
        };

        host.onTheme(paint);
        paint();
        update();

        return {actor: box, refresh: update};
    },
};
```
## Line by line

**The two big ideas.** (1) The widget needs to **remember things between starts**: that is `host.storage`. (2) Calculating days between dates is pure logic, so it goes in a separate [function](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20function%20is%20in%20programming%2C%20with%20a%20cooking-recipe%20analogy%20and%20a%20JavaScript%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[function|function]]--> that can be tested.

**`host.storage`: the private drawer.** Think of a notebook with labelled pages that only your widget can open, kept on disk. It has three operations you will use all the time:

| Operation | What it does |
|---|---|
| `host.storage.get('key', fallback)` | Reads what is saved under `'key'`. If there is nothing (first time), it returns the `fallback`. |
| `host.storage.set('key', value)` | Saves. The value must be writable as [JSON](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20JSON%20format%20is%20and%20how%20it%20is%20written%2C%20for%20someone%20who%20has%20never%20programmed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[json|JSON]]-->: numbers, texts, lists, [objects](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20object%20is%20in%20JavaScript%2C%20with%20a%20form%20or%20index-card%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[object|objects]]-->. |
| `host.storage.remove('key')` | Deletes that entry. |

It is saved in `~/.local/state/pulsar-widgets/<id>/storage.json`, a moment after the last change, with a cap of 256 KiB. **Do not save secrets there**: it is a normal file.

**`const since = host.storage.get('since', null) ?? today();`.** It reads the date of the first time. On the first run, `get` returns `null`, and the `??` operator ("if the left side is `null`, use the right side") puts today's date. Then it saves it with `set`, so tomorrow it is still the same.

**`const starts = host.storage.get('starts', 0) + 1;`.** It reads how many times it has started (0 if never) and adds one. And saves it.

**`daysBetween(from, to)`.** It receives two dates written as text, `'2026-12-20'`, and returns how many days are between them. Inside:

* `/^(\d{4})-(\d{2})-(\d{2})$/` is a **[regular expression](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20regular%20expression%20%28regex%29%20is%20and%20how%20to%20read%20a%20simple%20one%2C%20with%20beginner%20examples.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[regex|regular expression]]-->**: a template for recognising text. It means "four digits, hyphen, two digits, hyphen, two digits, and nothing else". The parentheses capture the three parts.
* `Date.UTC(year, month - 1, day)` turns that date into milliseconds. The month subtracts 1 because [JavaScript](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20JavaScript%20is%20and%20what%20it%20is%20for%2C%20explained%20for%20someone%20who%20has%20never%20programmed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[javascript|JavaScript]]--> counts months from 0 (January = 0).
* They are subtracted, divided by the milliseconds in a day and rounded. Using UTC avoids mistakes from daylight saving changes.
* If it is not a valid date it returns `null`, and whoever calls it decides what to do (`?? 0`, "if it is null, use 0").

**`update`.** It calculates the days, writes them big, and below it puts `days together · started 3 times`. The `.replace('%s', …)` fills the gap.

**No `destroy`.** This widget did not create anything that needs cleaning up, so it does not need one.

## What you should see

**You will see this on your [desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]-->:** a big number in the [accent colour](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20operating%20system%27s%20accent%20colour%20is%20and%20what%20apps%20use%20it%20for.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[accent-color|accent colour]]--> and a small line below it.

```
┌──────────────────────────┐
│            0             │
│  days together · started │
│        1 times           │
└──────────────────────────┘
```

(Text sketch; how the lines split depends on the width.) The first day it shows 0. Every time the widget reloads (when you save a change, when you restart your session) the starts counter goes up. Tomorrow, the big number will be 1.

## Try changing…

1. Look at the real file: `cat ~/.local/state/pulsar-widgets/org.example.counter/storage.json`. You will see `since` and `starts`.
2. Edit `since` by hand to `"2026-01-01"` (wait a second or run `pulsar-widget reload org.example.counter`): the number jumps.
3. Delete the whole file: the widget starts from zero again. (`pulsar-widget remove --purge` does the same when uninstalling.)
4. Change `starts` so it counts only one start per day. Hint: also save the date of the last start.

## Typical mistakes

* The counter "resets" after updating the widget: you changed the key (`'since'` to `'from'`). That is a different drawer. Keep keys the same between versions.
* You save a very big object: from 256 KiB on, `set` throws an [error](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20error%20or%20exception%20is%20in%20programming%20and%20how%20to%20read%20an%20error%20message%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[error|error]]-->.
* You save a user's choice here. **User choices are [settings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20app%27s%20settings%20or%20preferences%20are%20and%20how%20they%20are%20declared%20declaratively.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[settings|settings]]-->**, not storage: the next example.

Next: [Example 4, the countdown with settings](04-countdown.md).
