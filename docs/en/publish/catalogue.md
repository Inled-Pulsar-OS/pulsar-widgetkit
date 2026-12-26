# 5.2 The catalogue: let others find and install your widgets

There is no central store. A [catalogue](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20package%20catalogue%20or%20index%20%28like%20a%20repository%29%20is%20and%20how%20a%20program%20uses%20it%20to%20install%20software.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[catalogue|catalogue]]--> is **a text file** (`index.json`) that anyone can host on any website (your [server](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20server%20is%20in%20computing%20and%20how%20it%20answers%20what%20a%20client%20asks.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[server|server]]-->, GitHub Pages…). It says: "these [widgets](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widgets]]--> exist, they are downloaded here and this is their [hash](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20cryptographic%20hash%20is%20and%20how%20it%20is%20used%20to%20check%20a%20file%20has%20not%20changed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[hash|hash]]-->". Whoever wants to use your catalogue tells `pulsar-widget`.

> Honest status: the [default](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20default%20value%20is%20in%20a%20program%27s%20configuration%20and%20why%20choosing%20a%20good%20one%20matters.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[default-value|default]]--> catalogue the program comes pre-configured with (`https://hosted.inled.es/pulsar-widgets/index.json`) **is not published yet**. Until it is, each person adds their own with `pulsar-widget catalog add`.

## Step 1. A folder with your versions

```
releases/
├── org.example.clock-1.0.0.pulsarwidget
├── org.example.clock-1.0.0.pulsarwidget.asc     (if you signed it)
└── org.example.greeting-1.0.0.pulsarwidget
```

## Step 2. Generate the index

```sh
pulsar-widget index releases -o releases/index.json --name "My widgets"
```

```
wrote releases/index.json: 2 widget(s). Nothing was uploaded; publish the folder yourself.
```

It reads every `.pulsarwidget`, takes its [manifest](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20JSON%20manifest%20is%20and%20what%20it%20is%20for%20in%20an%20application%20or%20plugin.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[manifest|manifest]]-->, calculates its hash and size, and writes this (shortened):

```json
{
  "indexVersion": 1,
  "name": "My widgets",
  "widgets": [
    {
      "id": "org.example.clock",
      "name": { "en": "Simple clock", "es": "Reloj sencillo" },
      "versions": [
        {
          "version": "1.0.0",
          "apiVersion": 2,
          "url": "org.example.clock-1.0.0.pulsarwidget",
          "sha256": "544d90d00c792035c2ef910c0c52735d610e080359c9436fa14243b17fac7e7a",
          "size": 3381,
          "hosts": ["desktop", "nc"],
          "permissions": [],
          "signature": "org.example.clock-1.0.0.pulsarwidget.asc"
        }
      ]
    }
  ]
}
```

What matters:

* `url` and `signature` are full `https://…` addresses or **relative to the index** (as above). With `--base-url https://example.org/widgets/` they come out complete.
* `sha256` is **mandatory**: without it, the program refuses to install. It is compared with what was downloaded before anything is opened.
* `permissions` in the index is **only for display and search**; what rules is the manifest inside the [archive](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20compressed%20archive%20%28zip%29%20is%20and%20why%20you%20bundle%20several%20files%20into%20one.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[archive|archive]]-->.
* A version can be marked `"yanked": true` so it is no longer offered (people who already have it keep it).

## Step 3. Upload it

Upload the **whole folder** `releases/` to a web server with [HTTPS](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20HTTPS%20is%20and%20how%20it%20differs%20from%20HTTP%2C%20with%20a%20sealed-letter%20versus%20postcard%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[https|HTTPS]]-->. `pulsar-widget` never uploads anything for you, and it requires `https://` (the only [exception](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20error%20or%20exception%20is%20in%20programming%20and%20how%20to%20read%20an%20error%20message%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[error|exception]]--> is `http://` to your own computer, for [tests](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20automated%20%28unit%29%20test%20is%20in%20programming%20and%20why%20people%20write%20them.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[unit-test|tests]]-->) and always verifies certificates.

## Step 4. Use it (as a user)

```sh
pulsar-widget catalog add https://example.org/widgets/index.json
pulsar-widget search clock
pulsar-widget install org.example.clock
```

```
org.example.clock  1.0.0  Simple clock: The time in big letters. Your first widget that does something.
```

`install` downloads, **checks the hash**, checks the structure, shows author, [licence](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20software%20licence%20is%20and%20the%20differences%20between%20MIT%2C%20GPL%20and%20CC0%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[licence|licence]]--> and [permissions](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20permission%20is%20in%20an%20app%20or%20plugin%20and%20what%20declaring%20permissions%20and%20asking%20for%20consent%20means.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[permission|permissions]]-->, and asks you. Other ways:

```sh
pulsar-widget install org.example.clock --version 1.0.0     # a specific version
pulsar-widget install https://example.org/x.pulsarwidget --sha256 <hash>   # a direct address: the hash is mandatory
pulsar-widget install ./x.pulsarwidget                      # a local file
pulsar-widget update --check                                # any new versions? (exit status 2 if there are)
pulsar-widget update --all                                  # install the new ones
pulsar-widget catalog list                                  # my catalogues
pulsar-widget catalog remove <url>                          # remove one
```

To try a catalogue just once without saving it: `PULSAR_WIDGET_CATALOG=https://… pulsar-widget search clock`.

## Require a signature

In the same `~/.config/pulsar-widgets/config.json`:

```json
{ "catalogs": ["https://example.org/widgets/index.json"],
  "trustedKeys": { "gpg": ["YOUR-KEY-FINGERPRINT"] },
  "requireSignature": true }
```

With `requireSignature: true` (or `--require-signature` in the [command](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20command%20in%20the%20Linux%20terminal%20is%20and%20how%20you%20type%20one%2C%20with%20very%20basic%20examples.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[command|command]]-->), an unsigned archive, or one signed by somebody you do not trust, **is rejected**. With the trusted key configured, this is what you see (real):

```
Signature OK: gpg key 21D40972C2285EBEC5465E6C71DC74DAECBEE0F6
```

If the catalogue carries a signature but you have not configured any trusted key, `install` also stops: `error: signature check failed: no trusted gpg fingerprints configured`.

## What protects you and what does not

| | |
|---|---|
| Someone changes the file on the way | **Yes**: HTTPS + mandatory hash |
| They change the file **and** the index on your server | **Only with a signature** from a key you trust |
| The author is malicious | **No**: read [Permissions and security](../concepts/permissions.md) |

## Publishing checklist

1. `validate -W` clean and tested on a real [desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]-->.
2. New version and `pack`.
3. Signature (if you can).
4. Upload the `.pulsarwidget`, its `.sha256` and signature.
5. Regenerate and upload `index.json`.
6. Test it as a user, from a clean account: `pulsar-widget install <id>`.

Next: [System package (Arch and Debian)](system-package.md).
