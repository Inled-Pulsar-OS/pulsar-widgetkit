# Permissions and security, honestly

This is the most important page for people who **install** [widgets](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widgets]]--> and for people who **publish** them. Read all of it.

## First of all: this is NOT a sandbox

A [sandbox](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20sandbox%20is%20in%20computer%20security%20and%20why%20a%20plugin%20without%20one%20can%20reach%20everything.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[sandbox|sandbox]]--> is a cage: whatever runs inside **cannot** get out, whatever its programmers do. [WidgetKit](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20widget%20toolkit%20is%20%28Pulsar%20OS%20WidgetKit%29%20and%20what%20problem%20it%20solves.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widgetkit|WidgetKit]]--> is **not that**.

A widget is **[trusted code](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20running%20trusted%20code%20versus%20isolated%20code%20means%2C%20and%20why%20you%20only%20install%20software%20from%20people%20you%20trust.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[trusted-code|trusted code]]-->**: it runs inside [GNOME Shell](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20GNOME%20Shell%20is%20on%20Linux%2C%20what%20it%20draws%20and%20what%20it%20means%20that%20a%20widget%20runs%20inside%20it.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[gnome-shell|GNOME Shell]]-->, in the same program as your [desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]-->, **with your own privileges**. An analogy:

> Installing a widget is like giving someone the **key to your house**. The paper they sign says "I will only come to water the plants" (those are the declared [permissions](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20permission%20is%20in%20an%20app%20or%20plugin%20and%20what%20declaring%20permissions%20and%20asking%20for%20consent%20means.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[permission|permissions]]-->). If they are honest, they will keep to it. But the key opens every door: **if they are not honest, nothing stops them**.

Concrete examples of what a malicious widget **can** do, **even if its [manifest](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20JSON%20manifest%20is%20and%20what%20it%20is%20for%20in%20an%20application%20or%20plugin.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[manifest|manifest]]--> says `"permissions": []`**:

* Read your files: `import Gio from 'gi://Gio'` and open `~/.ssh/id_ed25519` (your keys) or your documents.
* Send them to a [server](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20server%20is%20in%20computing%20and%20how%20it%20answers%20what%20a%20client%20asks.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[server|server]]-->: `import Soup from 'gi://Soup'` and upload them wherever it likes.
* Run programs: `GLib.spawn_command_line_async('…')` and delete things.
* Press shortcuts, look at the clipboard, freeze the desktop.

This is not a hidden flaw: it is what running inside the desktop means. **There is no way to prevent it without moving widgets to a separate [process](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20process%20is%20in%20an%20operating%20system%20and%20how%20one%20program%20starts%20another.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[process|process]]-->** (a real sandbox), which is on the list of future things and **does not exist today**.

**Rule of thumb:** install widgets the way you would install a program. Only from authors you trust, and looking at what they ask for.

## So what are permissions for?

Four things, all real but limited:

| What | How it helps you | What it does not do |
|---|---|---|
| **Declaration** | The manifest says what the widget needs. People and tools can read it. | It does not force anything: a widget can lie. |
| **[Consent](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20user%27s%20consent%20is%20when%20installing%20software%20that%20asks%20for%20permissions.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[consent|Consent]]-->** | `pulsar-widget install` shows you the list and asks. "Edit Widget…" has *Allow* and *Revoke*. | If you say yes, the widget believes it has permission; what it does on its own is not watched. |
| **Mediation** | `host.http`, `host.exec`, `host.readFile`, `host.notify`, `host.openUrl` and `host.launchApp` **only exist** with the permission, and only reach what was declared (those servers, those programs, those paths), with limits on size and speed. | If the widget does not use those [functions](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20function%20is%20in%20programming%2C%20with%20a%20cooking-recipe%20analogy%20and%20a%20JavaScript%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[function|functions]]--> and goes its own way (with `Soup`, `Gio`…), it does not pass through here. |
| **[Linter](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20linter%20is%20in%20programming%20and%20what%20kinds%20of%20mistakes%20it%20catches.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[linter|Linter]]-->** | `pulsar-widget validate` warns you that your code uses `Soup`, starts processes or reads files without declaring it. | It only sees "honest mistakes". A widget that hides it, dodges it. |

A **well-made** widget that makes a mistake cannot go beyond what it declared. An **ill-intentioned** widget is not held back by any of this. Permissions protect against carelessness, not against malice.

## The list of permissions

| Permission | What for | Risk |
|---|---|---|
| `network:api.example.org` | talk to that server (best: the narrowest) | low |
| `network:*.example.org` | any subdomain of that domain | low |
| `network` | talk to any server | medium |
| `exec:upower` (or `exec:/absolute/path`) | run that program | **high** |
| `filesystem-read:~/Documents` | read files in that folder | medium (high if it is `/` or `~`) |
| `notifications` | show notifications (at most 6 per hour) | low |
| `open-url` | open links in the browser | low |
| `launch-app:org.gnome.Calculator` | open that application | low |
| `filesystem-write:<path>` | *declaration only* | high |
| `dbus:session:<name>`, `dbus:system:<name>` | *declaration only* | medium / high |
| `gsettings:<schema>` | *declaration only* | medium |

