# Example 6: Battery (running a program)

**Goal.** Show the battery percentage, a bar and whether it is charging, by asking the `upower` program.

**New concepts:** the `exec` [permission](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20permission%20is%20in%20an%20app%20or%20plugin%20and%20what%20declaring%20permissions%20and%20asking%20for%20consent%20means.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[permission|permission]]-->, [process](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20process%20is%20in%20an%20operating%20system%20and%20how%20one%20program%20starts%20another.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[process|process]]--> and [command](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20command%20in%20the%20Linux%20terminal%20is%20and%20how%20you%20type%20one%2C%20with%20very%20basic%20examples.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[command|command]]-->, [argument list](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20argv%2C%20a%20command%27s%20argument%20list%2C%20is%20and%20why%20it%20is%20safer%20than%20building%20a%20shell%20string.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[argv|argument list]]-->, [standard output](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20stdout%20and%20stderr%20are%20in%20a%20command-line%20program%20and%20what%20each%20is%20for.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[stdout|standard output]]--> and [exit code](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20exit%20status%20of%20a%20command%20on%20Linux%20is%20and%20why%200%20means%20success.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[exit-status|exit code]]-->, a [regular expression](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20regular%20expression%20%28regex%29%20is%20and%20how%20to%20read%20a%20simple%20one%2C%20with%20beginner%20examples.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[regex|regular expression]]--> to read text, not using the [shell](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20shell%20is%20on%20Linux%20%28bash%29%20and%20why%20building%20commands%20by%20joining%20user%20text%20is%20dangerous%20%28command%20injection%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[shell|shell]]-->.

**Folder:** `examples/org.example.battery/`. **Permissions:** `exec:upower` (**high** risk).

## Why a "high" permission

Running a program is **the most powerful capability** a [widget](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widget]]--> can ask for: a program can do almost anything you can. That is why `pulsar-widget validate` says:

```
warning: declares high-risk permissions (exec:upower): users will be asked to confirm them
```
It is not a failure: it is the honest warning that the widget asks for something serious. (This is **the only warning** we allow in the examples. All the others pass `validate -W`.) The golden rule: ask only for the programs you need, **by their exact name** (`exec:upower`, not `exec:sh`).

## What `upower` is

A program your system already has that knows about energy: battery, charger, mains. This is what it answers (trimmed) to `upower -i /org/freedesktop/UPower/devices/DisplayDevice`:

```
  battery
    state:               discharging
    energy-rate:         0,12384 W
    percentage:          100%
```
Our widget has to **read that text** and keep `percentage` and `state`. If you do not have `upower` (most GNOME [desktops](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktops]]--> do), the widget says so calmly.

## The card: `widget.json`

<!-- file: examples/org.example.battery/widget.json -->
```json
{
  "apiVersion": 2,
  "id": "org.example.battery",
  "name": { "en": "Battery", "es": "Batería" },
  "description": {
    "en": "Battery level and whether it is charging, read with the upower program.",
    "es": "Nivel de batería y si se está cargando, leído con el programa upower."
  },
  "version": "1.0.0",
  "author": "Inled Group",
  "license": "CC0-1.0",
  "entry": "widget.js",
  "hosts": {
    "desktop": { "size": [200, 140] },
    "nc": { "size": "half" }
  },
  "category": "system",
  "refreshInterval": 60,
  "permissions": ["exec:upower"]
}
```
`"exec:upower"`: "I need to be able to run `upower`". Only that. The [host](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|host]]--> will only let a program run if its name (or absolute path) matches a declared one.

## The texts

<!-- file: examples/org.example.battery/locale/es.json -->
```json
{
  "name": "Batería", "noData": "Sin datos de batería", "noPermission": "Permite ejecutar programas en Editar widget…",
  "state-charging": "Cargando", "state-discharging": "Con batería", "state-fully-charged": "Carga completa",
  "state-pending-charge": "Esperando para cargar", "state-pending-discharge": "Esperando para descargar", "state-empty": "Vacía",
  "state-unknown": "Desconocido"
}
```
<!-- file: examples/org.example.battery/locale/en.json -->
```json
{
  "name": "Battery", "noData": "No battery data", "noPermission": "Allow running programs in Edit Widget…",
  "state-charging": "Charging", "state-discharging": "On battery", "state-fully-charged": "Fully charged",
  "state-pending-charge": "Waiting to charge", "state-pending-discharge": "Waiting to discharge", "state-empty": "Empty",
  "state-unknown": "Unknown"
}
```
`upower` says the states in English (`discharging`, `fully-charged`…); we turn them into sentences with the key `state-<state>`.

