# Example 7: Adaptive card (several sizes)

**Goal.** A single [widget](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widget]]--> that shows only the time when the card is small, time and date when it is wide, and time, date and week when it is tall. The user picks the size.

**New concepts:** `sizes` in the [manifest](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20JSON%20manifest%20is%20and%20what%20it%20is%20for%20in%20an%20application%20or%20plugin.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[manifest|manifest]]-->, [onResize](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20it%20means%20to%20respond%20to%20a%20window%20or%20card%20being%20resized%20in%20an%20interface%2C%20with%20an%20adaptive%20layout%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[resize|onResize]]-->, showing and hiding pieces instead of rebuilding, changing the orientation of a box, differences between `desktop` and `nc`.

**Folder:** `examples/org.example.sizes/`. **[Permissions](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20permission%20is%20in%20an%20app%20or%20plugin%20and%20what%20declaring%20permissions%20and%20asking%20for%20consent%20means.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[permission|Permissions]]-->:** none.

## The card: `widget.json`

<!-- file: examples/org.example.sizes/widget.json -->
```json
{
  "apiVersion": 2,
  "id": "org.example.sizes",
  "name": { "en": "Adaptive card", "es": "Tarjeta adaptable" },
  "description": {
    "en": "Shows more or less information depending on the size you pick in Edit Widget.",
    "es": "Muestra más o menos información según el tamaño que elijas en Editar widget."
  },
  "version": "1.0.0",
  "author": "Inled Group",
  "license": "CC0-1.0",
  "entry": "widget.js",
  "hosts": {
    "desktop": { "size": [160, 160], "sizes": [[160, 160], [280, 150], [280, 280]] },
    "nc": { "size": "full" }
  },
  "category": "clock",
  "refreshInterval": 30,
  "permissions": []
}
```
* `"size": [160, 160]` is the size it starts with.
* `"sizes": [[160, 160], [280, 150], [280, 280]]` are the options the user chooses from in "Edit Widget…" (up to 6). Small square, wide, and big square.
* The user **cannot** drag the edge for a free size: they only choose among the ones you declare.
* In the Notification Centre the size is `"full"` (301 x 146: full width), which falls into the "wide" layout.

## The texts

<!-- file: examples/org.example.sizes/locale/es.json -->
```json
{ "week": "Semana" }
```
<!-- file: examples/org.example.sizes/locale/en.json -->
```json
{ "week": "Week" }
```
## The code: `widget.js`

<!-- file: examples/org.example.sizes/widget.js -->
```js
// Example 7: one widget, several sizes. Guide: docs/es/projects/07-sizes.md
import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import St from 'gi://St';

// Which layout fits a card of width x height pixels?
//   'small' : only the time        'wide'  : time and date side by side        'tall' : time, date and week
export function layoutFor(width, height) {
    if (height >= 240)
        return 'tall';
    if (width >= 240 && height < 200)
        return 'wide';
    return 'small';
}

export default {
    create(host) {
        const box = new St.BoxLayout({
            x_expand: true,
            y_expand: true,
            x_align: Clutter.ActorAlign.CENTER,
            y_align: Clutter.ActorAlign.CENTER,
        });
        const time = new St.Label({y_align: Clutter.ActorAlign.CENTER});
        const date = new St.Label({y_align: Clutter.ActorAlign.CENTER});
        const week = new St.Label({y_align: Clutter.ActorAlign.CENTER});
        box.add_child(time);
        box.add_child(date);
        box.add_child(week);

        // Build the layout ONCE and only show/hide pieces afterwards: cheaper than rebuilding actors.
        const arrange = () => {
            const layout = layoutFor(host.size[0], host.size[1]);
            const vertical = layout !== 'wide';
            box.orientation = vertical ? Clutter.Orientation.VERTICAL : Clutter.Orientation.HORIZONTAL;
            date.visible = layout !== 'small';
            week.visible = layout === 'tall';
            const fg = host.theme.foreground;
            const gap = vertical ? 'spacing: 6px;' : 'spacing: 18px;';
            box.style = gap;
            time.style = `color: ${fg}; font-size: ${layout === 'small' ? 34 : 46}px; font-weight: 700;`;
            date.style = `color: ${fg}; font-size: 16px;`;
            week.style = `color: ${fg}; font-size: 13px;`;
            time.x_align = date.x_align = week.x_align = vertical ? Clutter.ActorAlign.CENTER : Clutter.ActorAlign.START;
        };

        const update = () => {
            const now = GLib.DateTime.new_now_local();
            time.text = now.format('%H:%M');
            date.text = now.format('%d/%m/%Y');
            week.text = `${host.tr('week', 'Week')} ${now.get_week_of_year()}`;
            box.accessible_name = `${time.text}, ${date.text}`;
        };

        // The host calls onResize with the new [width, height] when the user picks another size.
        host.onResize(arrange);
        host.onTheme(arrange);
        arrange();
        update();

        return {actor: box, refresh: update};
    },
};
```
## Line by line

