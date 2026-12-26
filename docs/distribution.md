# Distribution and publishing

Nothing here uploads anything for you. [WidgetKit](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20widget%20toolkit%20is%20%28Pulsar%20OS%20WidgetKit%29%20and%20what%20problem%20it%20solves.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widgetkit|WidgetKit]]--> has no central store: a **[catalogue](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20package%20catalogue%20or%20index%20%28like%20a%20repository%29%20is%20and%20how%20a%20program%20uses%20it%20to%20install%20software.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[catalogue|catalogue]]-->** is a static `index.json` that
anyone can host (any web [server](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20server%20is%20in%20computing%20and%20how%20it%20answers%20what%20a%20client%20asks.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[server|server]]-->, GitHub Pages, an S3 bucket). The [default](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20default%20value%20is%20in%20a%20program%27s%20configuration%20and%20why%20choosing%20a%20good%20one%20matters.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[default-value|default]]--> catalogue [URL](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20parts%20of%20a%20URL%20are%20%28protocol%2C%20server%2C%20path%2C%20parameters%29%2C%20explained%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[url|URL]]--> built into the [CLI](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20CLI%20%28command-line%20interface%29%20tool%20is%20and%20how%20it%20differs%20from%20an%20app%20with%20windows.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[cli|CLI]]-->,
`https://hosted.inled.es/pulsar-widgets/index.json`, is **not published yet**; until it is, point the CLI at yours.

## The `.pulsarwidget` file

A [zip](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20ZIP%20format%20is%20and%20how%20file%20compression%20works%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[zip|zip]]--> with exactly one top-level folder named after the [widget](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widget]]--> id:

```
org.example.hello-1.0.0.pulsarwidget
└── org.example.hello/widget.json, widget.js, icon.svg, locale/…
```

`pulsar-widget pack <folder>` builds it reproducibly (sorted entries, fixed 1980-01-01 timestamps, mode 0644, stored
without compression tricks) so the same source always gives the same [SHA-256](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20SHA-256%20is%20and%20how%20you%20calculate%20it%20with%20sha256sum%20on%20Linux%20to%20verify%20a%20download.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[sha256|SHA-256]]-->, and writes
`<file>.pulsarwidget.sha256` next to it. Optional: `--sign gpg --key <keyid>` (writes `.asc`) or
`--sign minisign --key <secret-key-file>` (writes `.minisig`).

### Install checks

`pulsar-widget install` refuses the [archive](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20compressed%20archive%20%28zip%29%20is%20and%20why%20you%20bundle%20several%20files%20into%20one.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[archive|archive]]--> if any of these fail (each has a [test](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20automated%20%28unit%29%20test%20is%20in%20programming%20and%20why%20people%20write%20them.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[unit-test|test]]-->):

* archive over 10 MiB, more than 200 files, a file over 5 MiB, more than 20 MiB unpacked, compression ratio over 500 for
  files over 1 MiB (bombs);
* a path that is absolute, has `..`, backslashes, NUL, a drive letter, hidden components, more than 6 levels or 200
  characters, characters outside `[A-Za-z0-9._@+-]` per component, or case-insensitive duplicates (zip-slip);
