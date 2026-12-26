# Accessibility: widgets for everyone

[Accessibility](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20accessibility%20means%20in%20software%20and%20what%20an%20app%20needs%20to%20be%20accessible.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[accessibility|Accessibility]]--> means that **anyone** can use your [widget](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widget]]-->: people who do not see well, people who cannot tell colours apart, people who use a screen reader, people who get dizzy with movement. It almost always costs one line and makes the widget better for everybody.

## 1. A name for screen readers

A [screen reader](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20screen%20reader%20%28like%20Orca%20on%20Linux%29%20is%20and%20how%20blind%20people%20use%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[screen-reader|screen reader]]--> reads aloud what is on the screen. A card with three loose [labels](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20text%20label%20is%20in%20a%20graphical%20interface%20and%20how%20you%20change%20its%20text.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[label|labels]]--> is chaos for it. Give **the whole thing one name**:

```js
box.accessible_name = `${title.text}: ${number.text} ${note.text}`;
```

See how the examples do it: the greeting (2), the countdown (4), the battery (6). Rules:

* Write it again every time the text changes (in `update`).
* Make it a sentence that makes sense when heard: "Battery: 85%, On battery".
* Use **real text**, not text drawn inside an image: the reader cannot read it.

## 2. Do not depend on colour alone

A colour-blind person may not tell red from green. In the battery widget, red below 20% is a **reinforcement**: the information is already in the number ("18%") and in the text state. Ask yourself: *can it be understood in black and white?*

## 3. Contrast

Use `host.theme.foreground` for text: the [host](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|host]]--> picks it so it contrasts with the background, light or [dark](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20dark%20mode%20is%20and%20why%20apps%20should%20adapt%20to%20the%20light%20or%20dark%20theme.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[dark-mode|dark]]-->. **Do not paint `host.theme.background`** (the host draws the card) and do not assume the background is dark. Your own [accent colour](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20operating%20system%27s%20accent%20colour%20is%20and%20what%20apps%20use%20it%20for.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[accent-color|accent colour]]-->, if you use one, must be visible on both.

## 4. Text size

Some people enlarge the letters in the [desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]--> [settings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20app%27s%20settings%20or%20preferences%20are%20and%20how%20they%20are%20declared%20declaratively.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[settings|settings]]-->. `host.a11y.textScale` tells you (1 is normal; 1.25 is 25% bigger):

```js
font-size: ${Math.round(20 * host.a11y.textScale)}px
```

(Example 8 does this.) **Read it every time you paint**: it can change while the widget is alive (`host.a11y` is "live").

## 5. Reduced motion

If `host.a11y.reducedMotion` is `true`, the person has asked for no animations (because of dizziness or just preference). The widgets in this guide do not animate; if you add animations, switch them off when it is on.

## 6. High contrast

`host.a11y.highContrast` is `true` when high-contrast mode has been switched on. Make texts thicker or remove transparencies.

## 7. Settings are read by screen readers too

The "Edit Widget…" window is generated by the host from your `label` and `description`. Write them as **full sentences**: "Show the seconds", not "sec".

## Checklist

* [ ] My widget has an `accessible_name` with the important information.
* [ ] Nothing depends on colour alone.
* [ ] The text uses `host.theme.foreground`.
* [ ] Font sizes are multiplied by `host.a11y.textScale`.
* [ ] There are no animations, or they are switched off with `reducedMotion`.
* [ ] The `label` and `description` of the settings are sentences.

Reference: [host-api.md, Accessibility](../../host-api.md#accessibility). Next: [Languages and localisation](localisation.md).