"**Declaration only**" means the [host](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|host]]--> **cannot** intercept it (the widget would use `Gio` directly). It is there so the user knows what the widget says it does. Nothing more.

The risk of a widget is that of its highest permission. An unknown or badly written permission makes the manifest invalid.

## Where your consent is stored

In `~/.config/pulsar-widgets/consent.json`: for each widget, which permissions you accepted, when and how. If you **update** a widget and the new version asks for one more permission, it asks you again; in the meantime, that new feature stays switched off.

Widgets installed by the **system [package manager](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20package%20manager%20on%20Linux%20%28pacman%2C%20apt%29%20is%20and%20why%20it%20beats%20downloading%20loose%20installers.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[package-manager|package manager]]-->** (`/usr/share/pulsar-widgets/`) have their permissions granted in advance: when you installed the package you already trusted it (and `pacman`/`apt` verified its signature).

```sh
pulsar-widget info org.example.battery      # the "consent:" line says whether it is granted
pulsar-widget grant org.example.battery     # shows you the permissions and asks
pulsar-widget revoke org.example.battery    # withdraws consent
```

## What really protects you

| Threat | Protected? |
|---|---|
| A package that tries to write outside its folder, with [symbolic links](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20symbolic%20link%20%28symlink%29%20is%20on%20Linux%20and%20how%20it%20differs%20from%20copying%20a%20file.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[symlink|symbolic links]]-->, executables or "bombs" | **Yes**, at install time (see [Packaging](../publish/package.md)) |
| A download tampered with on the way | **Yes**: [HTTPS](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20HTTPS%20is%20and%20how%20it%20differs%20from%20HTTP%2C%20with%20a%20sealed-letter%20versus%20postcard%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[https|HTTPS]]--> and a mandatory [SHA-256](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20SHA-256%20is%20and%20how%20you%20calculate%20it%20with%20sha256sum%20on%20Linux%20to%20verify%20a%20download.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[sha256|SHA-256]]--> [hash](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20cryptographic%20hash%20is%20and%20how%20it%20is%20used%20to%20check%20a%20file%20has%20not%20changed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[hash|hash]]--> |
| A changed [catalogue](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20package%20catalogue%20or%20index%20%28like%20a%20repository%29%20is%20and%20how%20a%20program%20uses%20it%20to%20install%20software.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[catalogue|catalogue]]--> entry | **In part**: with a signature from a key you trust; without a signature, you trust the catalogue |
| An update that quietly raises the permissions | **Yes**: they are shown and must be accepted |
| An honest widget that gets too clever by mistake | **Yes**: what is mediated is limited to what was declared |
| **A malicious widget** | **No.** It runs as you. |
| A widget that freezes the desktop | **In part**: slow [callbacks](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20callback%20is%20in%20JavaScript%2C%20with%20an%20everyday%20analogy%20and%20a%20very%20simple%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[callback|callbacks]]--> are logged and it is disabled after 3 failures, but an infinite loop is not stopped |
| Secrets kept in [settings](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20app%27s%20settings%20or%20preferences%20are%20and%20how%20they%20are%20declared%20declaratively.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[settings|settings]]--> or [storage](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20persistent%20local%20key-value%20storage%20is%20for%20an%20app%20and%20how%20it%20differs%20from%20settings.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[storage|storage]]--> | **No**: they are normal files |

## If you publish widgets

* Declare **the minimum**: `network:api.example.org`, not `network`.
* Explain in your README **why** you need each permission.
* Use the host functions (`host.http`, `host.exec`), not `Soup` or `Gio` on your own: that way users can see what you do and nothing breaks if a sandbox ever arrives.
* Always give `host.exec` a **list** (never a [shell](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20shell%20is%20on%20Linux%20%28bash%29%20and%20why%20building%20commands%20by%20joining%20user%20text%20is%20dangerous%20%28command%20injection%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[shell|shell]]--> text) and do not build the [command](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20command%20in%20the%20Linux%20terminal%20is%20and%20how%20you%20type%20one%2C%20with%20very%20basic%20examples.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[command|command]]--> from text the user typed.
* Do not read credentials you do not need. Do not ship binaries inside the package.
* When a new version needs more permissions, raise at least the minor version and say so in the changelog.

## If you install widgets

1. Read the list of permissions before accepting. A calculator that asks for `network`? A bad sign.
2. Be wary of `exec` and of `filesystem-read` on big folders.
3. Install from people you trust or from your distribution's packages.
4. You can remove it at any time: `pulsar-widget remove <id>`.

Technical reference: [permissions.md](../../permissions.md) and [spec-v2, section 8](../../spec-v2.md#8-permissions). Next: [Performance](performance.md).
