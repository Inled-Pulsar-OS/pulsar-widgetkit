# 1. Start here: what is a Pulsar widget

## The idea in one sentence

A [widget](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widget]]--> is a small card on your [desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]--> that shows something alive: the time, the weather, the battery, the days left until your holidays. Like a sticky note that updates itself.

A Pulsar widget is written with **[WidgetKit](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20widget%20toolkit%20is%20%28Pulsar%20OS%20WidgetKit%29%20and%20what%20problem%20it%20solves.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widgetkit|WidgetKit]]-->**: the [Pulsar OS](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20Linux%20operating%20system%20with%20a%20GNOME%20desktop%20is%2C%20explained%20without%20jargon.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[pulsar-os|Pulsar OS]]--> system for creating widgets without touching the inside of the desktop.

## What it is made of

A widget is a **folder**. Inside, two important files:

```
org.example.clock/
├── widget.json     the sheet: its name, its size, which permissions it asks for
└── widget.js       the brain: the code that draws and updates the card
```

Think of a small shop. `widget.json` is the sign on the door: name, opening hours, what it sells. `widget.js` is the person serving inside. The sign does nothing by itself, but without it nobody knows what is in the shop.

It can also carry an icon (`icon.svg`), a [licence](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20software%20licence%20is%20and%20the%20differences%20between%20MIT%2C%20GPL%20and%20CC0%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[licence|licence]]--> (`LICENSE`) and [translations](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20how%20a%20program%27s%20texts%20are%20translated%20with%20language%20files%20and%20keys%2C%20with%20a%20JSON%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[translation|translations]]--> (`locale/es.json`, `locale/en.json`).

* `widget.json` is a [manifest](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20JSON%20manifest%20is%20and%20what%20it%20is%20for%20in%20an%20application%20or%20plugin.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[manifest|manifest]]--> written in [JSON](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20JSON%20format%20is%20and%20how%20it%20is%20written%2C%20for%20someone%20who%20has%20never%20programmed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[json|JSON]]-->: an ordered list of facts.
* `widget.js` is a [module](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20module%20is%20in%20JavaScript%20%28import%20and%20export%29%2C%20with%20a%20simple%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[module|module]]--> of [JavaScript](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20JavaScript%20is%20and%20what%20it%20is%20for%2C%20explained%20for%20someone%20who%20has%20never%20programmed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[javascript|JavaScript]]-->: the language used to program almost everything on the web, and also the GNOME desktop.

## Who does what

This is the most important thing to understand, so here is an analogy. A widget is a painting and the desktop is the wall.

| The widget does it (you) | The desktop does it (the [host](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|host]]-->) |
|---|---|
| What it draws inside: texts, bars, numbers | The frame of the card and the glass effect |
| When it updates its data | Where it sits, dragging it, its size |
| Which [settings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20app%27s%20settings%20or%20preferences%20are%20and%20how%20they%20are%20declared%20declaratively.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[settings|settings]]--> it offers | The settings window ("Edit Widget…") |
| Which [permissions](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20permission%20is%20in%20an%20app%20or%20plugin%20and%20what%20declaring%20permissions%20and%20asking%20for%20consent%20means.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[permission|permissions]]--> it needs | Asking the user whether to allow them |

You do not paint the background or the border. Only the content. That makes all widgets look good together.

## Where it lives

Your code runs **inside [GNOME Shell](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20GNOME%20Shell%20is%20on%20Linux%2C%20what%20it%20draws%20and%20what%20it%20means%20that%20a%20widget%20runs%20inside%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[gnome-shell|GNOME Shell]]-->**: the program that draws your whole desktop (top bar, windows, notifications). That is why a widget is a kind of small [extension](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20GNOME%20Shell%20extension%20is%20and%20how%20it%20is%20like%20a%20widget.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[extension|extension]]--> of the desktop.

This has a practical consequence: if your code gets "stuck" in a loop, **the whole desktop freezes**. That is why this course insists so much on writing light code (see [Performance](concepts/performance.md)).

A widget can appear in two places, and each one is called a *host*:

* `desktop`: on the desktop.
* `nc`: in the Notification Centre (the panel that opens from the top bar).

The widget declares in which hosts it wants to be and what size it has. (There is a third place, `cc`, the Control Centre, but it is not implemented yet.)

## What you will see

You will have to check it yourself on your desktop: we do not invent screenshots here. This is a **text sketch**, not a screenshot, of how the first example should look:

```
┌──────────────────┐
│                  │
│      09:05       │   (the current time, in big letters)
│                  │
└──────────────────┘
```

The eight examples in the guide:

| # | Widget | What it teaches | What you see |
|---|---|---|---|
| 1 | [Clock](projects/01-clock.md) | the minimum: a text that updates | the time |
| 2 | [Greeting](projects/02-greeting.md) | deciding with `if` and translatable texts | "Good morning" / "Good afternoon" |
| 3 | [Days together](projects/03-counter.md) | saving data that survives a restart | a number that grows |
| 4 | [Countdown](projects/04-countdown.md) | configurable settings | days until a date |
| 5 | [Temperature](projects/05-temperature.md) | talking to a web service (network permission) | degrees in your city |
| 6 | [Battery](projects/06-battery.md) | running a program (exec permission) | percentage and bar |
| 7 | [Adaptive card](projects/07-sizes.md) | several sizes | more or less information |
| 8 | [Today](projects/08-locale.md) | several languages | the date in your language |

## What "declaring a permission" means

If your widget needs to reach the outside (the [internet](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20network%20or%20the%20internet%20is%20in%20simple%20terms%20and%20how%20a%20program%20asks%20a%20server%20for%20data.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[network|internet]]-->, running a program, reading a file), it **declares** it in its sheet and the user **accepts** it. It is like a visitor form at a front desk: you say what you are going to do and the user signs. But careful: it is an **honest notice, not a lock**. A malicious widget could skip the form. We explain it properly in [Permissions and security](concepts/permissions.md); read it before installing widgets from strangers.

## What the whole journey looks like

```
widget folder  --pulsar-widget pack-->  .pulsarwidget file  --pulsar-widget install-->  your desktop
       |                                                                       ^
       +-------------- pulsar-widget link (while you develop) ----------------+
```

* While you develop, `link` makes your folder **look installed**, without copying it. You edit, save, and the widget reloads by itself.
* When you finish, `pack` puts everything into a single `.pulsarwidget` file (a compressed [archive](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20compressed%20archive%20%28zip%29%20is%20and%20why%20you%20bundle%20several%20files%20into%20one.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[archive|archive]]-->) that you can share.
* `install` installs it on another computer, checking that it is safe.

## Next step

Let us create a real one: [2. Your first widget](02-first-widget.md).
