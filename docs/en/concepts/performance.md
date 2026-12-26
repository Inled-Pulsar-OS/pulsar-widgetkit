# Performance: why a widget must be light

## The problem: you live inside the desktop

Your code does not run in its own program: it runs **inside [GNOME Shell](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20GNOME%20Shell%20is%20on%20Linux%2C%20what%20it%20draws%20and%20what%20it%20means%20that%20a%20widget%20runs%20inside%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[gnome-shell|GNOME Shell]]-->**, which at the same time draws all the windows, animates the mouse and listens to the keyboard. And it does so in **a single thread** of execution: one queue of tasks, where everybody waits for their turn. This is the [main loop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20main%20loop%20%28event%20loop%29%20is%20in%20a%20graphical%20app%20and%20why%20you%20must%20not%20block%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[main-loop|main loop]]-->.

An analogy: the [desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]--> is **a kitchen with a single cook**. Every task your [widget](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widget]]--> asks for is one more dish. A quick dish is not even noticed. But if you ask for something slow (waiting for a parcel to arrive by post, staring at the oven) **all the other dishes wait**: windows stop moving, the mouse jumps.

That is why there is one rule: **your code must never make the cook wait.**

## Time budget

At 60 frames per second, the desktop has about **16 milliseconds** for each frame. The [host](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|host]]--> warns you in the [log](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20log%20is%20in%20programming%20and%20how%20it%20is%20used%20to%20find%20errors.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[log|log]]--> if you go over:

* `create()` above **250 ms**.
* Any [callback](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20callback%20is%20in%20JavaScript%2C%20with%20an%20everyday%20analogy%20and%20a%20very%20simple%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[callback|callback]]--> ([refresh](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20periodically%20refreshing%20a%20widget%27s%20data%20means%20and%20how%20often%20it%20makes%20sense%20to%20do%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[refresh|refresh]]-->, [timer](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20timer%20is%20in%20programming%20and%20the%20difference%20between%20a%20repeating%20one%20and%20a%20one-shot%20one.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[timer|timer]]-->, notice) above **50 ms**.

And remember that Pulsar's reference computer is a 2014 MacBook Air: two cores, shared memory, nothing to spare. If your widget does well there, it does well everywhere.

## The five rules

### 1. No timers that beat non-stop

Waking the processor every few seconds costs energy and time. Three options, from best to worst:

1. **[Events](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20event%20is%20in%20programming%20and%20how%20a%20program%20reacts%20to%20one%2C%20with%20an%20everyday%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[event|Events]]-->**: `host.onTheme`, `host.onResize`, `host.settings.onChange`. The host tells you when something happens: you spend nothing while waiting.
2. **A big `refreshInterval`**: 15 seconds or more, unless the data is really live. A minutes clock: 15 or 30. A temperature: 600 or 900. A day counter: 600.
3. **`host.timer(seconds, fn)`**: a timer of your own, 1 second at least and 8 at most per widget. Use it only if you really need it.

**Avoid** continuous animations (`Clutter.Timeline`, `add_tick_callback`, `ease()` in a loop): `pulsar-widget validate` warns you if you use them.

The key question before lowering `refreshInterval`: *how much does an old time show?* A minutes clock showing 09:05 for 15 seconds too long is noticed by almost nobody. A clock with seconds needs a timer per second; the card is an information window, not a stopwatch: think about whether you really need it.

*(If you want minute precision without the cost, one technique: work out how many seconds are left until the next minute and ask for a single `host.after(those_seconds, …)`, which schedules itself again. It is an idea to build on; the examples use `refreshInterval`, which is simpler.)*

### 2. In `create`, only build

`create` should take milliseconds. Build the [actors](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20actor%20is%20in%20Clutter%20and%20GNOME%20Shell%2C%20with%20a%20Lego-bricks%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[actor|actors]]--> and return. No reading big files or asking the [internet](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20network%20or%20the%20internet%20is%20in%20simple%20terms%20and%20how%20a%20program%20asks%20a%20server%20for%20data.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[network|internet]]--> for things there: that goes in `refresh`.

### 3. Do not wait for slow things: use async

Slow things (network, programs, files) are requested with **`await`** or with `_async` [functions](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20function%20is%20in%20programming%2C%20with%20a%20cooking-recipe%20analogy%20and%20a%20JavaScript%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[function|functions]]-->: that way the cook keeps serving while it arrives. `host.http` and `host.exec` already are. What you must **never** use:

* `GLib.spawn_command_line_sync`, `communicate_utf8()` (synchronous), `wait(null)`: they wait *by blocking*. `validate` flags them.
* A `while` that waits for something to change.

And remember: in `refresh`, **do not `await` long things**; start the task and return (as in examples 5 and 6).

### 4. Few actors, and reused

A tree of dozens of actors is fine; of hundreds, not. When something changes, **change the property** (`label.text = …`), do not destroy and create again (example 7).

### 5. Little on disk

`host.storage` and [settings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20app%27s%20settings%20or%20preferences%20are%20and%20how%20they%20are%20declared%20declaratively.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[settings|settings]]--> are written to disk: keep them small and do not change them every second.

## Tricks to stay within budget

* **Avoid repeating [requests](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20HTTP%20GET%20request%20is%20and%20what%20the%20response%20contains%20%28status%20code%2C%20body%29%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[http-request|requests]]-->**: if a request is still on its way (`busy`), do not start another.
* **Cache**: if your data does not change more often than every 15 minutes, ask for it every 15 minutes.
* **Stop working when nobody is looking**: `refreshInterval: 0` + `host.requestRefresh()` only when there is something new.
* **Measure**: open the log and look for "took … ms" warnings.

## What happens if you go over

* Going over 50 ms now and then: a warning in the log.
* Failing three times in a row: the widget is disabled.
* An infinite loop or a blocking call: **the desktop freezes** until it ends; it is the only thing the host cannot fix. If it happens while testing, switch to a text console (on most [Linux](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20Linux%20and%20a%20Linux%20distribution%20are%2C%20for%20someone%20who%20has%20only%20used%20Windows%20or%20macOS.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[linux|Linux]]--> systems, `Ctrl+Alt+F3`), log in, remove the widget with `pulsar-widget unlink <id>` (or `remove`) and restart your graphical session.

## Summary in one sentence

> Build fast, update little, do not wait by blocking and let the system tell you.

Reference: [host-api.md, Performance](../../host-api.md#performance). Next: [Accessibility](accessibility.md).
