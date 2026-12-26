# Settings guide

A [widget](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widget]]--> declares what users can change in `widget.json`; the [host](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|host]]--> draws the editor (**Edit Widget…**: right-click the
[desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]--> widget, or **Edit…** in the Notification Centre gallery), stores the values and tells your code when they
change. You write no UI.

## Declaring

```json
"settings": [
  { "key": "city", "type": "text", "default": "Madrid", "maxLength": 40,
    "label": { "en": "City", "es": "Ciudad" }, "placeholder": { "en": "City name" } },
  { "key": "units", "type": "choice", "default": "c",
    "label": { "en": "Units" },
    "options": [ { "value": "c", "label": { "en": "Celsius" } }, { "value": "f", "label": { "en": "Fahrenheit" } } ] }
]
```

| Type | Value | Extra properties |
|---|---|---|
| `bool` | `true`/`false` | none |
| `int` | integer | `min`, `max`, `step` (min < max; [default](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20default%20value%20is%20in%20a%20program%27s%20configuration%20and%20why%20choosing%20a%20good%20one%20matters.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[default-value|default]]--> inside the range) |
| `number` | finite number | `min`, `max`, `step` |
| `choice` | one of the `options[].value` [strings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20string%20%28piece%20of%20text%29%20is%20in%20programming%20and%20how%20you%20write%20one%20in%20JavaScript.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[string|strings]]--> (at most 32 options) | `options` |
| `text` | string up to `maxLength` (default and cap 4096) | `maxLength`, `placeholder` |
| `color` | `#rrggbb` or `#rrggbbaa` | none |

Common: `key` (`^[a-z][a-zA-Z0-9_]{0,39}$`, unique), `type`, `label`, `description`, `default` (required; must be valid).
At most 32 [settings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20app%27s%20settings%20or%20preferences%20are%20and%20how%20they%20are%20declared%20declaratively.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[settings|settings]]-->. Unknown properties for a type are [errors](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20error%20or%20exception%20is%20in%20programming%20and%20how%20to%20read%20an%20error%20message%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[error|errors]]-->, so typos show up in `pulsar-widget validate`.

## Reading and reacting

```js
const city = host.settings.get('city');
const off = host.settings.onChange((key, value) => { if (key === 'city') reload(value); });
// in destroy(): off();
```

`get` always returns a valid value: the user's, or the default if theirs is missing or no longer valid (for example
after you narrowed a range in an update). `set` validates and throws on a bad value; a widget rarely needs it.

## Where it is stored

`~/.config/pulsar-widgets/<id>/settings.json` holds only the values that differ from the defaults, so changing a default
in an update reaches users who never touched the setting. It is plain [JSON](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20JSON%20format%20is%20and%20how%20it%20is%20written%2C%20for%20someone%20who%20has%20never%20programmed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[json|JSON]]--> written atomically; editing it by hand (or
`pulsar-widget settings <id> set <key> <value>`) reaches the running widget within about a second (a file monitor).
Removing the widget keeps the file; `pulsar-widget remove --purge <id>` deletes it.

## From the terminal

```sh
pulsar-widget settings org.example.hello list
pulsar-widget settings org.example.hello get city
pulsar-widget settings org.example.hello set city Sevilla
pulsar-widget settings org.example.hello reset city
```

## Good practice

Keep settings few, name them as the user would ("Show seconds", not "useSecs"), give sensible defaults so the widget
works without opening the editor, and never put secrets in settings (they are plain text on disk).
