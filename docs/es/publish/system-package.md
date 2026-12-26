# 5.3 Paquete de sistema: Arch y Debian

Hay otra forma de distribuir un [widget](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20widget%20de%20escritorio%20y%20para%20qu%C3%A9%20sirve%2C%20con%20ejemplos%20como%20un%20reloj%20o%20el%20tiempo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widget|widget]]-->: como un **paquete de tu distribución**, que se instala con `pacman` ([Arch](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20pacman%20en%20Arch%20Linux%20y%20c%C3%B3mo%20se%20instala%20un%20paquete%20con%20pacman%20-S.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[pacman|Arch]]-->) o `apt` ([Debian](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20paquete%20.deb%20en%20Debian%20y%20Ubuntu%20y%20qu%C3%A9%20contiene%20el%20fichero%20control.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[debian|Debian]]--> y derivadas). Un [gestor de paquetes](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20gestor%20de%20paquetes%20en%20Linux%20%28pacman%2C%20apt%29%20y%20por%20qu%C3%A9%20es%20mejor%20que%20descargar%20instaladores%20sueltos.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[package-manager|gestor de paquetes]]--> es el programa que instala, actualiza y quita software de todo el sistema, verificando sus firmas.

## Cuándo conviene

* Quieres que el widget venga **preinstalado** o se instale para **todos los usuarios**.
* Prefieres que lo actualice el sistema junto al resto.
* Lo mantiene un equipo de distribución.

Diferencias importantes con `pulsar-widget install`:

| | `pulsar-widget install` | Paquete de sistema |
|---|---|---|
| Para quién | un usuario | todos los usuarios |
| Carpeta | `~/.local/share/pulsar-widgets/<id>/` | `/usr/share/pulsar-widgets/<id>/` |
| [Permisos](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20permiso%20en%20una%20aplicaci%C3%B3n%20o%20plugin%20y%20qu%C3%A9%20significa%20declarar%20permisos%20y%20pedir%20consentimiento.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[permission|Permisos]]--> | los aceptas tú al instalar | **concedidos de antemano**: confiaste al instalar el paquete |
| Quién verifica | `pulsar-widget` ([huella](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20hash%20criptogr%C3%A1fico%20y%20c%C3%B3mo%20sirve%20para%20comprobar%20que%20un%20fichero%20no%20ha%20cambiado.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[hash|huella]]-->, firma opcional) | `pacman`/`apt` (firmas del [repositorio](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20repositorio%20git%20y%20para%20qu%C3%A9%20sirve%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[repository|repositorio]]-->) |

Si tienes **el mismo id** en las dos carpetas, gana la del usuario. El [host](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20significa%20%27host%27%20o%20anfitri%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20la%20idea%20de%20un%20programa%20que%20ejecuta%20c%C3%B3digo%20de%20otros%20%28plugins%29.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[host|host]]--> vigila las dos: instalar o quitar el paquete actualiza la galería **sin cerrar sesión**.

## Reglas del paquete

* Nombre: `pulsar-widget-<nombre>` (aquí, `pulsar-widget-clock`).
* Instala **solo una carpeta**, `/usr/share/pulsar-widgets/<id>/`, y nada más (sin scripts ni servicios).
* Depende de `pulsaros-gnome` (el [escritorio](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20escritorio%20de%20un%20sistema%20operativo%20y%20qu%C3%A9%20lo%20forma%2C%20con%20un%20ejemplo%20de%20GNOME.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[desktop|escritorio]]-->, el host de widgets y el Centro de notificaciones) y, si tu widget usa `exec:`, el programa va como [dependencia](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20dependencia%20en%20software%20y%20qu%C3%A9%20diferencia%20hay%20entre%20dependencia%20obligatoria%20y%20opcional.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[dependency|dependencia]]--> (`optdepends` en Arch, `Recommends` en Debian).
* Arquitectura: `any` / `all`, porque es solo texto.
* La versión del paquete (`pkgver`) debe ser **igual** a la `version` de `widget.json`.
* La [licencia](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20licencia%20de%20software%20y%20qu%C3%A9%20diferencias%20hay%20entre%20MIT%2C%20GPL%20y%20CC0%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[licence|licencia]]--> viaja con el paquete.

## El árbol de partida

```
pulsar-widget-clock-1.0.0/
└── usr/share/pulsar-widgets/org.example.clock/
    ├── widget.json
    ├── widget.js
    ├── icon.svg
    └── LICENSE
```

Se crea copiando la [carpeta del widget](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20paquete%20o%20plugin%20como%20carpeta%20con%20un%20manifiesto%20y%20un%20fichero%20de%20c%C3%B3digo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widget-folder|carpeta del widget]]-->:

```sh
mkdir -p pulsar-widget-clock-1.0.0/usr/share/pulsar-widgets
cp -r examples/org.example.clock pulsar-widget-clock-1.0.0/usr/share/pulsar-widgets/
```

## Arch Linux: `PKGBUILD`