## The code: `widget.js`

<!-- file: examples/org.example.battery/widget.js -->
```js
// Example 6: a widget that runs a command. Guide: docs/es/projects/06-battery.md
import Clutter from 'gi://Clutter';
import St from 'gi://St';

const DEVICE = '/org/freedesktop/UPower/devices/DisplayDevice';   // "the battery as the desktop shows it"

// `upower -i` prints lines like "    percentage:          85%" and "    state:               discharging".
// This function finds them and returns {percent, state}, or null if there is no battery data.
export function parseUpower(text) {
    const percent = /^\s*percentage:\s*([\d.,]+)\s*%/m.exec(text);
    if (!percent)
        return null;
    const state = /^\s*state:\s*(\S+)/m.exec(text);
    return {
        percent: Math.round(Number(percent[1].replace(',', '.'))),
        state: state ? state[1] : 'unknown',
    };
}

export default {
    create(host) {
        const box = new St.BoxLayout({
            orientation: Clutter.Orientation.VERTICAL,
            x_expand: true,
            y_expand: true,
            x_align: Clutter.ActorAlign.CENTER,
            y_align: Clutter.ActorAlign.CENTER,
            style: 'spacing: 6px;',
        });
        const number = new St.Label({x_align: Clutter.ActorAlign.CENTER, text: '…'});
        // The bar is two rectangles side by side: the filled part and the empty part (120 px in total).
        const filled = new St.Widget({height: 8});
        const empty = new St.Widget({height: 8});
        empty.opacity = 70;                 // 0 (invisible) to 255 (solid): the empty part is faint
        const bar = new St.BoxLayout({x_align: Clutter.ActorAlign.CENTER});
        bar.add_child(filled);
        bar.add_child(empty);
        const note = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        box.add_child(number);
        box.add_child(bar);
        box.add_child(note);

        let reading = null;     // the last {percent, state} we understood
        let alive = true;

        const paint = () => {
            const low = reading && reading.percent <= 20 && reading.state !== 'charging';
            const color = low ? '#ff453a' : host.theme.accent;       // red only as a bonus: the text also says it
            number.style = `color: ${host.theme.foreground}; font-size: 36px; font-weight: 700;`;
            note.style = `color: ${host.theme.foreground}; font-size: 12px;`;
            filled.style = `background-color: ${color};`;
            empty.style = `background-color: ${host.theme.foreground};`;
            filled.width = Math.round(120 * (reading ? reading.percent : 0) / 100);
            empty.width = 120 - filled.width;
        };

        const show = () => {
            if (!reading) {
                number.text = '—';
                note.text = host.tr('noData', 'No battery data');
            } else {
                number.text = `${reading.percent}%`;
                note.text = host.tr(`state-${reading.state}`, reading.state);
            }
            box.accessible_name = `${host.tr('name', 'Battery')}: ${number.text}, ${note.text}`;
            paint();
        };

        const load = async () => {
            if (!host.exec) {
                reading = null;
                show();
                note.text = host.tr('noPermission', 'Allow running programs in Edit Widget…');
                return;
            }
            try {
                // The command is a LIST: the program first, then its arguments. No shell involved.
                const out = await host.exec(['upower', '-i', DEVICE]);
                if (!alive)
                    return;
                reading = out.status === 0 ? parseUpower(out.stdout) : null;
            } catch (e) {
                host.log('could not run upower:', e.message);
                reading = null;
            }
            if (alive)
                show();
        };

        host.onTheme(paint);
        show();
        load();

        return {
            actor: box,
            refresh() {
                load();
            },
            destroy() {
                alive = false;
            },
        };
    },
};
```
## Line by line

**`host.exec(['upower', '-i', DEVICE])`.** It runs a program and **waits for its answer without blocking** (thanks to `await`). Most important: **the command is a list**, not a text. The first element is the program; the next ones are its arguments, one per element. Compare:

| Bad (with a shell) | Good (with a list) |
|---|---|
| `"upower -i " + name` | `['upower', '-i', name]` |

