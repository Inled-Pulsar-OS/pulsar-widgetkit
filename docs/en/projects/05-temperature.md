# Example 5: Temperature (talking to the internet)

**Goal.** Show the current temperature of a place, asking a free web service for it.

**New concepts:** network [permission](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20permission%20is%20in%20an%20app%20or%20plugin%20and%20what%20declaring%20permissions%20and%20asking%20for%20consent%20means.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[permission|permission]]-->, [web API](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20web%20%28REST%29%20API%20is%20and%20how%20you%20ask%20a%20service%20such%20as%20a%20weather%20service%20for%20information%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[web-api|web API]]-->, [HTTP request](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20HTTP%20GET%20request%20is%20and%20what%20the%20response%20contains%20%28status%20code%2C%20body%29%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[http-request|HTTP request]]-->, [async / await](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20how%20async%20and%20await%20work%20in%20JavaScript%2C%20with%20an%20analogy%20and%20a%20simple%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[async-await|async / await]]-->, [promises](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20Promise%20is%20in%20JavaScript%2C%20with%20a%20food-delivery%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[promise|promises]]-->, [try / catch](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20how%20try%2Fcatch%2Ffinally%20works%20in%20JavaScript%20to%20handle%20errors%2C%20with%20an%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[try-catch|try / catch]]-->, what to do when there is no [internet](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20network%20or%20the%20internet%20is%20in%20simple%20terms%20and%20how%20a%20program%20asks%20a%20server%20for%20data.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[network|internet]]-->.

**Folder:** `examples/org.example.temperature/`. **Permissions:** `network:api.open-meteo.com`.

