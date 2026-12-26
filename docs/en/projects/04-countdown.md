# Example 4: Countdown with settings

**Goal.** Show the days left until a date the user chooses, with configurable title, unit (days or weeks), colour and size, **without writing any settings window**.

**New concepts:** [settings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20app%27s%20settings%20or%20preferences%20are%20and%20how%20they%20are%20declared%20declaratively.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[settings|settings]]--> (`host.settings`), setting types, [default value](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20default%20value%20is%20in%20a%20program%27s%20configuration%20and%20why%20choosing%20a%20good%20one%20matters.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[default-value|default value]]-->, listening for changes, `destroy`, validating what the user types.

**Folder:** `examples/org.example.countdown/`. **[Permissions](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20permission%20is%20in%20an%20app%20or%20plugin%20and%20what%20declaring%20permissions%20and%20asking%20for%20consent%20means.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[permission|Permissions]]-->:** none.

## The difference between settings and storage

| | Settings (`host.settings`) | [Storage](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20persistent%20local%20key-value%20storage%20is%20for%20an%20app%20and%20how%20it%20differs%20from%20settings.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[storage|Storage]]--> (`host.storage`) |
|---|---|---|
| Who decides | **The user**, in "Edit [Widget](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|Widget]]-->…" | Your code, behind the scenes |
| Declared in | `widget.json` (`settings`) | nowhere |
| Example | "my wedding date" | "how many times it started" |

## The card: `widget.json`

<!-- file: examples/org.example.countdown/widget.json -->
```json
{
  "apiVersion": 2,
  "id": "org.example.countdown",
  "name": { "en": "Countdown", "es": "Cuenta atrás" },
  "description": {
    "en": "Days left until a date you choose. Everything is configurable from Edit Widget.",
    "es": "Los días que faltan para una fecha que eliges. Todo se configura desde Editar widget."
  },
  "version": "1.0.0",
  "author": "Inled Group",
  "license": "CC0-1.0",
  "entry": "widget.js",
  "hosts": {
    "desktop": { "size": [200, 140] },
    "nc": { "size": "half" }
  },
  "category": "calendar",
  "refreshInterval": 600,
  "permissions": [],
  "settings": [
    {
      "key": "title", "type": "text", "default": "", "maxLength": 30,
      "label": { "en": "Title", "es": "Título" },
      "description": { "en": "What are you counting down to?", "es": "¿Para qué cuentas los días?" },
      "placeholder": { "en": "Holidays", "es": "Vacaciones" }
    },
    {
      "key": "date", "type": "text", "default": "2027-01-01", "maxLength": 10,
      "label": { "en": "Date (YYYY-MM-DD)", "es": "Fecha (AAAA-MM-DD)" },
      "description": { "en": "For example 2027-06-30.", "es": "Por ejemplo 2027-06-30." },
      "placeholder": { "en": "2027-06-30" }
    },
    {
      "key": "unit", "type": "choice", "default": "days",
      "label": { "en": "Show it in", "es": "Mostrarlo en" },
      "options": [
        { "value": "days", "label": { "en": "Days", "es": "Días" } },
        { "value": "weeks", "label": { "en": "Weeks", "es": "Semanas" } }
      ]
    },
    {
      "key": "color", "type": "color", "default": "#ff9f0a",
      "label": { "en": "Number colour", "es": "Color del número" }
    },
    {
      "key": "scale", "type": "int", "min": 50, "max": 150, "step": 10, "default": 100,
      "label": { "en": "Number size (%)", "es": "Tamaño del número (%)" }
    },
    {
      "key": "showDate", "type": "bool", "default": true,
      "label": { "en": "Show the date", "es": "Mostrar la fecha" }
    }
  ]
}
```
Six settings, five different types (two are text). What each one means:

| Setting | Type | What the user sees in "Edit Widget…" |
|---|---|---|
| `title` | `text` | a text box (with grey example text) |
| `date` | `text` | another text box; we [validate](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20it%20means%20to%20validate%20a%20configuration%20file%20and%20why%20it%20is%20useful%20before%20running%20a%20program.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[validate|validate]]--> it in the code, because `text` does not know what a date is |
| `unit` | `choice` | a drop-down with the `options`; it saves the `value` ("days"/"weeks") and shows the `label` |
| `color` | `color` | a colour picker; it saves `#rrggbb` |
| `scale` | `int` | a whole number between `min` and `max`, in steps of `step` |
| `showDate` | `bool` | a switch |

