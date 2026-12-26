# 7. Questions and common errors

If something does not work, it is almost always one of these. The most common first.

## First, look at the log

Almost everything that happens to a [widget](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widget]]--> is written down:

```sh
journalctl --user -b -o cat /usr/bin/gnome-shell | grep WidgetKit
```

Lines start with `[WidgetKit] <id>:`. If your code uses `host.log(...)`, it shows up there. And before anything else, [validate](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20it%20means%20to%20validate%20a%20configuration%20file%20and%20why%20it%20is%20useful%20before%20running%20a%20program.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[validate|validate]]-->:

```sh
pulsar-widget validate -W <folder>
```

## "The widget does not appear"

Check in this order:

1. **Is it installed?** `pulsar-widget list`. If it is not there, run `pulsar-widget link <folder>` or `install`.
2. **Is it valid?** `pulsar-widget validate <folder>`. An invalid package is skipped and the reason is in the [log](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20log%20is%20in%20programming%20and%20how%20it%20is%20used%20to%20find%20errors.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[log|log]]-->.
3. **Is the folder named like the id?** If not, `validate` and `link` complain (`pack` does fix it when packaging).
4. **Is it placed?** Installing does not place it. `pulsar-widget enable <id>` (or **Edit Widgets…** in the Notification Centre). `list` shows `placed: desktop` if it is placed, and `placed: -` if not.
5. **Does it declare the place?** If `hosts` only has `desktop`, it is not offered in the Notification Centre.
6. **Does it ask for a newer API?** With a `minApi` higher than the system's, it is ignored with a message in the log.
7. **Force a reload:** `pulsar-widget reload <id>`.

## "It appears with a warning triangle ⚠"

`create()` threw an [error](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20error%20or%20exception%20is%20in%20programming%20and%20how%20to%20read%20an%20error%20message%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[error|error]]-->, did not return an `actor`, or `refresh()` failed three times in a row. Look at the log, fix the code and **save the file**: it reloads by itself.

## "It says permission denied" / `host.http is undefined` / `host.exec is undefined`

The [permission](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20permission%20is%20in%20an%20app%20or%20plugin%20and%20what%20declaring%20permissions%20and%20asking%20for%20consent%20means.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[permission|permission]]--> is missing, or not allowed yet.

1. Did you declare it? Look at `permissions` in `widget.json`: `["network:api.example.org"]`, `["exec:upower"]`.
2. Did the user allow it? `pulsar-widget info <id>`: if the `consent:` line says `NOT granted`, run `pulsar-widget grant <id>` (or press *Allow* in **Edit Widget…**) and then `pulsar-widget reload <id>`.
3. If the error is `host.http: xxx is not in this widget's network permission` or `host.exec: xxx is not in this widget's exec permissions`, the permission is there, but it **does not cover that [server](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20server%20is%20in%20computing%20and%20how%20it%20answers%20what%20a%20client%20asks.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[server|server]]--> or program**: the declared list is narrower than what you ask for.
4. In the log, the warning `permissions not granted yet (…); its host APIs are off` confirms it.

## "Network error"

* `host.http: only https:// is allowed`: use `https://`.
* `host.http: timeout`: the server did not answer in time (15 s by [default](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20default%20value%20is%20in%20a%20program%27s%20configuration%20and%20why%20choosing%20a%20good%20one%20matters.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[default-value|default]]-->).
* `host.http: response larger than … bytes`: the response is larger than 1 MiB.
* `host.http: too many requests in flight`: there are 4 unfinished [requests](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20HTTP%20GET%20request%20is%20and%20what%20the%20response%20contains%20%28status%20code%2C%20body%29%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[http-request|requests]]-->. Do not start a new one while another is still going (see `busy` in example 5).

## "I changed the code and nothing happens"

* Save the file and wait a second. If not, `pulsar-widget reload <id>`.
* If you changed a file that your `widget.js` [imports](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20import%20keyword%20does%20in%20JavaScript%20and%20what%20it%20is%20for%2C%20with%20a%20very%20simple%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[import|imports]]--> (`import './lib.js'`), the [desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]--> remembers it until you restart the session: only `widget.js` reloads by itself.
* Are you editing the linked folder? `pulsar-widget list` says `user (link)`; if it says `user` without `(link)`, you are editing another copy.

## "The text is in English (or a key like `morning` appears)"

The key is missing from the `locale/<language>.json` file of your language, and the [host](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|host]]--> uses **the first file it finds, whole**; it does not mix. Repeat all the keys in all the files (`validate` warns you about the missing ones) and put a fallback in `host.tr(key, fallback)`.

