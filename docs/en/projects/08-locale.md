# Example 8: Today (several languages)

**Goal.** Show today's date written the way each language writes it ("domingo, 27 de diciembre" / "Sunday, December 27") and how many days are left in the year, with the sentence correctly in singular or plural.

**New concepts:** [the user's language](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20locale%20is%20in%20computing%20and%20what%20changes%20between%20es_ES%20and%20en_US.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[locale|the user's language]]--> (`host.locale`), [internationalisation](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20internationalization%20%28i18n%29%20of%20software%20is%20and%20how%20texts%20are%20separated%20from%20code.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[i18n|internationalisation]]-->, `Intl`, [plurals](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20how%20plurals%20are%20handled%20in%20software%20translation%20and%20why%20some%20languages%20have%20more%20than%20two%20forms.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[plural|plurals]]-->, fallback text, `host.a11y.textScale`.

**Folder:** `examples/org.example.locale/`. **[Permissions](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20permission%20is%20in%20an%20app%20or%20plugin%20and%20what%20declaring%20permissions%20and%20asking%20for%20consent%20means.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[permission|Permissions]]-->:** none.

## Why translating words is not enough

* The order changes: "Sunday, December 27" versus "domingo, 27 de diciembre".
* Plurals change: "1 day" / "2 days". In Arabic there are six forms.
* Time formats change: 24 hours or AM/PM.

Writing dates by hand for every language is endless work. Luckily, **[JavaScript](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20JavaScript%20is%20and%20what%20it%20is%20for%2C%20explained%20for%20someone%20who%20has%20never%20programmed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[javascript|JavaScript]]--> already knows how**: it is called `Intl`, and we use it.

## The card: `widget.json`

<!-- file: examples/org.example.locale/widget.json -->
```json
{
  "apiVersion": 2,
  "id": "org.example.locale",
  "name": { "en": "Today", "es": "Hoy" },
  "description": {
    "en": "Today's date and how many days are left this year, written in the user's language.",
    "es": "La fecha de hoy y cuántos días quedan de año, escrito en el idioma del usuario."
  },
  "version": "1.0.0",
  "author": "Inled Group",
  "license": "CC0-1.0",
  "entry": "widget.js",
  "hosts": {
    "desktop": { "size": [220, 140] },
    "nc": { "size": "half" }
  },
  "category": "calendar",
  "refreshInterval": 600,
  "permissions": []
}
```
Look at `name` and `description`: they already come in two languages (`es` and `en`). That way the gallery shows the name in each person's language.

## The texts

<!-- file: examples/org.example.locale/locale/es.json -->
```json
{ "left_one": "Queda %s día de este año", "left_other": "Quedan %s días de este año" }
```
<!-- file: examples/org.example.locale/locale/en.json -->
```json
{ "left_one": "%s day left this year", "left_other": "%s days left this year" }
```
One sentence, **one version per plural form**: `left_one` (when the number is 1) and `left_other` (all the rest). The keys end in `_one`, `_other`… because those are the names the `Intl` standard uses for the forms: `zero`, `one`, `two`, `few`, `many`, `other`.

## The code: `widget.js`

<!-- file: examples/org.example.locale/widget.js -->
```js
// Example 8: a widget in several languages. Guide: docs/es/projects/08-locale.md
import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import St from 'gi://St';

// "Saturday, 27 December" in Spanish, "Saturday, December 27" in English: the order and words change by language.
// `locale` is a language tag such as 'es' or 'en'; Intl is the standard JavaScript tool for this.
export function longDate(locale, year, month, day) {
    return new Date(year, month - 1, day).toLocaleDateString(locale, {weekday: 'long', day: 'numeric', month: 'long'});
}

// Chooses 'one' or 'other' (languages like Russian or Arabic have more forms: Intl knows them).
export function pluralForm(locale, n) {
    return new Intl.PluralRules(locale).select(n);
}

// Days left in the year after today. A year has 366 days if it is a leap year, 365 otherwise.
export function daysLeftInYear(year, dayOfYear) {
    const leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    return (leap ? 366 : 365) - dayOfYear;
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
        const date = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        const note = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        box.add_child(date);
        box.add_child(note);

        const paint = () => {
            date.style = `color: ${host.theme.foreground}; font-size: ${Math.round(20 * host.a11y.textScale)}px; font-weight: 700;`;
            note.style = `color: ${host.theme.foreground}; font-size: ${Math.round(13 * host.a11y.textScale)}px;`;
        };

        const update = () => {
            const now = GLib.DateTime.new_now_local();
            // host.locale is the user's main language ('es', 'en', 'fr'...).
            date.text = longDate(host.locale, now.get_year(), now.get_month(), now.get_day_of_month());
            // One sentence, one text per plural form: "left_one" and "left_other" in locale/<lang>.json.
            const n = daysLeftInYear(now.get_year(), now.get_day_of_year());
            const key = `left_${pluralForm(host.locale, n)}`;
            // If the language has a form we did not write (say "few"), fall back to the "other" text.
            note.text = host.tr(key, host.tr('left_other', '%s days left this year')).replace('%s', String(n));
            box.accessible_name = `${date.text}. ${note.text}`;
        };

        host.onTheme(paint);
        paint();
        update();

        return {actor: box, refresh: update};
    },
};
```
## Line by line