Why? A shell<!--[[shell|shell]]--> interprets special characters (`;`, `|`, `$()`…). If `name` came from a user setting and contained `; rm -rf ~`, the shell would run it. With a list, each element reaches the program **as it is**, as data, without being interpreted. That is why `host.exec` only accepts lists.

**The result.** `host.exec` gives you `{ status, stdout, stderr }`:

* `status`: the exit code. **0 means "all went well"**; any other number means "something went wrong".
* `stdout`: what the program wrote as its result (the text above).
* `stderr`: its [error](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20error%20or%20exception%20is%20in%20programming%20and%20how%20to%20read%20an%20error%20message%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[error|error]]--> messages.

And if the program takes more than 10 seconds, the host kills it and `host.exec` fails with an error; hence the `try/catch`.

**`parseUpower(text)`.** It pulls the two values out of the text with regular expressions<!--[[regex|regular expressions]]-->:

* `/^\s*percentage:\s*([\d.,]+)\s*%/m` means: "at the start of a line (`^`, and `m` = line by line), some spaces (`\s*`), the word `percentage:`, more spaces, **a group of digits, dots or commas** (`([\d.,]+)`, which is captured), spaces and a `%`".
* `percent[1]` is what was captured: `"85"`. We swap a possible decimal comma for a dot and round.
* If it does not find the line (no battery, for example on a desktop PC), it returns `null`.

We use nothing from the system language to detect the words: even if `upower` translates other lines, `percentage:` and `state:` are the ones the widget reads.

**The bar.** There is no "bar component": it is two rectangles (`St.Widget`) 8 high, one after the other inside a horizontal box. The filled one is `120 * percentage / 100` [pixels](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20pixel%20is%20and%20what%20logical%20pixels%20are%20compared%20with%20physical%20ones%20on%20HiDPI%20screens.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[pixel|pixels]]--> wide and the empty one is the rest. `empty.opacity = 70` makes it faint (0 invisible, 255 solid). All the colour comes from the [theme](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20theme%20%28light%2C%20dark%2C%20accent%20colour%29%20is%20and%20why%20a%20program%20should%20respect%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[theme|theme]]-->; it only turns red (`#ff453a`) at 20 % or less if it is not charging, **and the text says it too**: never give information through colour alone (some people cannot tell colours apart).

**`if (!host.exec)`.** Without the permission, `host.exec` does not exist: we show "Allow running programs…". The widget does not break.

**`let alive`.** As in the previous example: if the widget is destroyed while the program runs, the late result touches nothing.

## What you should see

**The first time:** "Allow running programs in Edit Widget…". Accept with **Allow** in "Edit Widget…" or with the [terminal](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20terminal%20or%20command%20line%20is%20on%20Linux%20and%20how%20to%20start%20using%20it%20without%20fear.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[terminal|terminal]]-->:

```sh
pulsar-widget grant org.example.battery
```
It shows you `[HIGH  ] Run the program upower   (exec:upower)` (high risk) and asks whether you want to grant it. **You will see this on your desktop** (text sketch):

```
┌──────────────────────┐
│         85%          │
│  ████████████░░░░    │   the bar: filled part and faint part
│      On battery      │
└──────────────────────┘
```

On a computer without a battery you will see `—` and "No battery data".

## Try changing…

1. Change `refreshInterval` to 300 instead of 60. Does it matter? A battery moves slowly.
2. Change the red threshold (`<= 20`) to `<= 30`.
3. Also show the time remaining: find the `time to empty` line in the output of `upower -i …` and read it with another regular expression. Careful: that text does depend on your system language; a real widget should be cautious and not rely on it.
4. Change `'upower'` to `'/usr/bin/upower'` in the code: it works the same only if you declare `exec:/usr/bin/upower` (or `exec:upower`: the host compares by name or by absolute path).

## Typical mistakes

* `host.exec: xxx is not in this widget's exec permissions`: the program in `argv[0]` does not match what you declared.
* `host.exec: upower timed out after 10 s`: the program does not respond. There is always a time limit.
* Passing a whole sentence as the program (`host.exec(['upower -i x'])`): there is no program called that. Split the arguments.
* Trusting that the program **exists**: not every computer has it. In a system package, `upower` would go as an optional [dependency](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20dependency%20is%20in%20software%20and%20the%20difference%20between%20a%20required%20and%20an%20optional%20one.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[dependency|dependency]]-->.

Next: [Example 7, several sizes](07-sizes.md).
