# 5.1 Packaging: the `.pulsarwidget` file, its hash and its signature

Your [widget](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widget]]--> works on your computer. For somebody else to use it, you need **a single file** they can download, and a way for them to **trust** that it is the one you published. This page does it step by step with the `org.example.clock` widget from example 1.

## What a `.pulsarwidget` is

An [archive](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20compressed%20archive%20%28zip%29%20is%20and%20why%20you%20bundle%20several%20files%20into%20one.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[archive|archive]]--> file, a [ZIP](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20ZIP%20format%20is%20and%20how%20file%20compression%20works%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[zip|ZIP]]--> with a different extension. Inside, **one single folder** named after the id:

```
org.example.clock-1.0.0.pulsarwidget
└── org.example.clock/
    ├── widget.json
    ├── widget.js
    ├── icon.svg
    └── LICENSE
```

Only files of these types are accepted: `.js .mjs .json .svg .png .jpg .jpeg .webp .txt .md .css` and files called `LICENSE`, `COPYING`, `NOTICE`, `AUTHORS`, `README`. **No executables, [symbolic links](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20symbolic%20link%20%28symlink%29%20is%20on%20Linux%20and%20how%20it%20differs%20from%20copying%20a%20file.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[symlink|symbolic links]]--> or hidden files.** If your widget needs a program, it declares it with `exec:` and depends on its package; it never carries it inside.

## Step 1. Before packaging

```sh
pulsar-widget validate -W examples/org.example.clock
```

It must say `OK`. Raise the `version` in `widget.json` if this is a new version (`1.0.0` → `1.0.1` for fixes; `1.1.0` for new things; `2.0.0` for changes that break things). If you ask for a new [permission](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20permission%20is%20in%20an%20app%20or%20plugin%20and%20what%20declaring%20permissions%20and%20asking%20for%20consent%20means.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[permission|permission]]-->, raise at least the minor version.

## Step 2. Pack it

```sh
pulsar-widget pack examples/org.example.clock -o releases
```

```
releases/org.example.clock-1.0.0.pulsarwidget
sha256 544d90d00c792035c2ef910c0c52735d610e080359c9436fa14243b17fac7e7a
```

It also leaves `releases/org.example.clock-1.0.0.pulsarwidget.sha256`. Packing is **reproducible**: fixed order, fixed dates, fixed permissions. Pack the same content a thousand times and you always get the same file with the same hash.

## What a hash is and what it is for

A [hash](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20cryptographic%20hash%20is%20and%20how%20it%20is%20used%20to%20check%20a%20file%20has%20not%20changed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[hash|hash]]--> (here [SHA-256](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20SHA-256%20is%20and%20how%20you%20calculate%20it%20with%20sha256sum%20on%20Linux%20to%20verify%20a%20download.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[sha256|SHA-256]]-->) is a **fingerprint of a file**: a program reads all its bytes and writes 64 characters. Three properties make it useful:

1. The same file **always** gives the same hash.
2. If you change **a single bit**, the hash changes completely.
3. You cannot build another file with the same hash on purpose.

So you publish "my widget weighs 3381 bytes and its hash is `544d…`". Whoever downloads it calculates the hash of the file that arrived. If it matches, it is **exactly** yours: nobody changed it on the way. You can calculate it by hand:

```sh
sha256sum releases/org.example.clock-1.0.0.pulsarwidget
```

What a hash does **not** prove: *who* made the file. That is what the signature is for.

## Step 3. Sign (optional, recommended)

A [digital signature](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20digital%20signature%20is%20and%20how%20it%20proves%20who%20published%20a%20file%2C%20with%20a%20wax-seal%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[digital-signature|digital signature]]--> proves **who** published something. It works with two mathematical keys ([public and private key](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20public-key%20cryptography%20%28public%20and%20private%20keys%29%20is%2C%20explained%20with%20a%20simple%20analogy.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[public-key|public and private key]]-->): you sign with the **private** one (which only you have) and anybody can check with your **public** one that the signature is yours and the file did not change. Like a wax seal with your ring: anyone can see it is yours; nobody makes it without the ring.