Un [PKGBUILD](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20PKGBUILD%20en%20Arch%20Linux%20y%20qu%C3%A9%20contiene%2C%20con%20un%20ejemplo%20sencillo%20y%20comentado.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[pkgbuild|PKGBUILD]]--> es la receta del paquete: nombre, versión, de dónde sale el código y cómo se instala.

<!-- pkgbuild -->
```bash
# Maintainer: Tu Nombre <tu@correo.org>
pkgname=pulsar-widget-clock
pkgver=1.0.0                     # igual que "version" en widget.json
pkgrel=1
pkgdesc="Simple clock widget for Pulsar WidgetKit: desktop and Notification Centre"
arch=(any)
url="https://example.org/clock"
license=(CC0-1.0)
depends=(pulsaros-gnome)
source=("$pkgname-$pkgver.tar.gz")
sha256sums=(SKIP)                # pon la huella real en una versión publicada

package() {
    cd "$srcdir/$pkgname-$pkgver"
    _id=org.example.clock
    find "usr/share/pulsar-widgets/$_id" -type f -print0 | while IFS= read -r -d '' f; do
        install -Dm644 "$f" "$pkgdir/$f"
    done
    install -Dm644 "usr/share/pulsar-widgets/$_id/LICENSE" "$pkgdir/usr/share/licenses/$pkgname/LICENSE"
}
```

Línea a línea:

| Línea | Qué hace |
|---|---|
| `pkgname`, `pkgver`, `pkgrel` | el nombre, la versión del widget, y la revisión del **paquete** (sube si arreglas solo el empaquetado) |
| `arch=(any)` | no depende del procesador |
| `depends=(pulsaros-gnome)` | necesita el escritorio de Pulsar |
| `source=(…)`, `sha256sums=(SKIP)` | el [tarball](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20tarball%20.tar.gz%20en%20Linux%20y%20c%C3%B3mo%20se%20crea%20y%20se%20abre%20desde%20la%20terminal.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[tarball|tarball]]--> con el código. `SKIP` no comprueba la huella: **ponle la real** al publicar (`sha256sum` del tarball) |
| `package()` | copia cada fichero a `$pkgdir` (el árbol [falso](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20mock%20o%20doble%20de%20pruebas%20en%20programaci%C3%B3n%2C%20con%20una%20analog%C3%ADa%20de%20maniqu%C3%AD%20de%20pr%C3%A1cticas.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[mock|falso]]--> que se convierte en el paquete). `install -Dm644` crea las carpetas y deja permisos de solo lectura para los demás |

Si el widget usa `exec:upower`, añade `optdepends=('upower: the program this widget runs')`. Si lo usa de forma esencial, ponlo en `depends`.

Se construye en **tu** máquina (esta guía no lo ejecuta):

```sh
tar czf pulsar-widget-clock-1.0.0.tar.gz pulsar-widget-clock-1.0.0
makepkg -si
```

La alternativa: bajar el `.pulsarwidget` como `source` y descomprimirlo en `$pkgdir/usr/share/pulsar-widgets/`, para que el paquete lleve **exactamente los bytes** de los que publicaste la huella.

## Debian y derivadas: `DEBIAN/control`

El fichero `control` es la ficha del paquete:

<!-- debcontrol -->
```
Package: pulsar-widget-clock
Version: 1.0.0
Section: gnome
Priority: optional
Architecture: all
Maintainer: Tu Nombre <tu@correo.org>
Depends: pulsaros-gnome
Description: Simple clock widget for Pulsar WidgetKit: desktop and Notification Centre
 The time in big letters. Your first widget that does something.
```

(Las líneas de la descripción larga empiezan con **un espacio**. Importa.)

Se construye con `dpkg-deb`:

```sh
mkdir -p staging
cp -r pulsar-widget-clock-1.0.0/usr staging/
mkdir -p staging/DEBIAN && cp DEBIAN-control staging/DEBIAN/control    # el fichero de arriba, guardado como DEBIAN-control
chmod -R go-w staging && find staging -type d -exec chmod 755 {} +
dpkg-deb --root-owner-group --build staging pulsar-widget-clock_1.0.0_all.deb
```

Si tu licencia lo pide, añade `usr/share/doc/pulsar-widget-clock/copyright`.

Para ver lo que contiene: `dpkg-deb --contents pulsar-widget-clock_1.0.0_all.deb`.

## Comprobar el resultado

Con el paquete instalado, el widget es de sistema:

```sh
pulsar-widget list
pulsar-widget validate -W /usr/share/pulsar-widgets/org.example.clock
pulsar-widget enable org.example.clock
```

`list` lo mostrará como de origen `system`.

## Lista de comprobación

* La carpeta se llama igual que el `id`; `pkgver` es igual que `version`.
* `pulsar-widget validate -W` está limpio sobre la carpeta instalada.
* La licencia viaja en el paquete.
* Los permisos son los mínimos, y la descripción dice para qué.

Más ejemplos reales de este patrón: el paquete `pulsar-widget-codexbar` del repositorio PKG. El propio programa `pulsar-widget` se distribuye como el paquete `pulsar-widgetkit`.

Siguiente: [6. Referencia](../reference.md).
