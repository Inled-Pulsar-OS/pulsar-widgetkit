# 3. Learn by building

Eight small [widgets](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widgets]]-->, from easiest to hardest. Each one adds **one new idea** and reuses what you already know. They are all real folders in the [repository](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20git%20repository%20is%20and%20what%20it%20is%20for%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[repository|repository]]-->, inside `examples/`, and a script (`examples/check.sh`) checks them, so they **work**.

| # | Widget | New idea | [Permissions](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20permission%20is%20in%20an%20app%20or%20plugin%20and%20what%20declaring%20permissions%20and%20asking%20for%20consent%20means.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[permission|Permissions]]--> |
|---|---|---|---|
| 1 | [Simple clock](01-clock.md) | an [actor](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20actor%20is%20in%20Clutter%20and%20GNOME%20Shell%2C%20with%20a%20Lego-bricks%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[actor|actor]]--> that updates itself | none |
| 2 | [Greeting](02-greeting.md) | deciding with `if`, [translatable](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20how%20a%20program%27s%20texts%20are%20translated%20with%20language%20files%20and%20keys%2C%20with%20a%20JSON%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[translation|translatable]]--> text with `host.tr` | none |
| 3 | [Days together](03-counter.md) | saving data with `host.storage` | none |
| 4 | [Countdown](04-countdown.md) | configurable [settings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20app%27s%20settings%20or%20preferences%20are%20and%20how%20they%20are%20declared%20declaratively.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[settings|settings]]--> with `host.settings` | none |
| 5 | [Temperature](05-temperature.md) | asking the [internet](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20network%20or%20the%20internet%20is%20in%20simple%20terms%20and%20how%20a%20program%20asks%20a%20server%20for%20data.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[network|internet]]--> for data with `host.http` | `network:api.open-meteo.com` |
| 6 | [Battery](06-battery.md) | running a program with `host.exec` | `exec:upower` |
| 7 | [Adaptive card](07-sizes.md) | several sizes and `onResize` | none |
| 8 | [Today](08-locale.md) | languages, dates and [plurals](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20how%20plurals%20are%20handled%20in%20software%20translation%20and%20why%20some%20languages%20have%20more%20than%20two%20forms.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[plural|plurals]]--> | none |

## How to try an example

The files are in `examples/org.example.<name>/` in the [WidgetKit](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20widget%20toolkit%20is%20%28Pulsar%20OS%20WidgetKit%29%20and%20what%20problem%20it%20solves.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widgetkit|WidgetKit]]--> repository. You have two ways:

**Way A, typing it yourself (the one that teaches most).** Create the folder and the files by copying the code from each page. That way you read every line.

```sh
mkdir -p org.example.clock/locale
# create org.example.clock/widget.json and org.example.clock/widget.js with the contents of the page
pulsar-widget validate -W org.example.clock
pulsar-widget link org.example.clock
pulsar-widget enable org.example.clock
```

**Way B, using the folder from the repository.** If you have cloned the repository:

```sh
pulsar-widget validate -W examples/org.example.clock
pulsar-widget link examples/org.example.clock
pulsar-widget enable org.example.clock
```
To remove an example when you are done: `pulsar-widget disable org.example.clock` and `pulsar-widget unlink org.example.clock`.

## How we know they work

The script `examples/check.sh` does this for all eight, without opening your [desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]-->:

1. `pulsar-widget validate -W` (the only [exception](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20error%20or%20exception%20is%20in%20programming%20and%20how%20to%20read%20an%20error%20message%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[error|exception]]--> is the battery, which warns that it runs a program: that is true, and it is what it does);
2. packs them, verifies them and installs them into a temporary folder;
3. [tests](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20automated%20%28unit%29%20test%20is%20in%20programming%20and%20why%20people%20write%20them.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[unit-test|tests]]--> their logic with `gjs` (dates, reading data, error messages, languages) and runs them through the real [host](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|host]]--> code when it finds it;
4. checks that the code on these pages is **identical** to the code in the files.

What it **cannot** test is the look: how things are drawn with [Clutter](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20Clutter%20is%20in%20GNOME%20and%20what%20it%20does%2C%20explained%20to%20a%20beginner.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[clutter|Clutter]]--> on the desktop. You see that yourself; on each page we tell you what should appear ("You will see this on your desktop").

## Rules of the game

* Text the user will see goes in `locale/<language>.json` or as `{ "es": …, "en": … }`, not written straight into the code.
* Colours come from `host.theme`, not from your imagination.
* No fast [timers](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20timer%20is%20in%20programming%20and%20the%20difference%20between%20a%20repeating%20one%20and%20a%20one-shot%20one.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[timer|timers]]-->: the system already calls you when it is time (`refreshInterval`).
* If something can fail (internet, a program), the widget should say so calmly instead of breaking.

Start with the [Clock](01-clock.md).
