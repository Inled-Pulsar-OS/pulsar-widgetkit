# 6. Reference

When you already know the basics and you are looking for **the exact fact**, these are the technical pages. They are in English, with links to the [glossary](glossary.md) for the hard words.

| I need to know… | Page |
|---|---|
| every field of `widget.json`, types and limits | [manifest.md](../manifest.md) and the [JSON schema](../../schema/widget.schema.json) |
| everything the `host` [object](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20object%20is%20in%20JavaScript%2C%20with%20a%20form%20or%20index-card%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[object|object]]--> offers, with its limits | [host-api.md](../host-api.md) |
| the six setting types, where they are stored, the `settings` [command](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20command%20in%20the%20Linux%20terminal%20is%20and%20how%20you%20type%20one%2C%20with%20very%20basic%20examples.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[command|command]]--> | [settings.md](../settings.md) |
| the list of [permissions](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20permission%20is%20in%20an%20app%20or%20plugin%20and%20what%20declaring%20permissions%20and%20asking%20for%20consent%20means.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[permission|permissions]]-->, the threat model and [consent](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20user%27s%20consent%20is%20when%20installing%20software%20that%20asks%20for%20permissions.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[consent|consent]]--> | [permissions.md](../permissions.md) |
| the `.pulsarwidget` format, [catalogues](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20package%20catalogue%20or%20index%20%28like%20a%20repository%29%20is%20and%20how%20a%20program%20uses%20it%20to%20install%20software.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[catalogue|catalogues]]-->, signatures | [distribution.md](../distribution.md) |
| making [Arch](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20pacman%20is%20on%20Arch%20Linux%20and%20how%20you%20install%20a%20package%20with%20pacman%20-S.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[pacman|Arch]]--> and [Debian](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20.deb%20package%20on%20Debian%20and%20Ubuntu%20is%20and%20what%20the%20control%20file%20contains.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[debian|Debian]]--> packages | [packaging.md](../packaging.md) |
| moving a v1 [widget](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widget]]--> to v2 | [migration.md](../migration.md) |
| what changed in each version | [changelog.md](../changelog.md) |
| quick questions | [faq.md](../faq.md) |

## The specification (normative)

[spec-v2.md](../spec-v2.md) is the document that **rules**: it uses the words MUST, SHOULD and MAY with the meaning of the RFC 2119 standard. If another page says something different, the specification wins. This beginner guide does not replace it or change it: it explains it.

## Testing your widgets

The project [tests](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20automated%20%28unit%29%20test%20is%20in%20programming%20and%20why%20people%20write%20them.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[unit-test|tests]]--> **without opening a [desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]-->**: the logic, the formats, the permissions, the packaging. What can only be seen on a real desktop (how it is drawn, the editor, notification permissions) has a checklist to do by hand in [testing.md](../testing.md).

For the eight examples in this guide:

```sh
examples/check.sh
```

It does, in a temporary folder and without touching your session: [validate](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20it%20means%20to%20validate%20a%20configuration%20file%20and%20why%20it%20is%20useful%20before%20running%20a%20program.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[validate|validate]]-->, pack, verify, install, test the logic with `gjs` and pass the widgets through the real [host](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|host]]--> code (if it finds it next door). It ends with `ALL GOOD` if everything goes well.

To test **your** widgets: validate with `pulsar-widget validate -W`, move the pure logic into `export` [functions](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20function%20is%20in%20programming%2C%20with%20a%20cooking-recipe%20analogy%20and%20a%20JavaScript%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[function|functions]]--> (like `timeText` or `parseUpower`) and [test them with gjs](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20how%20GNOME%20JavaScript%20code%20is%20tested%20with%20gjs%20from%20the%20terminal%2C%20without%20opening%20the%20desktop.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[gjs-test|test them with gjs]]-->. Look at `examples/test/examples.test.js` for the pattern.

### Testing without risking your desktop