> The data comes from [Open-Meteo](https://open-meteo.com/), a free service for non-commercial use that needs no key and publishes its data under a CC BY 4.0 [licence](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20software%20licence%20is%20and%20the%20differences%20between%20MIT%2C%20GPL%20and%20CC0%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[licence|licence]]--> (you have to credit it: that is why the [widget](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widget]]--> shows its name). Read their terms before using it in a product.

## How a web API works, in plain words

A web API<!--[[web-api|web API]]--> is a **counter window** on a [server](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20server%20is%20in%20computing%20and%20how%20it%20answers%20what%20a%20client%20asks.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[server|server]]-->: you ask a question with an address and it answers with data. Here the question is:

```
https://api.open-meteo.com/v1/forecast?latitude=40.42&longitude=-3.7&current=temperature_2m
```
which means "tell me the current temperature (`temperature_2m`) at this latitude and longitude". The server answers in [JSON](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20JSON%20format%20is%20and%20how%20it%20is%20written%2C%20for%20someone%20who%20has%20never%20programmed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[json|JSON]]-->:

```json
{"current": {"time": "2026-12-26T23:00", "temperature_2m": 2.7}, "current_units": {"temperature_2m": "°C"}}
```
(Trimmed: the real answer has more fields.) We only read `current.temperature_2m`.

## Two key ideas before the code

**1. The internet is slow.** Asking a server for something takes half a second… or ten, or fails. If your code just **stood still waiting**, the whole [desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]--> would freeze (remember: you live inside it). That is why the request is **asynchronous**: you say "tell me when it arrives" and carry on. In [JavaScript](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20JavaScript%20is%20and%20what%20it%20is%20for%2C%20explained%20for%20someone%20who%20has%20never%20programmed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[javascript|JavaScript]]--> you write that with `async` and `await`:

```js
const res = await host.http.get(url);   // "wait for the answer WITHOUT blocking the desktop"
```

`await` only works inside a [function](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20function%20is%20in%20programming%2C%20with%20a%20cooking-recipe%20analogy%20and%20a%20JavaScript%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[function|function]]--> marked `async`. While it waits, the desktop stays alive. What `host.http.get` returns is a promise<!--[[promise|promise]]-->: "I promise you a result later".

**2. You cannot go out to the internet without permission.** `host.http` **does not exist** until you declare the permission in `widget.json` **and** the user accepts it. And it can only talk to the servers you declare.

## The card: `widget.json`

<!-- file: examples/org.example.temperature/widget.json -->
```json
{
  "apiVersion": 2,
  "id": "org.example.temperature",
  "name": { "en": "Temperature", "es": "Temperatura" },
  "description": {
    "en": "The current temperature at a place, from the free Open-Meteo service.",
    "es": "La temperatura actual de un lugar, del servicio gratuito Open-Meteo."
  },
  "version": "1.0.0",
  "author": "Inled Group",
  "license": "CC0-1.0",
  "entry": "widget.js",
  "hosts": {
    "desktop": { "size": [200, 140] },
    "nc": { "size": "half" }
  },
  "category": "weather",
  "refreshInterval": 900,
  "permissions": ["network:api.open-meteo.com"],
  "settings": [
    {
      "key": "place", "type": "text", "default": "Madrid", "maxLength": 30,
      "label": { "en": "Place name", "es": "Nombre del lugar" },
      "description": { "en": "Only a label. The position comes from the two numbers below.", "es": "Solo una etiqueta. La posición sale de los dos números de abajo." }
    },
    {
      "key": "latitude", "type": "number", "min": -90, "max": 90, "step": 0.01, "default": 40.42,
      "label": { "en": "Latitude", "es": "Latitud" }
    },
    {
      "key": "longitude", "type": "number", "min": -180, "max": 180, "step": 0.01, "default": -3.7,
      "label": { "en": "Longitude", "es": "Longitud" }
    }
  ]
}
```
What is new:

* `"permissions": ["network:api.open-meteo.com"]`: "I need to talk to **that** server, and no other". It is the narrow form of the network permission. A plain `"network"` exists (any server), but **always ask for the minimum**.
* `"refreshInterval": 900`: 15 minutes. The service updates its data every 15 minutes; asking more often only wastes battery and bothers the server.
* `number` [settings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20app%27s%20settings%20or%20preferences%20are%20and%20how%20they%20are%20declared%20declaratively.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[settings|settings]]--> (with decimals) for latitude and longitude: those are your coordinates. Look them up on an online map.

## The texts

<!-- file: examples/org.example.temperature/locale/es.json -->
```json
{ "noPermission": "Permite el acceso a la red en Editar widget…", "offline": "Sin datos ahora mismo" }
```
<!-- file: examples/org.example.temperature/locale/en.json -->
```json
{ "noPermission": "Allow network access in Edit Widget…", "offline": "No data right now" }
```
## The code: `widget.js`

<!-- file: examples/org.example.temperature/widget.js -->
```js
// Example 5: a widget that calls a web API. Guide: docs/es/projects/05-temperature.md
import Clutter from 'gi://Clutter';
import St from 'gi://St';

// The server answers with JSON like {"current": {"temperature_2m": 2.7}, "current_units": {"temperature_2m": "°C"}}.
// This function takes that answer (already turned into an object) and returns {value, unit}, or null if it is not what we expect.
export function parseTemperature(answer) {
    const value = answer?.current?.temperature_2m;
    if (typeof value !== 'number' || !Number.isFinite(value))
        return null;
    return {value, unit: answer?.current_units?.temperature_2m ?? '°C'};
}

export function buildUrl(latitude, longitude) {
    return 'https://api.open-meteo.com/v1/forecast' +
        `?latitude=${encodeURIComponent(latitude)}&longitude=${encodeURIComponent(longitude)}&current=temperature_2m`;
}

export default {
    create(host) {
        const box = new St.BoxLayout({
            orientation: Clutter.Orientation.VERTICAL,
            x_expand: true,
            y_expand: true,
            x_align: Clutter.ActorAlign.CENTER,
            y_align: Clutter.ActorAlign.CENTER,
        });
        const place = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        const number = new St.Label({x_align: Clutter.ActorAlign.CENTER, text: '…'});
        const note = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        box.add_child(place);
        box.add_child(number);
        box.add_child(note);

        const paint = () => {
            place.style = `color: ${host.theme.foreground}; font-size: 14px; font-weight: 700;`;
            number.style = `color: ${host.theme.foreground}; font-size: 40px; font-weight: 700;`;
            note.style = `color: ${host.theme.foreground}; font-size: 11px;`;
        };

        let alive = true;           // becomes false in destroy(): an answer that arrives late must not touch dead actors
        let busy = false;           // do not start a second request while one is still on its way

        const show = (big, small) => {
            number.text = big;
            note.text = small;
            box.accessible_name = `${place.text}: ${big} ${small}`;
        };

        const load = async () => {
            place.text = host.settings.get('place');
            // If the permission is not declared or not allowed yet, host.http does not exist. Say so instead of failing.
            if (!host.http) {
                show('—', host.tr('noPermission', 'Allow network access in Edit Widget…'));
                return;
            }
            if (busy)
                return;
            busy = true;
            try {
                const res = await host.http.get(buildUrl(host.settings.get('latitude'), host.settings.get('longitude')));
                if (!alive)
                    return;
                if (!res.ok)
                    throw new Error(`HTTP ${res.status}`);
                const t = parseTemperature(res.json());
                if (!t)
                    throw new Error('unexpected answer');
                show(`${Math.round(t.value)}${t.unit}`, 'Open-Meteo');
            } catch (e) {
                host.log('could not load the temperature:', e.message);
                if (alive)
                    show('—', host.tr('offline', 'No data right now'));
            } finally {
                busy = false;
            }
        };

        const off = host.settings.onChange(() => load());
        host.onTheme(paint);
        paint();
        load();

        return {
            actor: box,
            refresh() {
                load();             // we do not wait for the answer: refresh() must return quickly
            },
            destroy() {
                alive = false;
                off();
            },
        };
    },
};
```
## Line by line

**`parseTemperature(answer)`.** It receives what the server answered (already turned into an [object](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20object%20is%20in%20JavaScript%2C%20with%20a%20form%20or%20index-card%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[object|object]]-->) and pulls out the number. Notice `answer?.current?.temperature_2m`: the `?.` means "if `answer` or `current` do not exist, do not blow up: return `undefined`". **Never trust what comes from the internet**: it can change, arrive incomplete or be something else. If it is not a number, we return `null` and the caller decides what to show.

**`buildUrl(latitude, longitude)`.** It builds the address. `encodeURIComponent` protects special characters inside a [web address](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20parts%20of%20a%20URL%20are%20%28protocol%2C%20server%2C%20path%2C%20parameters%29%2C%20explained%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[url|web address]]-->.

**`let alive = true; let busy = false;`.** Two flags ([booleans](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20boolean%20is%20in%20programming%20%28true%20and%20false%29%20and%20how%20it%20is%20used%20in%20an%20if.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[boolean|booleans]]-->):

* `alive`: "I am still alive". If the widget is destroyed while the answer is travelling, when it arrives it must not touch [actors](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20actor%20is%20in%20Clutter%20and%20GNOME%20Shell%2C%20with%20a%20Lego-bricks%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[actor|actors]]--> that no longer exist. `destroy()` sets it to `false`.
* `busy`: "a request is already on its way". If `refresh` fires again, we do not launch a second one.

**`const show = (big, small) => {…}`.** A small helper that writes the two texts and the [accessible name](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20accessible%20name%20of%20an%20element%20is%20in%20accessibility%20and%20how%20screen%20readers%20use%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[accessible-name|accessible name]]-->. It avoids repeating code.

**`const load = async () => {…}`.** The `async` function that does the work.

1. `if (!host.http) {…}`: if `host.http` does not exist (permission not declared or not accepted), **we say so with a clear text** and leave. Instead of a mysterious [error](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20error%20or%20exception%20is%20in%20programming%20and%20how%20to%20read%20an%20error%20message%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[error|error]]-->, the user reads "Allow network access in Edit Widget…".
2. `busy = true; try {…} catch {…} finally {…}`: the try / catch / finally<!--[[try-catch|try / catch / finally]]--> block means "**try** this; **if it fails**, do this other thing; **whatever happens**, do this at the end". It is the safety net: without it, a network failure would throw an error.
3. `await host.http.get(url)`: asks for the address. It returns an object with `status` (200 = fine), `ok` (true if 200–299), `text` and `json()` (the content already converted).
4. `if (!res.ok) throw new Error(…)`: if the server says no (404, 500…), we throw an error on purpose, and the `catch` picks it up.
5. `catch (e)`: **all** failures land here: no internet, server down, timeout, server not allowed. We write the detail with `host.log` (for you, in the [log](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20log%20is%20in%20programming%20and%20how%20it%20is%20used%20to%20find%20errors.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[log|log]]-->) and show something kind to the user: `—` and "No data right now".
6. `finally { busy = false; }`: whatever happens, we release the flag.

**`refresh() { load(); }`.** `refresh` **does not wait** for `load()` (no `await`): it has to return straight away. The request carries on by itself and, when it finishes, `show` updates the texts.

**`host.settings.onChange(() => load())`.** If the user changes the latitude, we ask again.

## How this is tested without internet

`host.http` belongs to the [host](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|host]]-->, so in the [tests](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20automated%20%28unit%29%20test%20is%20in%20programming%20and%20why%20people%20write%20them.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[unit-test|tests]]--> it is replaced by a fake one that returns made-up answers (`examples/test/examples.test.js`): a good one, a 500 error, an exception, a late answer after `destroy()`, and a missing permission. Each case checks what the widget "drew". And `parseTemperature` is tested with real answers and with garbage.

