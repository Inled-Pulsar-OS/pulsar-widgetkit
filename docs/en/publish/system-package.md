# 5.3 System package: Arch and Debian

There is another way to distribute a [widget](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|widget]]-->: as a **package of your distribution**, installed with `pacman` ([Arch](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20pacman%20is%20on%20Arch%20Linux%20and%20how%20you%20install%20a%20package%20with%20pacman%20-S.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[pacman|Arch]]-->) or `apt` ([Debian](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20.deb%20package%20on%20Debian%20and%20Ubuntu%20is%20and%20what%20the%20control%20file%20contains.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[debian|Debian]]--> and derivatives). A [package manager](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20package%20manager%20on%20Linux%20%28pacman%2C%20apt%29%20is%20and%20why%20it%20beats%20downloading%20loose%20installers.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[package-manager|package manager]]--> is the program that installs, updates and removes software for the whole system, verifying its signatures.

## When it makes sense

* You want the widget to come **preinstalled** or to be installed for **all users**.
* You prefer the system to update it along with everything else.
* A distribution team maintains it.

Important differences from `pulsar-widget install`:

| | `pulsar-widget install` | System package |
|---|---|---|
| For whom | one user | all users |
| Folder | `~/.local/share/pulsar-widgets/<id>/` | `/usr/share/pulsar-widgets/<id>/` |
| [Permissions](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20permission%20is%20in%20an%20app%20or%20plugin%20and%20what%20declaring%20permissions%20and%20asking%20for%20consent%20means.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[permission|Permissions]]--> | you accept them when installing | **granted in advance**: you trusted it when installing the package |
| Who verifies | `pulsar-widget` ([hash](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20cryptographic%20hash%20is%20and%20how%20it%20is%20used%20to%20check%20a%20file%20has%20not%20changed.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[hash|hash]]-->, optional signature) | `pacman`/`apt` ([repository](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20git%20repository%20is%20and%20what%20it%20is%20for%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[repository|repository]]--> signatures) |

If you have **the same id** in both folders, the user's wins. The [host](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|host]]--> watches both: installing or removing the package updates the gallery **without logging out**.

## Package rules

* Name: `pulsar-widget-<name>` (here, `pulsar-widget-clock`).
* Install **only one folder**, `/usr/share/pulsar-widgets/<id>/`, and nothing else (no scripts or services).
* Depend on `pulsaros-gnome` (the [desktop](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20desktop%20of%20an%20operating%20system%20is%20and%20what%20it%20is%20made%20of%2C%20with%20a%20GNOME%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[desktop|desktop]]-->, the widget host and the Notification Centre) and, if your widget uses `exec:`, the program goes as a [dependency](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20dependency%20is%20in%20software%20and%20the%20difference%20between%20a%20required%20and%20an%20optional%20one.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[dependency|dependency]]--> (`optdepends` on Arch, `Recommends` on Debian).
* Architecture: `any` / `all`, because it is only text.
* The package version (`pkgver`) must be **equal** to the `version` in `widget.json`.
* The [licence](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20software%20licence%20is%20and%20the%20differences%20between%20MIT%2C%20GPL%20and%20CC0%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[licence|licence]]--> travels with the package.

## The starting tree

```
pulsar-widget-clock-1.0.0/
└── usr/share/pulsar-widgets/org.example.clock/
    ├── widget.json
    ├── widget.js
    ├── icon.svg
    └── LICENSE
```

It is created by copying the [widget folder](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20package%20or%20plugin%20as%20a%20folder%20with%20a%20manifest%20and%20a%20code%20file%20is.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget-folder|widget folder]]-->:

```sh
mkdir -p pulsar-widget-clock-1.0.0/usr/share/pulsar-widgets
cp -r examples/org.example.clock pulsar-widget-clock-1.0.0/usr/share/pulsar-widgets/
```

## Arch Linux: `PKGBUILD`

A [PKGBUILD](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20PKGBUILD%20is%20on%20Arch%20Linux%20and%20what%20it%20contains%2C%20with%20a%20simple%20commented%20example.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[pkgbuild|PKGBUILD]]--> is the recipe of the package: name, version, where the code comes from and how it is installed.

