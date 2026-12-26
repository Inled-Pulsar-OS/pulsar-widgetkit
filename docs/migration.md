# Migrating from v1 to v2

v1 [widgets](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widgets]]--> (`"spec": 1`) keep loading unchanged. v2 is opt-in.

| | v1 | v2 |
|---|---|---|
| version key | `"spec": 1` | `"apiVersion": 2` |
| id | `^[a-z0-9]+(\.[a-z0-9-]+)+$` | stricter, at most 100 characters (see [manifest.md](manifest.md)) |
| `name`, `version` | optional | required (`version` is [semver](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20semantic%20versioning%20%28semver%29%20MAJOR.MINOR.PATCH%20is%20and%20when%20to%20bump%20each%20number.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[semver|semver]]-->) |
| unknown `hosts` keys | ignored | `cc` warns, others are [errors](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20error%20or%20exception%20is%20in%20programming%20and%20how%20to%20read%20an%20error%20message%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[error|errors]]--> |
| `permissions` | informational | declared, shown, consent-gated, mediated APIs |
| `host.settings` | `null` | the [settings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20app%27s%20settings%20or%20preferences%20are%20and%20how%20they%20are%20declared%20declaratively.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[settings|settings]]--> [object](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20object%20is%20in%20JavaScript%2C%20with%20a%20form%20or%20index-card%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[object|object]]--> |
| `host.storage`, `after`, `a11y`, `http`, `exec`… | absent | present |
| `refresh()` rate | every 5 s | every `refreshInterval` ([default](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20default%20value%20is%20in%20a%20program%27s%20configuration%20and%20why%20choosing%20a%20good%20one%20matters.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[default-value|default]]--> 30 s) |
| sizes | one fixed size | `desktop.sizes` and a picker |

## Steps

1. Replace `"spec": 1` with `"apiVersion": 2`; add `version` (semver) and `name` if missing.
2. Run `pulsar-widget validate .` and fix what it reports ([permission](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20permission%20is%20in%20an%20app%20or%20plugin%20and%20what%20declaring%20permissions%20and%20asking%20for%20consent%20means.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[permission|permission]]--> [strings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20string%20%28piece%20of%20text%29%20is%20in%20programming%20and%20how%20you%20write%20one%20in%20JavaScript.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[string|strings]]--> now have a grammar).
3. If your widget exec'd or read files directly, switch to `host.exec` / `host.readFile` and keep the permission, or
   leave the direct calls and accept the [linter](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20linter%20is%20in%20programming%20and%20what%20kinds%20of%20mistakes%20it%20catches.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[linter|linter]]--> warning.
4. Set `refreshInterval` to what you need. If you relied on a 5 s tick, say so explicitly (and reconsider).
5. Move constants users may want to change into `settings`.

## Dual manifest (for packages that must work on old and new systems)

Put **both** keys: `"spec": 1, "apiVersion": 2`. Old [hosts](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|hosts]]--> read it as v1 and ignore the rest; new hosts read it as v2.
Write the code so it runs in both (`host.settings?.get('x') ?? DEFAULT`, `host.storage?.…`). The codexbar widget does
this. A `spec` other than 1 without `apiVersion` is an error.

## Compatibility rules

* A host supports a list of API majors (now 1 and 2). A [manifest](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20JSON%20manifest%20is%20and%20what%20it%20is%20for%20in%20an%20application%20or%20plugin.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[manifest|manifest]]--> whose `apiVersion` is not supported is skipped with a
  message. `minApi` ("2.0") lets a widget require a newer minor.
* Within a major, additions are backwards compatible (new optional fields, new `host` members); anything else bumps the
  major. Old majors stay supported as long as the changelog says so.