**`layoutFor(width, height)`.** The design decision, isolated and testable: given a width and a height, it returns `'small'`, `'wide'` or `'tall'`. With the manifest's sizes: 160 x 160 → small; 280 x 150 → wide; 280 x 280 → tall (`height >= 240`). And the two from the Notification Centre: 146 x 146 → small; 301 x 146 → wide. One detail that matters: **do not look at `host.kind`** to decide; look at the **size**. That way, if tomorrow another place is added, your widget already knows how to adapt.

**`host.size`.** The [width, height] available right now. It is "live": if you read it again after a change, it brings the new value.

**Build once, show and hide afterwards.** The three [labels](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20text%20label%20is%20in%20a%20graphical%20interface%20and%20how%20you%20change%20its%20text.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[label|labels]]--> are created **only once**. `arrange()` just changes properties:

* `date.visible = layout !== 'small'` shows or hides the date;
* `week.visible = layout === 'tall'` does the same with the week;
* `box.orientation = …` switches the box from column to row.

Tearing down and rebuilding [actors](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20actor%20is%20in%20Clutter%20and%20GNOME%20Shell%2C%20with%20a%20Lego-bricks%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[actor|actors]]--> on every change is slower and leaves rubbish behind. Changing properties is cheap.

**`host.onResize(arrange)`.** The [host](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|host]]--> calls `arrange` with the new size when the user picks another one in "Edit Widget…". Without this line, the widget would keep the old layout in the new card.

**`x_align = START` when horizontal.** In the wide layout the pieces go in a row, aligned to the start. We use `START`/`END` and not "left"/"right": in languages read from right to left, "start" is the right. More in [Languages](../concepts/localisation.md).

## What you should see

**You will see this on your [desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]-->.** In "Edit Widget…" there are three sizes. Text sketches:

```
 small 160x160        wide 280x150                  tall 280x280
 ┌──────────┐   ┌───────────────────────┐   ┌───────────────┐
 │  09:05   │   │ 09:05    27/12/2026   │   │     09:05     │
 └──────────┘   └───────────────────────┘   │  27/12/2026   │
                                            │    Week 52    │
                                            └───────────────┘
```

When you change size, the widget rearranges itself at once.

## Try changing…

1. Add `[200, 200]` to `sizes` and make `layoutFor` treat it as `'small'` or `'tall'`. Where do you put the limit?
2. Make the tall layout show an even bigger clock.
3. Add the name of the day of the week (`now.format('%A')`) only in the `'tall'` layout.
4. Put the widget in the Notification Centre with `pulsar-widget enable org.example.sizes --host nc` and check which of the three layouts shows up (the `'wide'` one, at 301 x 146).

## Typical mistakes

* The card does not change when you choose a size: `host.onResize` is missing or `sizes` has only one element (you need more than one for the selector to appear).
* The text is cut off in the small one: compute the `font-size` values from `host.size`, not from fixed numbers (the clock in example 1 does it).
* You use `host.size` only in `create` and not on change: it falls out of date.

Next: [Example 8, several languages](08-locale.md).
