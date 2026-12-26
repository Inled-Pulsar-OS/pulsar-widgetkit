# Example 1: Simple clock

**Goal.** The current time in big letters. It is the smallest [widget](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widget]]--> that makes sense.

**New concepts:** [actor](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20actor%20is%20in%20Clutter%20and%20GNOME%20Shell%2C%20with%20a%20Lego-bricks%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[actor|actor]]-->, [label](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20text%20label%20is%20in%20a%20graphical%20interface%20and%20how%20you%20change%20its%20text.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[label|label]]-->, [refresh](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20periodically%20refreshing%20a%20widget%27s%20data%20means%20and%20how%20often%20it%20makes%20sense%20to%20do%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[refresh|refresh]]-->, [pure function](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20function%20is%20in%20programming%2C%20with%20a%20cooking-recipe%20analogy%20and%20a%20JavaScript%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[function|pure function]]-->, [theme](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20theme%20%28light%2C%20dark%2C%20accent%20colour%29%20is%20and%20why%20a%20program%20should%20respect%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[theme|theme]]-->.

**Folder:** `examples/org.example.clock/`. **[Permissions](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20permission%20is%20in%20an%20app%20or%20plugin%20and%20what%20declaring%20permissions%20and%20asking%20for%20consent%20means.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[permission|Permissions]]-->:** none.

## The card: `widget.json`

<!-- file: examples/org.example.clock/widget.json -->
```json
{
  "apiVersion": 2,
  "id": "org.example.clock",
  "name": { "en": "Simple clock", "es": "Reloj sencillo" },
  "description": {
    "en": "The time in big letters. Your first widget that does something.",
    "es": "La hora en letras grandes. Tu primer widget que hace algo."
  },
  "version": "1.0.0",
  "author": "Inled Group",
  "license": "CC0-1.0",
  "entry": "widget.js",
  "hosts": {
    "desktop": { "size": [200, 140] },
    "nc": { "size": "half" }
  },
  "category": "clock",
  "refreshInterval": 15,
  "permissions": []
}
```
You saw all of these fields in [step 2](../02-first-widget.md). The only thing to decide is `"refreshInterval": 15`: every 15 seconds the system will ask your code to rewrite the time. A clock that shows minutes does not need more. With 15, the minute change can show up **about 15 to 20 seconds late at most** (the host checks the clock every 5 s); that is the price of not wasting battery (in [Performance](../concepts/performance.md) you will see how to fine-tune it).

## The code: `widget.js`

<!-- file: examples/org.example.clock/widget.js -->
```js
// Example 1: a simple clock. Guide: docs/es/projects/01-clock.md (English: docs/en/projects/01-clock.md)
import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import St from 'gi://St';

// A "pure" function: same input, same output, it touches nothing else. That makes it easy to test.
export function timeText(now) {
    return now.format('%H:%M');             // 09:05, 18:30...
}

export default {
    create(host) {
        // The actor: a text label centred in the card.
        const label = new St.Label({
            x_expand: true,
            y_expand: true,
            x_align: Clutter.ActorAlign.CENTER,
            y_align: Clutter.ActorAlign.CENTER,
        });

        // Colour and size. The host gives us the colours: never hard-code them.
        const paint = () => {
            const side = Math.min(host.size[0], host.size[1]);
            label.style = `color: ${host.theme.foreground}; font-size: ${Math.round(side / 3)}px; font-weight: 700;`;
        };

        // Write the current time into the label.
        const update = () => {
            label.text = timeText(GLib.DateTime.new_now_local());
        };

        host.onTheme(paint);                // light/dark changed: repaint
        host.onResize(paint);               // the card changed size: repaint
        paint();
        update();

        return {
            actor: label,                   // what the host puts inside the card
            refresh: update,                // the host calls this every `refreshInterval` seconds
        };
    },
};
```
## Line by line

**The first three lines (`import …`).** The same as in step 2: you bring in `Clutter` (drawing), `GLib` (dates) and `St` (visual elements).

**`export function timeText(now)`.** A named function<!--[[function|function]]-->: it receives a date (`now`) and returns a text. The word `export` makes it visible from outside the file: the [host](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|host]]--> does not need it, we use it in the [tests](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20automated%20%28unit%29%20test%20is%20in%20programming%20and%20why%20people%20write%20them.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[unit-test|tests]]-->. `now.format('%H:%M')` writes the time with 2 digits for the hour and 2 for the minutes (`09:05`).

