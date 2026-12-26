# Tutorial: your first widget in 10 minutes (short version)

> This is the quick version for people who already program. If you are new to widgets, [JavaScript](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20JavaScript%20is%20and%20what%20it%20is%20for%2C%20explained%20for%20someone%20who%20has%20never%20programmed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[javascript|JavaScript]]--> or the [terminal](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20terminal%20or%20command%20line%20is%20on%20Linux%20and%20how%20to%20start%20using%20it%20without%20fear.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[terminal|terminal]]-->, use the beginner path instead, which explains every line and every command: [English](en/02-first-widget.md) · [Español](es/02-first-widget.md).

You need a [Pulsar OS](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20Linux%20operating%20system%20with%20a%20GNOME%20desktop%20is%2C%20explained%20without%20jargon.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[pulsar-os|Pulsar OS]]--> [desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]--> and the `pulsar-widgetkit` package (it gives you the `pulsar-widget` [command](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20command%20in%20the%20Linux%20terminal%20is%20and%20how%20you%20type%20one%2C%20with%20very%20basic%20examples.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[command|command]]-->). You do not
need to know [GNOME Shell](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20GNOME%20Shell%20is%20on%20Linux%2C%20what%20it%20draws%20and%20what%20it%20means%20that%20a%20widget%20runs%20inside%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[gnome-shell|GNOME Shell]]--> internals.

## 1. Create it (1 minute)

```sh
pulsar-widget init org.example.hello --name "Hello" --author "Your Name <you@example.org>"
cd org.example.hello
```

`init` copies the template into a folder named after the id. The id is [reverse DNS](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20reverse-DNS%20notation%20is%2C%20used%20for%20app%20identifiers%20like%20com.example.app.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[reverse-dns|reverse DNS]]--> of a domain you control, lowercase
(`com.yourname.clock`). The folder name must always equal the id.

```
org.example.hello/
├── widget.json      the manifest: name, sizes, settings, permissions
├── widget.js        your code
├── icon.svg         shown in the gallery
├── LICENSE
└── locale/{en,es}.json
```

## 2. Check it (30 seconds)

```sh
pulsar-widget validate .
```

It prints [errors](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20error%20or%20exception%20is%20in%20programming%20and%20how%20to%20read%20an%20error%20message%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[error|errors]]--> (the [widget](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widget]]--> will not load), warnings (it loads, but fix them) and what [permissions](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20permission%20is%20in%20an%20app%20or%20plugin%20and%20what%20declaring%20permissions%20and%20asking%20for%20consent%20means.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[permission|permissions]]--> it asks for. Add
`-W` to treat warnings as errors in your CI.

## 3. See it on the desktop (2 minutes)

```sh
pulsar-widget link .            # makes ~/.local/share/pulsar-widgets/org.example.hello point at your folder
pulsar-widget enable org.example.hello
```

The widget appears on the desktop. You can also place it from **Edit Widgets…** in the Notification Centre. Now edit
`widget.js` and save: the [host](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|host]]--> reloads it by itself within about a second. `pulsar-widget reload org.example.hello`
forces it.

If nothing shows, read the [log](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20log%20is%20in%20programming%20and%20how%20it%20is%20used%20to%20find%20errors.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[log|log]]-->: `journalctl --user -b -o cat /usr/bin/gnome-shell | grep WidgetKit`.

## 4. Understand the code (3 minutes)

```js
export default {
    create(host) {
        const label = new St.Label({text: host.settings.get('greeting')});
        const stop = host.settings.onChange(() => label.set_text(host.settings.get('greeting')));
        return {
            actor: label,                       // what the host puts in the card
            refresh() { /* called at most every refreshInterval seconds */ },
            destroy() { stop(); },              // free what you created
        };
    },
};
```

`create(host)` runs once per place (desktop and Notification Centre are separate instances). It returns an [object](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20object%20is%20in%20JavaScript%2C%20with%20a%20form%20or%20index-card%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[object|object]]--> with an
`actor` and optional `refresh()` and `destroy()`. The `host` object is everything you get: [settings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20app%27s%20settings%20or%20preferences%20are%20and%20how%20they%20are%20declared%20declaratively.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[settings|settings]]-->, [storage](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20persistent%20local%20key-value%20storage%20is%20for%20an%20app%20and%20how%20it%20differs%20from%20settings.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[storage|storage]]-->, size,
[theme](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20theme%20%28light%2C%20dark%2C%20accent%20colour%29%20is%20and%20why%20a%20program%20should%20respect%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[theme|theme]]-->, [timers](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20timer%20is%20in%20programming%20and%20the%20difference%20between%20a%20repeating%20one%20and%20a%20one-shot%20one.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[timer|timers]]-->, and (if you declare permissions) network, running programs, files. Full list in [host-api.md](host-api.md).

## 5. Add a setting (2 minutes)

Open `widget.json` and add to `settings`:

```json
{ "key": "showSeconds", "type": "bool", "default": false,
  "label": { "en": "Show seconds", "es": "Mostrar segundos" } }
```

Save. Right-click the widget and choose **Edit Widget…**: the switch is there, with no UI code from you. Read it with
`host.settings.get('showSeconds')`; changes arrive through `host.settings.onChange`. More in [settings.md](settings.md).

## 6. Ask for a permission only if you need it

Need the network or to run a program? Declare it in `permissions` (`"network:api.example.org"`, `"exec:uptime"`) and
use `host.http.get(...)` or `host.exec([...])`. Users are shown the list and must allow it, see
[permissions.md](permissions.md). Without a declaration those APIs do not exist, which is also how you catch mistakes.

## 7. Pack and share it (1 minute)

```sh
pulsar-widget pack . -o ..      # writes ../org.example.hello-0.1.0.pulsarwidget and prints its sha256
pulsar-widget install ../org.example.hello-0.1.0.pulsarwidget
```

Install shows the author, [licence](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20software%20licence%20is%20and%20the%20differences%20between%20MIT%2C%20GPL%20and%20CC0%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[licence|licence]]--> and permissions and asks for confirmation. To publish for others, continue in
[distribution.md](distribution.md). When you are done developing: `pulsar-widget unlink org.example.hello`.

## Checklist

* `pulsar-widget validate -W .` is clean.
* Works in light and [dark mode](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20dark%20mode%20is%20and%20why%20apps%20should%20adapt%20to%20the%20light%20or%20dark%20theme.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[dark-mode|dark mode]]-->, at every size you declared, with an empty or broken network.
* No timers that tick faster than they need to; `refreshInterval` as large as is acceptable ([host-api.md](host-api.md#performance)).
* Every visible [string](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20string%20%28piece%20of%20text%29%20is%20in%20programming%20and%20how%20you%20write%20one%20in%20JavaScript.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[string|string]]--> is in `locale/<lang>.json`; the widget makes sense for a [screen reader](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20screen%20reader%20%28like%20Orca%20on%20Linux%29%20is%20and%20how%20blind%20people%20use%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[screen-reader|screen reader]]--> ([host-api.md](host-api.md#accessibility)).

Stuck? [faq.md](faq.md).