**`host.locale`.** The user's main language as a short code: `'es'`, `'en'`, `'fr'`, `'pt'`. (`host.languages` is the ordered list of all they prefer.)

**`longDate(locale, year, month, day)`.** `new Date(year, month - 1, day)` creates a date (JavaScript counts months from 0). `.toLocaleDateString(locale, {weekday: 'long', day: 'numeric', month: 'long'})` writes it **in that language**: full weekday, day as a number, full month. You do not know how to say "December" in Finnish: `Intl` does.

**`pluralForm(locale, n)`.** `new Intl.PluralRules(locale).select(n)` returns which form applies for that number in that language: in Spanish 1 → `'one'`, 2 → `'other'`; in Arabic 3 → `'few'`.

**`daysLeftInYear(year, dayOfYear)`.** A year has 366 days if it is a leap year (divisible by 4, except centuries, which only are if divisible by 400) and 365 if not. It subtracts the day of the year.

**The plural with a double fallback:**

```js
host.tr(key, host.tr('left_other', '%s days left this year'))
```
Read it from the inside out: first it looks for the sentence for the form that applies (`left_few`, for example). If that language does not have it, the fallback is the `left_other` sentence; and if not even that exists, the English written in the code. A [widget](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widget]]--> must never show a bare key to the user.

**`host.a11y.textScale`.** If a person has set a bigger text size in their [desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]--> [settings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20app%27s%20settings%20or%20preferences%20are%20and%20how%20they%20are%20declared%20declaratively.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[settings|settings]]-->, `textScale` is greater than 1 (for example 1.25) and the widget multiplies its sizes. It is explained in [Accessibility](../concepts/accessibility.md). Careful: it is **read every time** (in `paint`), because it can change.

## How the host picks the language file

`host.tr` looks at the files in `locale/` in the order of the user's languages (`es_ES`, `es`, …) and, if none exists, `en`. **It uses the first file it finds, whole.** This matters because if `locale/es.json` lacks a key, it will **not** go and look in `en.json`: your code's fallback is used. That is why `validate` warns you when a language lacks keys that `en.json` has.

## What you should see

**You will see this on your desktop.** With the system in English, on 27 December 2026:

```
┌─────────────────────────────┐
│    Sunday, December 27      │
│  4 days left this year      │
└─────────────────────────────┘
```

With the system in Spanish:

```
┌─────────────────────────────┐
│   domingo, 27 de diciembre  │
│ Quedan 4 días de este año   │
└─────────────────────────────┘
```

(The exact capitalisation is decided by `Intl`: lowercase in Spanish, capitals in English.)

## Try changing…

1. Add `locale/fr.json` with `left_one` and `left_other` in French.
2. Add `{ hour: 'numeric', minute: '2-digit' }` to also show the time in each language's own format (12 h in English, 24 h in Spanish).
3. On the last day of the year (31 December) it says "0 days left this year": how would you show "Last day of the year" instead? A hint: another key, `last`.
4. Right-to-left languages (Arabic, Hebrew): see how `x_align: CENTER` gives you no trouble, but `START` does switch sides. See [Languages](../concepts/localisation.md).

## Typical mistakes

* Writing the month by hand: it breaks as soon as another language arrives. Use `Intl`.
* Joining translated pieces (`tr('hello') + ' ' + name`): word order changes between languages. Put the gap inside the sentence: `"Hello, %s"`.
* Forgetting that a number changes the sentence: "1 days". Use plurals.

You have finished the eight examples. Now, the why behind all of this: [4. Concepts explained](../concepts/lifecycle.md).