* a second top-level entry, or a top-level folder different from the [manifest](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20JSON%20manifest%20is%20and%20what%20it%20is%20for%20in%20an%20application%20or%20plugin.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[manifest|manifest]]--> `id`;
* [symlinks](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20symbolic%20link%20%28symlink%29%20is%20on%20Linux%20and%20how%20it%20differs%20from%20copying%20a%20file.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[symlink|symlinks]]-->, devices, FIFOs, executable bits, encrypted entries;
* file types outside the allow-list in [manifest.md](manifest.md#package-contents);
* an invalid manifest (the same [validation](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20it%20means%20to%20validate%20a%20configuration%20file%20and%20why%20it%20is%20useful%20before%20running%20a%20program.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[validate|validation]]--> as `pulsar-widget validate`), or a missing entry file;
* a SHA-256 that does not match when one is required.

It unpacks into a temporary folder and moves it into place only after everything passed, so a failed install leaves
nothing behind. Then it shows author, [licence](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20software%20licence%20is%20and%20the%20differences%20between%20MIT%2C%20GPL%20and%20CC0%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[licence|licence]]-->, version and [permissions](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20permission%20is%20in%20an%20app%20or%20plugin%20and%20what%20declaring%20permissions%20and%20asking%20for%20consent%20means.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[permission|permissions]]--> and asks to confirm (`-y` skips the question,
never the checks). It records [consent](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20user%27s%20consent%20is%20when%20installing%20software%20that%20asks%20for%20permissions.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[consent|consent]]--> for the permissions you approved.

## Catalogue format

[`schema/index.schema.json`](../schema/index.schema.json). Example:

```json
{
  "indexVersion": 1,
  "name": "Example catalogue",
  "generated": "2026-12-26T10:00:00Z",
  "widgets": [
    {
      "id": "org.example.hello",
      "name": "Hello",
      "description": "A greeting and the time.",
      "author": "Your Name <you@example.org>",
      "license": "GPL-3.0-or-later",
      "versions": [
        { "version": "1.0.0", "apiVersion": 2, "minApi": "2.0",
          "url": "org.example.hello-1.0.0.pulsarwidget",
          "sha256": "<64 hex characters>", "size": 4121,
          "signature": "org.example.hello-1.0.0.pulsarwidget.asc",
          "hosts": ["desktop", "nc"], "permissions": [], "released": "2026-12-26", "yanked": false }
      ]
    }
  ]
}
```

* `url` and `signature` are `https://…` or relative to the index. Plain `http://` is accepted only for loopback (tests).
  Redirects are re-checked against the same rules.
* `sha256` is **mandatory**; the CLI refuses an entry without it, and compares it with the downloaded bytes before
  anything is unpacked.
* `yanked: true` hides a version from install and update (an existing install keeps working).
* The permissions in the index are only for display and search; the manifest inside the archive decides.
* Build it from a folder of `.pulsarwidget` files: `pulsar-widget index ./releases -o ./releases/index.json --name "My widgets"`
  (add `--base-url https://example.org/widgets/` for absolute URLs). It reads each manifest and computes the [hash](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20cryptographic%20hash%20is%20and%20how%20it%20is%20used%20to%20check%20a%20file%20has%20not%20changed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[hash|hash]]-->, size
  and permissions.

## Installing

```sh
pulsar-widget catalog add https://example.org/widgets/index.json     # stored in ~/.config/pulsar-widgets/config.json
pulsar-widget search weather
pulsar-widget install org.example.hello                              # newest compatible version
pulsar-widget install org.example.hello --version 1.0.0
pulsar-widget install https://example.org/x.pulsarwidget --sha256 <hash>   # a direct URL always needs the hash
pulsar-widget install ./x.pulsarwidget                               # a local file
pulsar-widget update --check        # exit status 2 when updates exist
pulsar-widget update --all
```

`PULSAR_WIDGET_CATALOG=url1,url2` overrides the list for one [command](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20command%20in%20the%20Linux%20terminal%20is%20and%20how%20you%20type%20one%2C%20with%20very%20basic%20examples.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[command|command]]-->. TLS certificates are always verified.
A version whose `minApi` is newer than the [host](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|host]]-->, or whose `apiVersion` the host does not support, is not offered.

## Signatures (optional, but recommended)

Trust is explicit. List the keys you trust in `~/.config/pulsar-widgets/config.json`:

```json
{ "catalogs": ["https://example.org/widgets/index.json"],
  "trustedKeys": { "gpg": ["FINGERPRINT"], "minisign": ["RWQ…public key…"] },
  "requireSignature": false }
```

With `requireSignature: true` (or `--require-signature`) an unsigned or wrongly signed archive is refused. [gpg](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20GPG%20%28GnuPG%29%20is%20and%20how%20you%20sign%20a%20file%20with%20a%20key%2C%20step%20by%20step%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[gpg|gpg]]--> is
verified through `gpg --status-fd` and must report a valid signature by a trusted fingerprint. [minisign](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20minisign%20is%20and%20how%20it%20differs%20from%20gpg%20for%20signing%20files.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[minisign|minisign]]--> needs the
`minisign` tool; **the minisign path has not been tested on the development machine** (not installed), only gpg is.
`pulsar-widget verify <file> [--sha256 H] [--sig FILE]` checks an archive without installing it.

## Publishing checklist

1. `pulsar-widget validate -W <folder>` is clean; test on a real [desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]--> ([testing.md](testing.md)).
2. Bump `version` ([semantic versioning](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20semantic%20versioning%20%28semver%29%20MAJOR.MINOR.PATCH%20is%20and%20when%20to%20bump%20each%20number.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[semver|semantic versioning]]-->; a new permission deserves at least a minor bump and a note in the changelog).
3. `pulsar-widget pack`, keep the printed SHA-256.
4. Sign it, if you can.
5. Upload the `.pulsarwidget`, its `.sha256` and signature to your host, regenerate `index.json` with `pulsar-widget index`,
   upload it. Never overwrite an existing version file: publish a new version, or mark the old one `yanked`.
6. Test as a user: `pulsar-widget install <id>` from a clean account.

See [packaging.md](packaging.md) to ship the same widget as an [Arch](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20pacman%20is%20on%20Arch%20Linux%20and%20how%20you%20install%20a%20package%20with%20pacman%20-S.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[pacman|Arch]]--> or [Debian](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20.deb%20package%20on%20Debian%20and%20Ubuntu%20is%20and%20what%20the%20control%20file%20contains.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[debian|Debian]]--> package.