Every setting needs a **valid** `default`: `validate` checks it. That is why `title` defaults to `""` (empty): the code then puts in a translated title.

## The texts

<!-- file: examples/org.example.countdown/locale/es.json -->
```json
{ "untitled": "Cuenta atrás", "days": "días", "weeks": "semanas", "ago": "hace %s", "invalid": "Usa el formato AAAA-MM-DD" }
```
<!-- file: examples/org.example.countdown/locale/en.json -->
```json
{ "untitled": "Countdown", "days": "days", "weeks": "weeks", "ago": "%s ago", "invalid": "Use the format YYYY-MM-DD" }
```
## The code: `widget.js`

<!-- file: examples/org.example.countdown/widget.js -->
```js
// Example 4: a widget with settings. Guide: docs/es/projects/04-countdown.md
import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import St from 'gi://St';

const DAY_MS = 24 * 60 * 60 * 1000;

// 'YYYY-MM-DD' -> milliseconds (UTC) or NaN. It also rejects dates that do not exist, like 2027-02-31.
function parseDate(text) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(text).trim());
    if (!m)
        return NaN;
    const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
    const ms = Date.UTC(y, mo - 1, d);
    const back = new Date(ms);
    return back.getUTCFullYear() === y && back.getUTCMonth() === mo - 1 && back.getUTCDate() === d ? ms : NaN;
}

// Days from `today` to `target` (negative = already passed), or null if a date is not valid.
export function daysUntil(today, target) {
    const a = parseDate(today);
    const b = parseDate(target);
    if (Number.isNaN(a) || Number.isNaN(b))
        return null;
    return Math.round((b - a) / DAY_MS);
}

// What to show for a number of days and a unit ('days' or 'weeks'): {value, unit}
export function amount(days, unit) {
    const n = Math.abs(days);
    return unit === 'weeks' ? {value: Math.floor(n / 7), unit: 'weeks'} : {value: n, unit: 'days'};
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
        const title = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        const number = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        const note = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        box.add_child(title);
        box.add_child(number);
        box.add_child(note);

        const paint = () => {
            const scale = host.settings.get('scale') / 100;
            title.style = `color: ${host.theme.foreground}; font-size: 14px; font-weight: 700;`;
            number.style = `color: ${host.settings.get('color')}; font-size: ${Math.round(44 * scale)}px; font-weight: 700;`;
            note.style = `color: ${host.theme.foreground}; font-size: 12px;`;
        };

        const update = () => {
            const date = host.settings.get('date');
            title.text = host.settings.get('title') || host.tr('untitled', 'Countdown');
            const days = daysUntil(GLib.DateTime.new_now_local().format('%Y-%m-%d'), date);
            if (days === null) {
                // The user typed something that is not a date: say so, kindly.
                number.text = '?';
                note.text = host.tr('invalid', 'Use the format YYYY-MM-DD');
            } else {
                const {value, unit} = amount(days, host.settings.get('unit'));
                number.text = String(value);
                const word = host.tr(unit, unit);
                note.text = days < 0 ? host.tr('ago', '%s ago').replace('%s', word) : word;
                if (host.settings.get('showDate'))
                    note.text += ` · ${date}`;
            }
            box.accessible_name = `${title.text}: ${number.text} ${note.text}`;
        };

        // The user edited a setting in Edit Widget…: repaint and recompute. `off` stops listening.
        const off = host.settings.onChange(() => {
            paint();
            update();
        });
        host.onTheme(paint);
        paint();
        update();

        return {
            actor: box,
            refresh: update,
            destroy() {
                off();
            },
        };
    },
};
```
## Line by line

**`host.settings.get('key')`.** It returns the current value of the setting: the user's, or the `default` if they have not touched anything (or if what they saved is no longer valid). **It always returns something valid**, so you do not need to check it. See how it is used: `host.settings.get('scale') / 100`, `host.settings.get('color')`.

**`parseDate(text)`.** It turns `'2027-06-30'` into a timestamp. It does something more than the counter's version: it builds the date and checks that, read back, it is the same. That way it rejects `2027-02-31`, which would "fit" the [regular expression](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20regular%20expression%20%28regex%29%20is%20and%20how%20to%20read%20a%20simple%20one%2C%20with%20beginner%20examples.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[regex|regular expression]]--> but does not exist ([JavaScript](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20JavaScript%20is%20and%20what%20it%20is%20for%2C%20explained%20for%20someone%20who%20has%20never%20programmed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[javascript|JavaScript]]--> would turn it into 3 March without warning).