It is a *[pure](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20pure%20function%20is%20in%20programming%20and%20why%20it%20is%20easy%20to%20test.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[pure-function|pure]]-->* function: with the same input it always gives the same output and it touches nothing else. That is why it can be tested with a fake clock: `timeText(9:05)` must give `09:05`. Whenever you can, pull logic out of the drawing code like this.

**`const label = new St.Label({…})`.** You create the widget's only actor<!--[[actor|actor]]-->: a text label. The four properties tell it "take up all the room" (`x_expand`, `y_expand`) and "centre yourself" (`x_align`, `y_align`).

**`const paint = () => {…}`.** An [arrow function](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20arrow%20function%20is%20in%20JavaScript%20and%20how%20it%20differs%20from%20a%20normal%20function.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[arrow-function|arrow function]]--> that [styles](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20CSS%20is%20and%20how%20to%20write%20a%20simple%20rule%20%28color%2C%20font-size%29%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[css-style|styles]]--> the label:

* `Math.min(host.size[0], host.size[1])` takes the smaller of width and height (on a 200 x 140 card, 140);
* `side / 3` is a third of that: letters of about 47 [pixels](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20pixel%20is%20and%20what%20logical%20pixels%20are%20compared%20with%20physical%20ones%20on%20HiDPI%20screens.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[pixel|pixels]]-->;
* `host.theme.foreground` is the text colour the [desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]--> wants right now (white in [dark mode](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20dark%20mode%20is%20and%20why%20apps%20should%20adapt%20to%20the%20light%20or%20dark%20theme.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[dark-mode|dark mode]]-->, almost black in light mode). **Never write `white` by hand**: in light mode you would not see it.

**`const update = () => {…}`.** It writes the current time: `GLib.DateTime.new_now_local()` is "now"; `timeText(…)` turns it into text; `label.text = …` puts it in the label.

**`host.onTheme(paint); host.onResize(paint);`.** "When the theme or the card size changes, call `paint` again". You pass the function **without parentheses**: you do not run it now, you hand it over so the host calls it later. That is a [callback](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20callback%20is%20in%20JavaScript%2C%20with%20an%20everyday%20analogy%20and%20a%20very%20simple%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[callback|callback]]-->.

**`paint(); update();`.** A first manual pass, so the card does not start empty.

**`return { actor: label, refresh: update };`.** You return what the host needs: the actor (what to put in the card) and the `refresh` function (what to run every `refreshInterval` seconds).

## What you should see

**You will see this on your desktop** (text sketch, not a screenshot):

```
┌──────────────────┐
│      09:05       │
└──────────────────┘
```

If you change the system clock or wait a minute, the time updates by itself (with the delay of up to ~15 seconds we mentioned). If you put it in the Notification Centre (`pulsar-widget enable org.example.clock --host nc`), the letters are smaller because the card is 146 x 146.

## Try changing…

1. The format: `'%H:%M'` to `'%I:%M %p'` (12-hour clock with AM/PM). [Validate](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20it%20means%20to%20validate%20a%20configuration%20file%20and%20why%20it%20is%20useful%20before%20running%20a%20program.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[validate|Validate]]--> and save.
2. The size: `side / 3` to `side / 2`. Does it still fit?
3. Add seconds with `'%H:%M:%S'`. Do they update every second? **No**: only every 15. That is on purpose: the card is not a stopwatch. If you really need seconds, the host only checks every 5 s, so lowering `refreshInterval` will not help: use a [timer](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20timer%20is%20in%20programming%20and%20the%20difference%20between%20a%20repeating%20one%20and%20a%20one-shot%20one.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[timer|timer]]--> (see [Performance](../concepts/performance.md)).
4. Add `"sizes": [[200, 140], [300, 200]]` inside `desktop` in `widget.json`, choose the big one in "Edit Widget…" and check that the letters grow (`host.onResize` does that). Remove that line from `widget.js` and compare.

## Typical mistakes

* [SyntaxError](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20SyntaxError%20is%20in%20JavaScript%20and%20how%20to%20find%20a%20missing%20bracket%20or%20brace.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[syntax-error|SyntaxError]]--> in the [log](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20log%20is%20in%20programming%20and%20how%20it%20is%20used%20to%20find%20errors.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[log|log]]-->: you are missing a brace or a parenthesis. Look at the line number.
* The time shows up white on a light background: you put a colour in by hand instead of `host.theme.foreground`.
* `validate` says the folder is not called like the id: rename it.

Next: [Example 2, the greeting](02-greeting.md).