[WidgetKit](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20widget%20toolkit%20is%20%28Pulsar%20OS%20WidgetKit%29%20and%20what%20problem%20it%20solves.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widgetkit|WidgetKit]]--> supports two tools: [gpg](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20GPG%20%28GnuPG%29%20is%20and%20how%20you%20sign%20a%20file%20with%20a%20key%2C%20step%20by%20step%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[gpg|gpg]]--> and [minisign](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20minisign%20is%20and%20how%20it%20differs%20from%20gpg%20for%20signing%20files.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[minisign|minisign]]-->.

```sh
pulsar-widget pack examples/org.example.clock -o releases --sign gpg --key <your-key>
```

```
releases/org.example.clock-1.0.0.pulsarwidget
sha256 544d90d00c792035c2ef910c0c52735d610e080359c9436fa14243b17fac7e7a
signature releases/org.example.clock-1.0.0.pulsarwidget.asc
```

`<your-key>` is the identifier of your gpg key (see it with `gpg --list-secret-keys`). With minisign: `--sign minisign --key <secret-key-file>`, and it produces a `.minisig`.

> Honesty: the **gpg** route is tested end to end (with a temporary key created to [test](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20an%20automated%20%28unit%29%20test%20is%20in%20programming%20and%20why%20people%20write%20them.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[unit-test|test]]--> it). The **minisign** one is written but **could not be tested** on the development machine (it does not have minisign installed).

## Step 4. Check a file: `verify`

```sh
pulsar-widget verify releases/org.example.clock-1.0.0.pulsarwidget
```

```
sha256 544d90d00c792035c2ef910c0c52735d610e080359c9436fa14243b17fac7e7a
structure OK: org.example.clock, 4 file(s)
```

It checks the structure (all the security rules) without installing. If you give it the expected hash and the signature, it checks those too:

```sh
pulsar-widget verify releases/org.example.clock-1.0.0.pulsarwidget \
    --sha256 544d90d00c792035c2ef910c0c52735d610e080359c9436fa14243b17fac7e7a \
    --sig releases/org.example.clock-1.0.0.pulsarwidget.asc
```

For the signature to count, you must say **which keys you trust**. This is done in `~/.config/pulsar-widgets/config.json`:

```json
{ "trustedKeys": { "gpg": ["FULL-KEY-FINGERPRINT"], "minisign": [] } }
```

With no trusted key, the signature **cannot be checked** and `verify --sig` answers `error: no trusted gpg fingerprints configured`. With a trusted key and a good signature: `signature OK: gpg key <fingerprint>`.

Trust is **yours and explicit**: nothing trusts a key just because it comes in the [catalogue](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20package%20catalogue%20or%20index%20%28like%20a%20repository%29%20is%20and%20how%20a%20program%20uses%20it%20to%20install%20software.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[catalogue|catalogue]]-->.

## What `install` checks in every archive

Before touching anything on your disk, `pulsar-widget install` rejects the archive if:

* it weighs more than 10 MiB, has more than 200 files, one file weighs more than 5 MiB, or unpacked it goes over 20 MiB (the "compression bombs": a small file that fills the disk when opened);
* a file name is absolute, contains `..`, backslashes, odd characters or is too long (the "[zip slip](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20zip%20slip%20attack%20%28path%20traversal%29%20is%20in%20compressed%20archives%20and%20how%20it%20is%20avoided.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[zip-slip|zip slip]]-->" trick: a name like `../../.bashrc` that would write **outside** its folder);
* there is more than one main folder, or its name is not the [manifest](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20JSON%20manifest%20is%20and%20what%20it%20is%20for%20in%20an%20application%20or%20plugin.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[manifest|manifest]]-->'s `id`;
* there are symbolic links, devices, executables or encrypted files;
* there are file types outside the allowed list;
* the manifest is not valid or the entry file is missing;
* the hash does not match (when one is required).

It is unpacked into a temporary folder and only moved into place when everything has passed. If something fails, nothing is left half done.

## Ready to publish

1. `validate -W` clean, and tested on a real [desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]--> (see [Reference → Testing](../reference.md)).
2. Version raised.
3. `pack` done and the hash noted.
4. Signed, if you can.
5. Upload the `.pulsarwidget`, its `.sha256` and its signature to a website. **Never overwrite a version already published**: publish a new one, or mark it as withdrawn ("yanked") in the catalogue.

Next: [Catalogue](catalogue.md).
