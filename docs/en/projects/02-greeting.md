# Example 2: Greeting by the hour

**Goal.** Say "Good morning", "Good afternoon" or "Good night" depending on the hour, in the user's language.

**New concepts:** [conditional (if)](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20if%2Felse%20conditional%20is%20in%20programming%2C%20with%20an%20everyday%20example%20and%20a%20JavaScript%20one.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[conditional|conditional (if)]]-->, [translatable text](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20how%20a%20program%27s%20texts%20are%20translated%20with%20language%20files%20and%20keys%2C%20with%20a%20JSON%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[translation|translatable text]]--> with `host.tr`, [language files](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20JSON%20format%20is%20and%20how%20it%20is%20written%2C%20for%20someone%20who%20has%20never%20programmed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[json|language files]]-->, [accessible name](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20accessible%20name%20of%20an%20element%20is%20in%20accessibility%20and%20how%20screen%20readers%20use%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[accessible-name|accessible name]]-->.

**Folder:** `examples/org.example.greeting/`. **[Permissions](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20permission%20is%20in%20an%20app%20or%20plugin%20and%20what%20declaring%20permissions%20and%20asking%20for%20consent%20means.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[permission|Permissions]]-->:** none.

## The card: `widget.json`

<!-- file: examples/org.example.greeting/widget.json -->
```json
{
  "apiVersion": 2,
  "id": "org.example.greeting",
  "name": { "en": "Greeting", "es": "Saludo" },
  "description": {
    "en": "Says good morning, good afternoon or good night depending on the hour.",
    "es": "Dice buenos días, buenas tardes o buenas noches según la hora."
  },
  "version": "1.0.0",
  "author": "Inled Group",
  "license": "CC0-1.0",
  "entry": "widget.js",
  "hosts": {
    "desktop": { "size": [220, 120] },
    "nc": { "size": "half" }
  },
  "category": "clock",
  "refreshInterval": 60,
  "permissions": []
}
```
Just like the clock, but with `refreshInterval` at 60: the greeting only changes three times a day, so it needs no more.

## The texts: `locale/es.json` and `locale/en.json`

<!-- file: examples/org.example.greeting/locale/es.json -->
```json
{ "morning": "Buenos días", "afternoon": "Buenas tardes", "night": "Buenas noches" }
```
<!-- file: examples/org.example.greeting/locale/en.json -->
```json
{ "morning": "Good morning", "afternoon": "Good afternoon", "night": "Good night" }
```
Each file is a dictionary: on the left a **key** (the name the code uses), on the right the text in that language. The code asks for `morning` and each user gets their own. If you add `locale/fr.json` with the same keys, French users will see it without you touching anything else.

## The code: `widget.js`

<!-- file: examples/org.example.greeting/widget.js -->
```js
// Example 2: a greeting that depends on the hour. Guide: docs/es/projects/02-greeting.md
import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import St from 'gi://St';

// Which part of the day is it? `hour` is a whole number from 0 to 23.
// Returns the KEY of the text (the words themselves live in locale/<lang>.json).
export function partOfDay(hour) {
    if (hour >= 6 && hour < 12)
        return 'morning';
    if (hour >= 12 && hour < 20)
        return 'afternoon';
    return 'night';                         // from 20:00 to 05:59
}

export default {
    create(host) {
        const box = new St.BoxLayout({
            orientation: Clutter.Orientation.VERTICAL,
            x_expand: true,
            y_expand: true,
            x_align: Clutter.ActorAlign.CENTER,
            y_align: Clutter.ActorAlign.CENTER,
        });
        const greeting = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        const clock = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        box.add_child(greeting);
        box.add_child(clock);

        const paint = () => {
            greeting.style = `color: ${host.theme.foreground}; font-size: 22px; font-weight: 700;`;
            clock.style = `color: ${host.theme.foreground}; font-size: 14px;`;
        };

        const update = () => {
            const now = GLib.DateTime.new_now_local();
            const key = partOfDay(now.get_hour());
            // host.tr(key, fallback): the text of `key` in the user's language, or `fallback` if it is missing.
            greeting.text = host.tr(key, 'Hello');
            clock.text = now.format('%H:%M');
            box.accessible_name = greeting.text;            // what a screen reader says
        };

        host.onTheme(paint);
        paint();
        update();

        return {actor: box, refresh: update};
    },
};
```
## Line by line

**`partOfDay(hour)`.** This is the [widget](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widget]]-->'s brain and it knows nothing about screens. It receives a number from 0 to 23 and returns **the key** (`'morning'`, `'afternoon'` or `'night'`), not the sentence. Inside there are conditionals<!--[[conditional|conditionals]]-->:

```js
if (hour >= 6 && hour < 12)
    return 'morning';
```
It reads: "if the hour is greater than or equal to 6 **and** less than 12, return `'morning'`". `&&` means "and"; `>=` means "greater than or equal to". If no condition is met, the code reaches the last `return 'night'`: from 20 to 23 and from 0 to 5. Check it in your head: at 5 → night; at 6 → morning; at 12 → afternoon; at 20 → night.

**The box and the two [labels](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20text%20label%20is%20in%20a%20graphical%20interface%20and%20how%20you%20change%20its%20text.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[label|labels]]-->.** As in step 2: a vertical box with two labels, `greeting` and `clock`.

**`const key = partOfDay(now.get_hour());`.** `now.get_hour()` is the current hour (0 to 23). We give it to the [function](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20function%20is%20in%20programming%2C%20with%20a%20cooking-recipe%20analogy%20and%20a%20JavaScript%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[function|function]]--> and keep the key.

**`greeting.text = host.tr(key, 'Hello');`.** This is the important line. `host.tr` means "translate": it looks `key` up in the user's language file (`locale/es.json` if their [desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]--> is in Spanish). The second value is the **fallback**: if the key does not exist, that text is used. If the user's language has no file, `en` is tried.

**`box.accessible_name = greeting.text;`.** A [screen reader](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20screen%20reader%20%28like%20Orca%20on%20Linux%29%20is%20and%20how%20blind%20people%20use%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[screen-reader|screen reader]]--> will say "Good morning" when it reaches the card. Without this it would only say "unnamed". It is an [accessibility](../concepts/accessibility.md) detail that costs one line.

**`refresh: update`.** Every 60 seconds it is rewritten: if the clock passes 12:00, the greeting changes by itself.

## What you should see

**You will see this on your desktop:** two lines, the greeting and the time below it. At 9:05 on a system in English:

```
┌──────────────────────┐
│     Good morning     │
│        09:05         │
└──────────────────────┘
```

## Try changing…

1. Change the morning limit: `hour >= 6` to `hour >= 5`.
2. Add a fourth part, `'evening'` (from 18 to 20), with its text in both language files: what do you have to touch in `partOfDay` and in `locale/*.json`?
3. Add `locale/fr.json` with the three texts in French and set your system to French to see it (or change your session language).
4. Change `'Hello'` (the fallback) to something else and delete `"night"` from `locale/es.json`: `validate` will warn you that a key is missing. What shows at night?

## Typical mistakes

* You see the key instead of the text (`morning`): that key is missing from the language file **and** you gave no fallback.
* The greeting does not change after editing `locale/es.json`: save again or run `pulsar-widget reload org.example.greeting`.
* A stray comma at the end of a file in `locale/`: `pulsar-widget validate` checks those files and tells you which one fails. If you skip it, the widget ignores the file and you will see the fallback texts.

Next: [Example 3, the counter that remembers](03-counter.md).