**`daysUntil(today, target)`.** The days left: positive if it is in the future, negative if it has passed, `null` if a date is not valid.

**`amount(days, unit)`.** It turns days into the value and unit to show. In weeks, `Math.floor(n / 7)` rounds down (15 days = 2 weeks). `Math.abs` removes the sign: "3 days ago" carries the "ago" separately.

**`title.text = host.settings.get('title') || host.tr('untitled', …)`.** `a || b` means "use `a`; if it is empty, use `b`". Empty title → translated "Countdown".

**The `if (days === null)`.** Here is the important part: **the user is free to type anything** in a text box. If they type "soon", it does not blow up: the widget shows `?` and calmly tells them "Use the format YYYY-MM-DD". Your code must always be ready for strange input.

**`note.text = days < 0 ? … : word;`.** A short [conditional](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20if%2Felse%20conditional%20is%20in%20programming%2C%20with%20an%20everyday%20example%20and%20a%20JavaScript%20one.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[conditional|conditional]]-->: if it has passed, "3 days ago"; if not, "days".

**`const off = host.settings.onChange(() => {…});`.** This is the new piece. `onChange` registers a [callback](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20callback%20is%20in%20JavaScript%2C%20with%20an%20everyday%20analogy%20and%20a%20very%20simple%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[callback|callback]]--> that the [host](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|host]]--> calls **every time the user changes a setting**. Inside, we repaint and recalculate. It returns a [function](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20function%20is%20in%20programming%2C%20with%20a%20cooking-recipe%20analogy%20and%20a%20JavaScript%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[function|function]]--> (`off`) that stops listening when called.

**`destroy() { off(); }`.** When the widget is removed or reloaded, we stop listening. Today the host already unsubscribes the `host.settings.onChange` listeners for you when it destroys the widget, so it is not essential here; we leave it in because it is the right habit: **everything you open in `create`, you close in `destroy`**, and for things the host does not know about (your own `Gio.FileMonitor`, a signal on an outside [actor](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20actor%20is%20in%20Clutter%20and%20GNOME%20Shell%2C%20with%20a%20Lego-bricks%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[actor|actor]]-->) it is mandatory. [Timers](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20timer%20is%20in%20programming%20and%20the%20difference%20between%20a%20repeating%20one%20and%20a%20one-shot%20one.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[timer|Timers]]--> made with `host.timer` and `host.after` are always removed by the host.

## What you should see

**You will see this on your [desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]-->:** open "Edit Widget…" (right-click). You will see six controls, with [labels](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20text%20label%20is%20in%20a%20graphical%20interface%20and%20how%20you%20change%20its%20text.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[label|labels]]--> in your language. While you change them, the card changes at once. Without touching anything:

```
┌──────────────────────┐
│      Countdown       │
│          5           │   (the days left until 1 January 2027)
│  days · 2027-01-01   │
└──────────────────────┘
```

After 1 January 2027 it will say "N days ago".

From the [terminal](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20terminal%20or%20command%20line%20is%20on%20Linux%20and%20how%20to%20start%20using%20it%20without%20fear.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[terminal|terminal]]-->:

```sh
pulsar-widget settings org.example.countdown set date 2027-06-30
pulsar-widget settings org.example.countdown set unit weeks
pulsar-widget settings org.example.countdown reset date
```
The values you change are saved in `~/.config/pulsar-widgets/<id>/settings.json`, and only the ones you have touched.

## Try changing…

1. Add a new `bool` setting, `bold`, to make the title bold or not. Which places do you touch? (`widget.json`, `paint`, and nothing else: `onChange` already repaints.)
2. Set `"max": 200` on `scale` and validate again.
3. Type a bad date in "Edit Widget…" and read the message.
4. Change the `default` of `date` in `widget.json` and reinstall: users who did **not** touch that setting will see the new date; those who did, their own.

## Typical mistakes

* `validate`: a `default` outside the range, or a `choice` whose `default` is not among the `options`.
* You open something of your own (a file monitor, a signal) and forget to close it in `destroy`: it stays alive after the widget is removed and piles up with every reload.
* You make a setting out of what is really a secret (a password): settings are a normal text file. Do not do that.

Next: [Example 5, talking to the internet](05-temperature.md).