<!-- pkgbuild -->
```bash
# Maintainer: Your Name <you@example.org>
pkgname=pulsar-widget-clock
pkgver=1.0.0                     # same as "version" in widget.json
pkgrel=1
pkgdesc="Simple clock widget for Pulsar WidgetKit: desktop and Notification Centre"
arch=(any)
url="https://example.org/clock"
license=(CC0-1.0)
depends=(pulsaros-gnome)
source=("$pkgname-$pkgver.tar.gz")
sha256sums=(SKIP)                # put the real hash in a published version

package() {
    cd "$srcdir/$pkgname-$pkgver"
    _id=org.example.clock
    find "usr/share/pulsar-widgets/$_id" -type f -print0 | while IFS= read -r -d '' f; do
        install -Dm644 "$f" "$pkgdir/$f"
    done
    install -Dm644 "usr/share/pulsar-widgets/$_id/LICENSE" "$pkgdir/usr/share/licenses/$pkgname/LICENSE"
}
```

Line by line:

| Line | What it does |
|---|---|
| `pkgname`, `pkgver`, `pkgrel` | the name, the widget's version, and the **package** revision (raise it if you only fix the packaging) |
| `arch=(any)` | does not depend on the processor |
| `depends=(pulsaros-gnome)` | needs the Pulsar desktop |
| `source=(…)`, `sha256sums=(SKIP)` | the [tarball](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20.tar.gz%20tarball%20is%20on%20Linux%20and%20how%20to%20create%20and%20open%20one%20from%20the%20terminal.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[tarball|tarball]]--> with the code. `SKIP` does not check the hash: **put the real one in** when publishing (`sha256sum` of the tarball) |
| `package()` | copies every file to `$pkgdir` (the fake tree that becomes the package). `install -Dm644` creates the folders and leaves read-only permissions for everyone else |

If the widget uses `exec:upower`, add `optdepends=('upower: the program this widget runs')`. If it depends on it for essential things, put it in `depends`.

It is built on **your** machine (this guide does not run it):

```sh
tar czf pulsar-widget-clock-1.0.0.tar.gz pulsar-widget-clock-1.0.0
makepkg -si
```

The alternative: download the `.pulsarwidget` as `source` and unzip it into `$pkgdir/usr/share/pulsar-widgets/`, so that the package carries **exactly the bytes** whose hash you published.

## Debian and derivatives: `DEBIAN/control`

The `control` file is the package's card:

<!-- debcontrol -->
```
Package: pulsar-widget-clock
Version: 1.0.0
Section: gnome
Priority: optional
Architecture: all
Maintainer: Your Name <you@example.org>
Depends: pulsaros-gnome
Description: Simple clock widget for Pulsar WidgetKit: desktop and Notification Centre
 The time in big letters. Your first widget that does something.
```

(The lines of the long description start with **one space**. It matters.)

It is built with `dpkg-deb`:

```sh
mkdir -p staging
cp -r pulsar-widget-clock-1.0.0/usr staging/
mkdir -p staging/DEBIAN && cp DEBIAN-control staging/DEBIAN/control    # the file above, saved as DEBIAN-control
chmod -R go-w staging && find staging -type d -exec chmod 755 {} +
dpkg-deb --root-owner-group --build staging pulsar-widget-clock_1.0.0_all.deb
```

If your licence requires it, add `usr/share/doc/pulsar-widget-clock/copyright`.

To see what it contains: `dpkg-deb --contents pulsar-widget-clock_1.0.0_all.deb`.

## Check the result

With the package installed, the widget is a system one:

```sh
pulsar-widget list
pulsar-widget validate -W /usr/share/pulsar-widgets/org.example.clock
pulsar-widget enable org.example.clock
```

`list` will show it with origin `system`.

## Checklist

* The folder is named like the `id`; `pkgver` equals `version`.
* `pulsar-widget validate -W` is clean on the installed folder.
* The licence travels in the package.
* The permissions are the minimum, and the description says why.

More real examples of this pattern: the `pulsar-widget-codexbar` package in the PKG repository. The `pulsar-widget` program itself is distributed as the `pulsar-widgetkit` package.

Next: [6. Reference](../reference.md).
