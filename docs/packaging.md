# Packaging a widget for Arch and Debian

A system package installs one folder into `/usr/share/pulsar-widgets/<id>/` and nothing else (no scripts, no
services). [Widgets](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20desktop%20widget%20is%20and%20what%20it%20is%20for%2C%20with%20examples%20like%20a%20clock%20or%20the%20weather.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[widget|Widgets]]--> installed this way are **implicitly granted** their [permissions](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20permission%20is%20in%20an%20app%20or%20plugin%20and%20what%20declaring%20permissions%20and%20asking%20for%20consent%20means.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[permission|permissions]]--> (see
[permissions.md](permissions.md)), because the user trusts the package. The [host](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20%27host%27%20means%20in%20programming%2C%20as%20a%20program%20that%20runs%20other%20people%27s%20code%20%28plugins%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[host|host]]--> watches the directory, so installing
or removing the package updates the gallery without logging out.

Name: `pulsar-widget-<name>`. [Dependencies](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20dependency%20is%20in%20software%20and%20the%20difference%20between%20a%20required%20and%20an%20optional%20one.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[dependency|Dependencies]]-->: `pulsaros-gnome` (the [shell](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20the%20shell%20is%20on%20Linux%20%28bash%29%20and%20why%20building%20commands%20by%20joining%20user%20text%20is%20dangerous%20%28command%20injection%29.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[shell|shell]]-->, Liquid Glass and the Notification Centre), plus
the tool you declared with `exec:` (an `optdepends` on [Arch](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20pacman%20is%20on%20Arch%20Linux%20and%20how%20you%20install%20a%20package%20with%20pacman%20-S.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[pacman|Arch]]-->, `Recommends` on [Debian](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20.deb%20package%20on%20Debian%20and%20Ubuntu%20is%20and%20what%20the%20control%20file%20contains.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[debian|Debian]]-->). Architecture: `any` / `all`.

Source tree:

```
pulsar-widget-hello/
└── usr/share/pulsar-widgets/org.example.hello/{widget.json,widget.js,icon.svg,LICENSE,locale/}
```

## Arch: `PKGBUILD` template

```bash
# Maintainer: Your Name <you@example.org>
pkgname=pulsar-widget-hello
pkgver=1.0.0                     # keep equal to "version" in widget.json
pkgrel=1
pkgdesc="Hello widget for Pulsar WidgetKit: desktop and Notification Centre"
arch=(any)
url="https://example.org/hello"
license=(GPL3)
depends=(pulsaros-gnome)
# optdepends=('codexbar: the program this widget runs')
source=("$pkgname-$pkgver.tar.gz")
sha256sums=(SKIP)                # use the real hash for a release

package() {
    cd "$srcdir/$pkgname-$pkgver"
    _id=org.example.hello
    find "usr/share/pulsar-widgets/$_id" -type f -print0 | while IFS= read -r -d '' f; do
        install -Dm644 "$f" "$pkgdir/$f"
    done
    install -Dm644 "usr/share/pulsar-widgets/$_id/LICENSE" "$pkgdir/usr/share/licenses/$pkgname/LICENSE"
}
```

Alternative: download the `.pulsarwidget` as the `source` and unzip it into `$pkgdir/usr/share/pulsar-widgets/`; the
package then ships the exact bytes you hashed.

## Debian: `DEBIAN/control` template

```
Package: pulsar-widget-hello
Version: 1.0.0
Section: gnome
Priority: optional
Architecture: all
Maintainer: Your Name <you@example.org>
Depends: pulsaros-gnome
Description: Hello widget for Pulsar WidgetKit: desktop and Notification Centre
 A greeting, the time and a counter. Starting point for your own widget.
```

```sh
mkdir -p staging && cp -r usr DEBIAN staging/
chmod -R go-w staging && find staging -type d -exec chmod 755 {} +
dpkg-deb --root-owner-group --build staging pulsar-widget-hello_1.0.0_all.deb
```

Add `usr/share/doc/pulsar-widget-hello/copyright` if your [licence](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20software%20licence%20is%20and%20the%20differences%20between%20MIT%2C%20GPL%20and%20CC0%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[licence|licence]]--> needs it.

## Checklist

* folder name == `id`; `pkgver` == [manifest](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20JSON%20manifest%20is%20and%20what%20it%20is%20for%20in%20an%20application%20or%20plugin.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[manifest|manifest]]--> `version`;
* `pulsar-widget validate -W` clean on the installed folder;
* the licence file is in the package;
* the permissions are the narrowest that work, and the description says why.

Real examples: `pulsar-widget-codexbar` in the PKG [repository](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20git%20repository%20is%20and%20what%20it%20is%20for%2C%20for%20beginners.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[repository|repository]]-->. The [CLI](https://www.google.com/search?udm=50&q=Explain%20to%20me%20like%20I%27m%20a%20beginner%20what%20a%20CLI%20%28command-line%20interface%29%20tool%20is%20and%20how%20it%20differs%20from%20an%20app%20with%20windows.%20Use%20an%20everyday%20analogy%20and%20a%20very%20simple%20example%2C%20and%20don%27t%20assume%20I%20know%20anything. "Explain it with Google's AI (AI Mode)")<!--[[cli|CLI]]--> itself ships as the `pulsar-widgetkit` package.