## What you should see

**The first time, without permission:** the card says "Allow network access in Edit Widget…". Go to **Edit Widget…**, where the permission appears with the *Allow* and *Revoke* buttons; or from the [terminal](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20terminal%20or%20command%20line%20is%20on%20Linux%20and%20how%20to%20start%20using%20it%20without%20fear.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[terminal|terminal]]-->:

```sh
pulsar-widget grant org.example.temperature
```
It shows you the permission (`Connect to api.open-meteo.com`, low risk) and asks for confirmation.

**With permission, you will see this on your desktop:** it spends a moment on `…` and then the temperature appears.

```
┌──────────────────┐
│     Madrid       │
│       3°C        │
│   Open-Meteo     │
└──────────────────┘
```

**Without internet:** `—` and "No data right now". When the connection comes back, at the next [refresh](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20periodically%20refreshing%20a%20widget%27s%20data%20means%20and%20how%20often%20it%20makes%20sense%20to%20do%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[refresh|refresh]]--> (up to 15 minutes) it recovers by itself. To avoid waiting: `pulsar-widget reload org.example.temperature`.

## Try changing…

1. Put your own city's coordinates in "Edit Widget…".
2. Ask for the wind too: add `,wind_speed_10m` to `current=` in `buildUrl`, and read `answer.current.wind_speed_10m` (the answer brings `current_units` for the units). Show it in `note`.
3. Change `network:api.open-meteo.com` to another server in the [manifest](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20JSON%20manifest%20is%20and%20what%20it%20is%20for%20in%20an%20application%20or%20plugin.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[manifest|manifest]]--> without changing the code. Restart the widget: now `host.http.get` fails with "…is not in this widget's network permission". That is the narrow permission at work.
4. Switch off wifi and wait for a refresh.

## Typical mistakes

* `host.http is undefined`: you have not declared `network` or it is not accepted (`pulsar-widget info org.example.temperature` shows `consent: NOT granted`).
* `only https:// is allowed`: only `https://` addresses are allowed (the exception is `http://` to your own computer, for tests).
* A huge answer: there is a 1 MiB cap by [default](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20default%20value%20is%20in%20a%20program%27s%20configuration%20and%20why%20choosing%20a%20good%20one%20matters.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[default-value|default]]-->.
* Asking every second: no. See [Performance](../concepts/performance.md).

Next: [Example 6, running a program](06-battery.md).