## "`validate` says the folder is not named like the id"

Rename the folder (or the `id`). `pack` and `install` fix it when packaging, but to develop with `link` it is better that they match.

## "My desktop got frozen"

Almost certainly: an infinite loop or a blocking call (`GLib.spawn_command_line_sync`, a `while` waiting). See [Performance](concepts/performance.md) and its last section ("What happens if you go over").

## "My browser does not open the AI links"

Every underlined word opens Google AI Mode with a ready-made question. It may not be available in your country or may need another account. It does not matter: the short definition is in the [glossary](glossary.md).

## Loose questions

**How often is `refresh()` called?** At most every `refreshInterval` seconds (30 by default; the host looks every 5 s). `host.requestRefresh()` forces one, at most once per second.

**Can I use `fetch`, `Soup` or `GLib.spawn` directly?** It works (there is no [sandbox](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20sandbox%20is%20in%20computer%20security%20and%20why%20a%20plugin%20without%20one%20can%20reach%20everything.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[sandbox|sandbox]]-->), but the *[linter](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20linter%20is%20in%20programming%20and%20what%20kinds%20of%20mistakes%20it%20catches.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[linter|linter]]-->* warns, the user will not see the permission in the list, and it will break the day there is a sandbox. Use `host.http` and `host.exec`.

**Can the user [resize](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20it%20means%20to%20respond%20to%20a%20window%20or%20card%20being%20resized%20in%20an%20interface%2C%20with%20an%20adaptive%20layout%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[resize|resize]]--> by hand?** They choose among the `sizes` you declare. There is no free size.

**Is there a widget for the Control Centre?** Not yet: the `cc` place is today only an intention for the future.

**How do I store a token or password?** Do not store it in [settings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20app%27s%20settings%20or%20preferences%20are%20and%20how%20they%20are%20declared%20declaratively.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[settings|settings]]--> or in `storage`: they are normal files. If you need it, read it from the user's keyring with a program declared in `exec`.

**Where are the settings and the data?** Settings: `~/.config/pulsar-widgets/<id>/settings.json`. [Storage](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20persistent%20local%20key-value%20storage%20is%20for%20an%20app%20and%20how%20it%20differs%20from%20settings.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[storage|Storage]]-->: `~/.local/state/pulsar-widgets/<id>/storage.json`. Consents: `~/.config/pulsar-widgets/consent.json`.

**Do I have to log out after installing?** No. Changes inside a widget's folder show up within a second.

**My widget is version 1. Should I migrate?** You do not have to. See [migration.md](../migration.md).

**Can I make a widget for another desktop?** No: the host runs inside [GNOME Shell](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20GNOME%20Shell%20is%20on%20Linux%2C%20what%20it%20draws%20and%20what%20it%20means%20that%20a%20widget%20runs%20inside%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[gnome-shell|GNOME Shell]]--> ([GJS](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20GJS%2C%20GNOME%27s%20JavaScript%2C%20is%20and%20how%20it%20differs%20from%20JavaScript%20on%20a%20web%20page.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[gjs|GJS]]-->).

**The default [catalogue](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20package%20catalogue%20or%20index%20%28like%20a%20repository%29%20is%20and%20how%20a%20program%20uses%20it%20to%20install%20software.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[catalogue|catalogue]]--> gives an error.** It is not published yet. Add yours: `pulsar-widget catalog add <url>`.

## Where to ask for help

This is honest and short: this project **has no public forum or chat channel** that we can promise you, and the [WidgetKit](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20widget%20toolkit%20is%20%28Pulsar%20OS%20WidgetKit%29%20and%20what%20problem%20it%20solves.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widgetkit|WidgetKit]]--> [repository](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20git%20repository%20is%20and%20what%20it%20is%20for%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[repository|repository]]--> is, for now, **private**. So:

1. **Read this guide and the [reference](reference.md)**; almost everything common is there.
2. **Ask an AI with the real facts.** Paste the exact error message, the output of `pulsar-widget validate` and your `widget.json`. If it answers something that contradicts this guide, trust the guide and check.
3. **If you have access to the repository** `Inled-Pulsar-OS/pulsar-widgetkit`, open an issue with: what you wanted to do, what happened, the output of `pulsar-widget validate`, the `[WidgetKit]` lines from the log and your version (`pulsar-widget --version`).
4. **If you do not have access**, ask whoever gave you the project or taught you: they will pass the problem on to whoever maintains it.

If one day there is a public forum or channel, this page will be the first to say so.