If you want to practise with commands that change things (install, enable, [settings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20app%27s%20settings%20or%20preferences%20are%20and%20how%20they%20are%20declared%20declaratively.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[settings|settings]]-->) without touching your session, redirect the folders to a temporary one. The program allows this with these environment [variables](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20variable%20is%20in%20programming%20and%20the%20difference%20between%20let%20and%20const%20in%20JavaScript.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[variable|variables]]-->:

```sh
export PULSAR_WIDGETS_DIR=/tmp/pw/user          # user widgets
export PULSAR_WIDGETS_SYSTEM_DIR=/tmp/pw/system # system widgets
export PULSAR_WIDGETS_CONFIG=/tmp/pw/config     # settings and consents
export PULSAR_WIDGETS_STATE=/tmp/pw/state       # storage
export PULSAR_WIDGETS_CACHE=/tmp/pw/cache
```

(`enable` and `disable` write to the desktop's configuration, [GSettings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20GSettings%20%28dconf%29%20is%20in%20GNOME%20and%20how%20it%20stores%20desktop%20configuration.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[gsettings|GSettings]]-->; that part is not redirected by these variables.)

## `pulsar-widget` commands

```sh
pulsar-widget --help
pulsar-widget <command> --help
```

| Command | What for |
|---|---|
| `init` | create a new widget from the template |
| `validate` | check a folder, a `widget.json` or a `.pulsarwidget` |
| `link` / `unlink` | show your folder as installed while you develop / remove the link |
| `enable` / `disable` | place / remove the widget on the desktop or the Notification Centre |
| `reload` | force the host to rebuild a widget |
| `settings` | see or change settings from the [terminal](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20terminal%20or%20command%20line%20is%20on%20Linux%20and%20how%20to%20start%20using%20it%20without%20fear.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[terminal|terminal]]--> |
| `pack` | build the `.pulsarwidget` and its [hash](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20cryptographic%20hash%20is%20and%20how%20it%20is%20used%20to%20check%20a%20file%20has%20not%20changed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[hash|hash]]--> |
| `verify` | check a `.pulsarwidget` (structure, hash, signature) |
| `install` / `remove` | install (from a folder, [archive](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20compressed%20archive%20%28zip%29%20is%20and%20why%20you%20bundle%20several%20files%20into%20one.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[archive|archive]]-->, address or catalogue) / remove |
| `list` / `info` | see what is installed / everything about a widget |
| `grant` / `revoke` | give / withdraw consent to permissions |
| `search` / `update` / `catalog` | work with catalogues |
| `index` | (for publishers) generate an `index.json` |

## Third-party credits

* **Liquid Glass**, the glass effect of the Pulsar desktop, is an adaptation of the [open-source](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20open-source%20software%20is%20and%20why%20it%20matters%2C%20explained%20to%20a%20beginner.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[open-source|open-source]]--> [GNOME Shell extension](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20GNOME%20Shell%20extension%20is%20and%20how%20it%20is%20like%20a%20widget.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[extension|GNOME Shell extension]]--> *Liquid Glass* by Ryosuke Watanabe (MIT [licence](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20software%20licence%20is%20and%20the%20differences%20between%20MIT%2C%20GPL%20and%20CC0%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[licence|licence]]-->); see the `LICENSE` and `NOTICE` files of the Pulsar-Liquid-Glass [repository](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20git%20repository%20is%20and%20what%20it%20is%20for%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[repository|repository]]-->.
* The data of the temperature example comes from [Open-Meteo](https://open-meteo.com/) (CC BY 4.0).
* **[JSON](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20JSON%20format%20is%20and%20how%20it%20is%20written%2C%20for%20someone%20who%20has%20never%20programmed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[json|JSON]]--> [Schema](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20JSON%20Schema%20is%20and%20why%20you%20validate%20a%20JSON%20file%20with%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[schema|Schema]]-->** is an open standard; the tool carries a small validator of its own.
* The glossary links open **Google AI Mode**, a Google service that is not part of this project; the `udm=50` parameter that opens it is not official Google documentation and may change.

Next: [7. Questions and common errors](faq.md).
