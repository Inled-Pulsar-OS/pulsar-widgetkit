# Settings: let the user configure your widget without you writing a window

A **setting** is a piece of data the user can change. You describe it in `widget.json` and the [host](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|host]]--> draws the controls in **Edit [Widget](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|Widget]]-->…**, saves the values and tells you when they change. The practical example is the [countdown](../projects/04-countdown.md).

## The six types

| Type | The user sees | Your code receives | Extra properties |
|---|---|---|---|
| `bool` | a switch | `true` / `false` | — |
| `int` | a whole-number field | a whole number | `min`, `max`, `step` |
| `number` | a decimal-number field | a number | `min`, `max`, `step` |
| `choice` | a drop-down | the chosen `value` (a text) | `options` (up to 32) |
| `text` | a text box | a text (up to `maxLength`) | `maxLength`, `placeholder` |
| `color` | a colour picker | `#rrggbb` or `#rrggbbaa` | — |

Common ones: `key` (internal name: starts with a lowercase letter, only letters, digits and `_`, up to 40), `type`, `label`, `description`, `default` (**required and valid**).

## How to declare them

```json
"settings": [
  { "key": "city", "type": "text", "default": "Madrid", "maxLength": 40,
    "label": { "en": "City", "es": "Ciudad" }, "placeholder": { "en": "City name" } },
  { "key": "units", "type": "choice", "default": "c",
    "label": { "en": "Units", "es": "Unidades" },
    "options": [ { "value": "c", "label": { "en": "Celsius" } }, { "value": "f", "label": { "en": "Fahrenheit" } } ] }
]
```

## How to use them in code

```js
const city = host.settings.get('city');                 // always valid
const off = host.settings.onChange((key, value) => {   // when the user edits something
    if (key === 'city') reload(value);
});
// in destroy(): off();
```

* `get(key)` **always returns a valid value**: the user's, or, if there is none or it is no longer valid, the `default`. You do not have to defend yourself against odd values... **except in `text`**, because any text is "valid" (that is why the countdown checks whether it is a date).
* `onChange(cb)` returns a [function](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20function%20is%20in%20programming%2C%20with%20a%20cooking-recipe%20analogy%20and%20a%20JavaScript%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[function|function]]-->; calling it stops listening.
* `set(key, value)` exists but a widget almost never needs it: the user changes the [settings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20app%27s%20settings%20or%20preferences%20are%20and%20how%20they%20are%20declared%20declaratively.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[settings|settings]]-->.

## Where they are stored

In `~/.config/pulsar-widgets/<id>/settings.json`, and **only the settings the user has touched** (and not put back with `reset`). Advantage: if you change the [default](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20default%20value%20is%20in%20a%20program%27s%20configuration%20and%20why%20choosing%20a%20good%20one%20matters.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[default-value|default]]--> in a new version, users who never touched that setting get the new one; whoever set a value, even one equal to the default, keeps theirs. It is a normal [JSON](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20JSON%20format%20is%20and%20how%20it%20is%20written%2C%20for%20someone%20who%20has%20never%20programmed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[json|JSON]]--> file: you can edit it by hand and the widget will notice within a second.

From the [terminal](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20terminal%20or%20command%20line%20is%20on%20Linux%20and%20how%20to%20start%20using%20it%20without%20fear.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[terminal|terminal]]-->:

```sh
pulsar-widget settings org.example.countdown list
pulsar-widget settings org.example.countdown get date
pulsar-widget settings org.example.countdown set date 2027-06-30
pulsar-widget settings org.example.countdown reset date
```

When you uninstall with `pulsar-widget remove`, the settings are **kept**; with `--purge` they are deleted.

## Good practice

* Few settings. Each one is a decision you ask the user to make.
* Name them the way a person would say them: "Show the date", not `showDt`.
* The widget should work **without ever opening** the editor: good default values.
* **Never put secrets** (passwords, access keys): they are plain text on disk.
* Write `label` and `description` as full sentences, because the editor is read with a [screen reader](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20screen%20reader%20%28like%20Orca%20on%20Linux%29%20is%20and%20how%20blind%20people%20use%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[screen-reader|screen reader]]-->.

And remember the difference: **settings** = what the user decides; **[storage](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20persistent%20local%20key-value%20storage%20is%20for%20an%20app%20and%20how%20it%20differs%20from%20settings.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[storage|storage]]-->** (`host.storage`) = what your code remembers.

Reference: [settings.md](../../settings.md). Next: [Permissions and security](permissions.md).
