# The life cycle of a widget

The **life cycle** is the story of a [widget](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widget]]--> from the moment it appears until it disappears. Understanding it avoids half of all [bugs](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20software%20bug%20is%2C%20why%20it%20is%20called%20that%20and%20how%20you%20find%20and%20fix%20it%20%28debugging%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[bug|bugs]]-->.

## The story, in five scenes

```
        ┌──────────────┐
        │ 1. The host   │   reads widget.json and validates it
        │    finds you  │   (if something is wrong: skipped and noted in the log)
        └──────┬───────┘
               ▼
        ┌──────────────┐
        │ 2. create()   │   called ONCE; you build actors and subscribe
        └──────┬───────┘
               ▼
        ┌──────────────┐
        │ 3. refresh()  │   called once at the start and then every
        │               │   refreshInterval seconds (plus notices)
        └──────┬───────┘
               ▼
        ┌──────────────┐
        │ 4. Notices    │   onTheme, onResize, settings.onChange,
        │               │   timers: the host calls you when something happens
        └──────┬───────┘
               ▼
        ┌──────────────┐
        │ 5. destroy()  │   once, on removal, reload or logout
        └──────────────┘
```

(And a sixth scene if your code fails again and again: the [host](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|host]]--> switches you off. More below.)

## Scene by scene

**1. Discovery.** The host looks in two folders: `/usr/share/pulsar-widgets/` (widgets installed by the system) and `~/.local/share/pulsar-widgets/` (yours). It reads every `widget.json` and [validates](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20it%20means%20to%20validate%20a%20configuration%20file%20and%20why%20it%20is%20useful%20before%20running%20a%20program.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[validate|validates]]--> it. If the folder name is not the id, or `widget.js` is missing, or the [manifest](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20JSON%20manifest%20is%20and%20what%20it%20is%20for%20in%20an%20application%20or%20plugin.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[manifest|manifest]]--> is wrong, that widget is **skipped** and the reason goes to the [log](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20log%20is%20in%20programming%20and%20how%20it%20is%20used%20to%20find%20errors.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[log|log]]-->: `[WidgetKit] <path>: <reason>`.

**2. `create(host)`.** This is the entry point. It is called **once for each place** where the widget lives: if you have it on the [desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]--> and in the Notification Centre, those are **two independent instances**, each with its own `create`. It must:

* build the [actors](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20actor%20is%20in%20Clutter%20and%20GNOME%20Shell%2C%20with%20a%20Lego-bricks%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[actor|actors]]--> and return `{ actor, refresh?, destroy? }`;
* do it **synchronously** (it cannot be `async`): the host waits for the result;
* be **fast**: the host logs a warning if it takes more than 250 ms;
* not do heavy work or [requests](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20HTTP%20GET%20request%20is%20and%20what%20the%20response%20contains%20%28status%20code%2C%20body%29%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[http-request|requests]]-->: that goes in `refresh`.

If it throws an [error](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20error%20or%20exception%20is%20in%20programming%20and%20how%20to%20read%20an%20error%20message%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[error|error]]--> or returns no `actor`, the card shows its name with a ⚠.

**3. `refresh()`.** It is called at the start and then, at most, every `refreshInterval` seconds. The host "looks at the clock" every 5 seconds and calls whoever's turn it is; that is why a `refreshInterval` of 1 does not make you get called every second. With `0`, it is only called the first time, and if you want another one you use `host.requestRefresh()` (at most once per second). It must return quickly: anything slow goes without `await` and finishes on its own (examples 5 and 6).

**4. Notices.** Everything you register with `host.onTheme(cb)`, `host.onResize(cb)`, `host.settings.onChange(cb)`, and the [timers](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20timer%20is%20in%20programming%20and%20the%20difference%20between%20a%20repeating%20one%20and%20a%20one-shot%20one.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[timer|timers]]--> `host.timer`/`host.after`. The host calls them when the thing happens. You do not have to watch anything.

**5. `destroy()`.** Exactly once. When the widget is removed, reloaded (because you saved a change) or the session closes. Here you **release what you created yourself**: you remove listeners (`off()`), close what you opened. The host already cleans up for you the timers created with `host.timer`/`host.after`, the listeners of `host.settings.onChange` and the requests in progress of `host.http`/`host.exec`; but your own state [variables](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20variable%20is%20in%20programming%20and%20the%20difference%20between%20let%20and%20const%20in%20JavaScript.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[variable|variables]]--> like `alive = false` are for you to set.

## And if my code fails?

An exception inside `refresh`, a timer or a notice **does not bring down the desktop**: the host catches it and writes it to the log. If it fails **three times in a row**, it destroys the instance and the card shows the ⚠ warning. Saving a change to the file reloads it.

And two things the host **cannot** fix:

* an **infinite loop** (`while (true) {}`): it freezes the whole desktop;
* a call that **blocks** (waiting for a program without `await`, reading something slow synchronously): it freezes the desktop for as long as it lasts.

Any [callback](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20callback%20is%20in%20JavaScript%2C%20with%20an%20everyday%20analogy%20and%20a%20very%20simple%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[callback|callback]]--> that takes more than 50 ms is noted in the log as a warning (only the first 3 times per widget, so the log does not fill up): these are the symptoms that you are about to make the desktop stutter.

## A cheat sheet

| I want to… | I do it in… |
|---|---|
| build the interface | `create` |
| write data that changes over time | `refresh` |
| react to a change of [theme](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20theme%20%28light%2C%20dark%2C%20accent%20colour%29%20is%20and%20why%20a%20program%20should%20respect%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[theme|theme]]-->, size or setting | the matching notice |
| switch off what I opened | `destroy` |
| ask the [internet](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20network%20or%20the%20internet%20is%20in%20simple%20terms%20and%20how%20a%20program%20asks%20a%20server%20for%20data.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[network|internet]]--> for data or run a program | `refresh` (without blocking) |

## What the specification says

The numbers (250 ms, 50 ms, 3 failures, 8 timers) are in the [specification v2, section 5](../../spec-v2.md#5-entry-module-and-lifecycle) and in the [host API reference](../../host-api.md#lifecycle).

Next: [The host object](host.md).
