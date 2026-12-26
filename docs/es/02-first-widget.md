# 2. Tu primer widget, paso a paso

Vas a crear un [widget](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20widget%20de%20escritorio%20y%20para%20qu%C3%A9%20sirve%2C%20con%20ejemplos%20como%20un%20reloj%20o%20el%20tiempo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widget|widget]]--> con un [comando](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20comando%20en%20la%20terminal%20de%20Linux%20y%20c%C3%B3mo%20se%20escribe%2C%20con%20ejemplos%20muy%20b%C3%A1sicos.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[command|comando]]-->, entender **cada línea** de lo que se crea, verlo en tu [escritorio](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20escritorio%20de%20un%20sistema%20operativo%20y%20qu%C3%A9%20lo%20forma%2C%20con%20un%20ejemplo%20de%20GNOME.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[desktop|escritorio]]-->, cambiarlo, comprobarlo y empaquetarlo. Sin prisa: es la página más larga de la guía, y la que más te enseña.

Lo que necesitas: una [terminal](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20la%20terminal%20o%20l%C3%ADnea%20de%20comandos%20en%20Linux%20y%20c%C3%B3mo%20empezar%20a%20usarla%20sin%20miedo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[terminal|terminal]]--> y un editor de texto. Todos los comandos empiezan por `pulsar-widget`, el programa de línea de comandos ([CLI](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20herramienta%20CLI%20%28interfaz%20de%20l%C3%ADnea%20de%20comandos%29%20y%20en%20qu%C3%A9%20se%20diferencia%20de%20una%20aplicaci%C3%B3n%20con%20ventanas.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[cli|CLI]]-->) de [WidgetKit](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20kit%20o%20sistema%20para%20crear%20widgets%20%28WidgetKit%20de%20Pulsar%20OS%29%20y%20qu%C3%A9%20problema%20resuelve.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widgetkit|WidgetKit]]-->.

Comprueba que lo tienes:

```sh
pulsar-widget --version
```

Debe responder algo como `pulsar-widget 1.0.0 (WidgetKit API 2.0)`. Si dice "command not found", instala el paquete `pulsar-widgetkit` de tu sistema (en [Arch](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20pacman%20en%20Arch%20Linux%20y%20c%C3%B3mo%20se%20instala%20un%20paquete%20con%20pacman%20-S.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[pacman|Arch]]-->: `pacman -S pulsar-widgetkit`; ver [Paquete de sistema](publish/system-package.md)).

## Paso 1. Crearlo: `pulsar-widget init`

```sh
pulsar-widget init org.example.hello --name "Hello" --author "Tu Nombre <tu@correo.org>"
cd org.example.hello
```

**Qué hace.** Copia la plantilla `hello-widget` en una carpeta nueva con el nombre que le das, y cambia unos pocos datos de su `widget.json`: el id, el nombre, el autor, la versión (`0.1.0`) y una descripción de relleno.

**Qué debes ver:**

```
Created org.example.hello
Next: `pulsar-widget link org.example.hello` to try it in your desktop while you edit, `pulsar-widget validate org.example.hello` to check it.
```

**El nombre `org.example.hello` no es un capricho.** Es el *identificador* (id) del widget, y debe ser un nombre de dominio escrito al revés ([DNS inverso](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20la%20notaci%C3%B3n%20de%20dominio%20inverso%20%28reverse%20DNS%29%20que%20usan%20los%20identificadores%20de%20aplicaciones%20como%20com.ejemplo.app.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[reverse-dns|DNS inverso]]-->) en minúsculas: si tu web es `mundo.es` y el widget es un reloj, `es.mundo.reloj`. Así dos personas nunca eligen el mismo nombre. Si no tienes dominio, usa algo que sea tuyo, por ejemplo `io.github.tuusuario.reloj`. La **carpeta debe llamarse igual que el id**; `init` ya lo hace por ti.

Lo que tienes ahora:

```
org.example.hello/
├── widget.json      la ficha (manifiesto)
├── widget.js        el código
├── icon.svg         el icono de la galería
├── LICENSE          la licencia (CC0: puedes cambiarla por la tuya)
└── locale/
    ├── en.json      textos en inglés
    └── es.json      textos en español
```

## Paso 2. Entender `widget.json`, línea a línea

Ábrelo con tu editor. Es un [manifiesto](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20manifiesto%20JSON%20y%20para%20qu%C3%A9%20sirve%20en%20una%20aplicaci%C3%B3n%20o%20plugin.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[manifest|manifiesto]]--> en [JSON](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20formato%20JSON%20y%20c%C3%B3mo%20se%20escribe%2C%20para%20alguien%20que%20nunca%20ha%20programado.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[json|JSON]]-->. JSON es una forma de escribir datos con pares `"nombre": valor`, entre llaves `{ }`. Los textos van entre comillas dobles; las listas, entre corchetes `[ ]`; los elementos se separan con comas, y **no puede haber coma después del último**. Es la fuente de [errores](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20error%20o%20excepci%C3%B3n%20en%20programaci%C3%B3n%20y%20c%C3%B3mo%20se%20lee%20un%20mensaje%20de%20error%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[error|errores]]--> número uno para quien empieza: si algo no funciona, mira las comas.

Esto es lo que trae la plantilla (tras `init` cambian el nombre, la descripción, la versión y el autor; el resto es igual):

<!-- excerpt: templates/hello-widget/org.example.hello/widget.json -->
```json
{
  "$schema": "https://inled.es/pulsar/widgetkit/widget.schema.json",
  "apiVersion": 2,
  "id": "org.example.hello",
  "name": { "en": "Hello", "es": "Hola" },
  "description": {
    "en": "A greeting, the time and a counter. Starting point for your own widget.",
    "es": "Un saludo, la hora y un contador. Punto de partida para tu propio widget."
  },
  "version": "1.0.0",
  "author": "Your Name <you@example.org>",
  "license": "CC0-1.0",
  "entry": "widget.js",
```

| Línea | Qué significa |
|---|---|
| `"$schema": "…"` | Una dirección que dice a tu editor qué reglas sigue este fichero, para que te avise de errores y complete campos. Es un [esquema](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20JSON%20Schema%20y%20para%20qu%C3%A9%20sirve%20validar%20un%20fichero%20JSON.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[schema|esquema]]-->. WidgetKit lo ignora al cargar: es solo para ti. |
| `"apiVersion": 2` | Con qué versión de las reglas de WidgetKit está escrito el widget. Hoy es la 2. |
| `"id"` | El identificador único (ver arriba). Tiene que coincidir con el nombre de la carpeta. |
| `"name": { "en": …, "es": … }` | El nombre que ve la gente. Va por idiomas: cada uno ve el suyo. También puede ser un texto simple: `"name": "Hello"`. |
| `"description"` | Una o dos frases sobre qué hace. Igual: por idiomas. |
| `"version": "1.0.0"` | La versión, con la forma `MAYOR.MENOR.PARCHE` ([versionado semántico](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20versionado%20sem%C3%A1ntico%20%28semver%29%20MAYOR.MENOR.PARCHE%20y%20cu%C3%A1ndo%20subir%20cada%20n%C3%BAmero.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[semver|versionado semántico]]-->). Súbela cada vez que publiques cambios. |
| `"author"` | Quién lo hizo. Texto libre; la costumbre es `Nombre <correo>`. |
| `"license"` | Con qué condiciones se puede copiar. Usa un identificador [SPDX](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20identificador%20de%20licencia%20SPDX%20y%20por%20qu%C3%A9%20se%20usa%20en%20proyectos%20de%20software.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[spdx|SPDX]]--> (`MIT`, `GPL-3.0-or-later`, `CC0-1.0`…). Si falta, `validate` avisa. |
| `"entry": "widget.js"` | Qué fichero contiene el código. Si no lo pones, es `widget.js`. |

Sigue la parte de tamaños y frecuencia:

<!-- excerpt: templates/hello-widget/org.example.hello/widget.json -->
```json
  "hosts": {
    "desktop": { "size": [200, 140], "sizes": [[200, 140], [260, 180]] },
    "nc": { "size": "half" }
  },
  "category": "clock",
  "refreshInterval": 30,
  "permissions": [],
```

| Línea | Qué significa |
|---|---|
| `"hosts"` | En qué sitios puede aparecer el widget. Obligatorio: al menos uno (`desktop` o `nc`). |
| `"desktop": { "size": [200, 140] … }` | En el escritorio, 200 de ancho por 140 de alto, medidos en [píxeles](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20p%C3%ADxel%20y%20qu%C3%A9%20son%20los%20p%C3%ADxeles%20l%C3%B3gicos%20frente%20a%20los%20f%C3%ADsicos%20en%20pantallas%20HiDPI.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[pixel|píxeles]]--> lógicos (un tamaño "de pantalla", que el sistema ajusta si tu pantalla es muy nítida). |
| `"sizes": [[200, 140], [260, 180]]` | Los tamaños entre los que el usuario puede elegir en "Editar widget…". El del `size` es el de partida. |
| `"nc": { "size": "half" }` | En el Centro de notificaciones, media anchura (146 x 146). Otras opciones: `"full"` (301 x 146) o `[ancho, alto]`. |
| `"category": "clock"` | En qué sección de la galería sale. |
| `"refreshInterval": 30` | Cada cuántos **segundos** pide el sistema a tu código que actualice la tarjeta. Es el latido del widget. 0 significa "nunca solo". |
| `"permissions": []` | La lista de cosas "peligrosas" que necesita. Vacía: este widget no pide nada. Ver [Permisos](concepts/permissions.md). |

Y por último los [ajustes](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20son%20los%20ajustes%20o%20preferencias%20de%20una%20aplicaci%C3%B3n%20y%20c%C3%B3mo%20se%20declaran%20de%20forma%20declarativa.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[settings|ajustes]]-->, es decir, lo que el usuario puede cambiar sin tocar código. Aquí están los dos primeros (la plantilla tiene cuatro):

<!-- excerpt: templates/hello-widget/org.example.hello/widget.json -->
```json
  "settings": [
    {
      "key": "greeting", "type": "text", "default": "Hello", "maxLength": 24,
      "label": { "en": "Greeting", "es": "Saludo" },
      "placeholder": { "en": "Hello", "es": "Hola" }
    },
    {
      "key": "use24h", "type": "bool", "default": true,
      "label": { "en": "24-hour clock", "es": "Reloj de 24 horas" }
    },
```

| Línea | Qué significa |
|---|---|
| `"key": "greeting"` | El nombre interno del ajuste: así lo pide tu código. |
| `"type": "text"` | Qué clase de dato es: `text` (una frase), `bool` (sí/no), `int` (número entero), `number` (con decimales), `choice` (elegir de una lista), `color`. |
| `"default": "Hello"` | El valor si el usuario no toca nada. Es obligatorio, y tiene que ser válido. |
| `"maxLength": 24` | Máximo de caracteres. |
| `"label"` | Lo que ve el usuario junto al control. |
| `"placeholder"` | El texto gris de ejemplo cuando la caja está vacía. |
| `"key": "use24h"`, `"type": "bool"` | Un interruptor. `true` = reloj de 24 horas. |

Los otros dos ajustes son `scale` (un número entero de 50 a 150) y `tint` (elegir entre dos colores). Tienes la referencia completa en [Ajustes](concepts/settings.md).

**Tú no escribes ninguna ventana de ajustes.** El [host](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20significa%20%27host%27%20o%20anfitri%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20la%20idea%20de%20un%20programa%20que%20ejecuta%20c%C3%B3digo%20de%20otros%20%28plugins%29.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[host|host]]--> lee esta lista y dibuja los controles.

## Paso 3. Comprobarlo: `pulsar-widget validate`

```sh
pulsar-widget validate .
```

**Qué hace.** Lee tu `widget.json` y comprueba que todo está bien escrito: que el id tiene forma de id, que los tamaños son razonables, que los ajustes son válidos... Además mira tu código y avisa si usa algo que no has declarado. Es como el corrector ortográfico, pero para widgets. No ejecuta tu widget.

**Qué debes ver** (con la plantilla recién creada):

```
OK  org.example.hello 0.1.0  (apiVersion 2)
```

Hay tres tipos de respuesta:

* `error:` — el widget **no cargará**. Arréglalo. Ejemplo real: `error: refreshInterval: must be an integer from 0 (never) to 3600 seconds` (escribiste `"30"` con comillas, que es un texto, en vez de `30`).
* `warning:` — carga, pero algo no está bien. Ejemplo real: `warning: widget.js: calls host.http but network is not declared (the host will not provide it)`.
* `OK` — todo bien. Si pide [permisos](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20permiso%20en%20una%20aplicaci%C3%B3n%20o%20plugin%20y%20qu%C3%A9%20significa%20declarar%20permisos%20y%20pedir%20consentimiento.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[permission|permisos]]-->, los lista debajo.

Añade `-W` (`pulsar-widget validate -W .`) para que los avisos cuenten como errores. Es lo que debes usar antes de publicar.

Prueba a romperlo a propósito: cambia `"refreshInterval": 30` por `"refreshInterval": "30"` y vuelve a [validar](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20significa%20validar%20un%20fichero%20de%20configuraci%C3%B3n%20y%20por%20qu%C3%A9%20es%20%C3%BAtil%20hacerlo%20antes%20de%20ejecutar%20un%20programa.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[validate|validar]]-->. Lee el mensaje. Devuelve el valor y valida otra vez. Aprender a leer estos mensajes es la mitad del oficio.

## Paso 4. Entender `widget.js`, línea a línea

Ahora el cerebro. Es un [módulo](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20m%C3%B3dulo%20en%20JavaScript%20%28import%20y%20export%29%2C%20con%20una%20analog%C3%ADa%20sencilla.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[module|módulo]]--> de [JavaScript](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20JavaScript%20y%20para%20qu%C3%A9%20sirve%2C%20explicado%20para%20alguien%20que%20nunca%20ha%20programado.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[javascript|JavaScript]]--> que corre en [GJS](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20GJS%2C%20el%20JavaScript%20de%20GNOME%2C%20y%20en%20qu%C3%A9%20se%20diferencia%20del%20JavaScript%20de%20una%20p%C3%A1gina%20web.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[gjs|GJS]]-->, la forma de usar JavaScript con las bibliotecas de GNOME. Primero las tres primeras líneas:

<!-- excerpt: templates/hello-widget/org.example.hello/widget.js -->
```js
import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import St from 'gi://St';

export default {
    create(host) {
```

| Línea | Qué significa |
|---|---|
| `import Clutter from 'gi://Clutter';` | "Tráeme una caja de herramientas". [Clutter](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20Clutter%20en%20GNOME%20y%20qu%C3%A9%20hace%2C%20explicado%20a%20un%20principiante.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[clutter|Clutter]]--> es la biblioteca que dibuja cosas en pantalla. `gi://` indica que viene del sistema (GNOME), no de tu carpeta. Un [import](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20hace%20la%20palabra%20import%20en%20JavaScript%20y%20para%20qu%C3%A9%20se%20usa%2C%20con%20un%20ejemplo%20muy%20simple.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[import|import]]--> por cada herramienta que uses. |
| `import GLib from 'gi://GLib';` | `GLib` es la caja de utilidades generales: fechas, horas, [temporizadores](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20temporizador%20en%20programaci%C3%B3n%20y%20qu%C3%A9%20diferencia%20hay%20entre%20uno%20que%20se%20repite%20y%20uno%20que%20se%20ejecuta%20una%20vez.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[timer|temporizadores]]-->. |
| `import St from 'gi://St';` | [St](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20St%2C%20el%20Shell%20Toolkit%20de%20GNOME%20Shell%2C%20y%20qu%C3%A9%20elementos%20ofrece%20%28St.Label%2C%20St.BoxLayout%29.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[st-toolkit|St]]--> ("Shell Toolkit") trae los elementos visuales del escritorio: etiquetas, cajas, botones. |
| `export default {` | "Lo que este fichero ofrece al mundo es esto". El host busca justo ese objeto: un [objeto](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20objeto%20en%20JavaScript%2C%20con%20una%20analog%C3%ADa%20de%20ficha%20o%20formulario.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[object|objeto]]--> (un conjunto de cosas con nombre) con una [función](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20funci%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20una%20analog%C3%ADa%20de%20receta%20de%20cocina%20y%20un%20ejemplo%20en%20JavaScript.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[function|función]]--> llamada `create`. |
| `create(host) {` | Esa función es el **punto de entrada**. El host la llama una vez cuando el widget aparece. Recibe un parámetro, `host`, que es tu enlace con el escritorio: te da el [tema](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20tema%20de%20escritorio%20%28claro%2C%20oscuro%2C%20color%20de%20acento%29%20y%20por%20qu%C3%A9%20un%20programa%20debe%20respetarlo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[theme|tema]]-->, los ajustes, el tamaño, los temporizadores… Está documentado en [El objeto host](concepts/host.md). |

Sigue la preparación:

<!-- excerpt: templates/hello-widget/org.example.hello/widget.js -->
```js
        // Colours come from the host: they follow light/dark mode and the wallpaper. Never hard-code them.
        let theme = host.theme;
        // host.storage is private to this widget and survives restarts (not for user choices: those are settings).
        let launches = (host.storage.get('launches', 0)) + 1;
        host.storage.set('launches', launches);
```

| Línea | Qué significa |
|---|---|
| `let theme = host.theme;` | Una [variable](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20variable%20en%20programaci%C3%B3n%20y%20cu%C3%A1l%20es%20la%20diferencia%20entre%20let%20y%20const%20en%20JavaScript.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[variable|variable]]-->: una caja con nombre donde guardar un dato. `host.theme` contiene los colores (`foreground`, `accent`…) que el escritorio usa ahora. Se piden al host, no se escriben a mano, para que el widget se vea bien en modo claro y oscuro ([modo oscuro](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20modo%20oscuro%20y%20por%20qu%C3%A9%20las%20aplicaciones%20deben%20adaptarse%20al%20tema%20claro%20u%20oscuro.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[dark-mode|modo oscuro]]-->). |
| `let launches = (host.storage.get('launches', 0)) + 1;` | `host.storage` es un cajón privado de tu widget que **sobrevive a los reinicios**. `get('launches', 0)` dice: "dame lo guardado como `launches`, o `0` si todavía no hay nada". Le sumamos 1: es la vez número N que arranca. |
| `host.storage.set('launches', launches);` | Guarda el nuevo valor para la próxima vez. |

Ahora el dibujo. Un widget no "pinta píxeles": construye un árbol de **actores**. Un [actor](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20actor%20en%20Clutter%20y%20GNOME%20Shell%2C%20con%20una%20analog%C3%ADa%20de%20piezas%20de%20Lego.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[actor|actor]]--> es cualquier elemento visual: un texto, una caja, una imagen. Es como montar con piezas de Lego: unas contienen a otras.

<!-- excerpt: templates/hello-widget/org.example.hello/widget.js -->
```js
        const box = new St.BoxLayout({
            orientation: Clutter.Orientation.VERTICAL,
            x_expand: true,
            y_expand: true,
            x_align: Clutter.ActorAlign.CENTER,
            y_align: Clutter.ActorAlign.CENTER,
            style: 'spacing: 4px;',
        });
        const greeting = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        const clock = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        const counter = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        box.add_child(greeting);
        box.add_child(clock);
        box.add_child(counter);
        // Screen readers read the container as one thing.
        box.accessible_name = host.tr('name', 'Hello');
```

| Línea | Qué significa |
|---|---|
| `const box = new St.BoxLayout({…})` | `const` crea una variable que no cambiará de dueño. `new St.BoxLayout` crea una [caja](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20BoxLayout%20en%20interfaces%20gr%C3%A1ficas%20y%20c%C3%B3mo%20coloca%20sus%20hijos%20en%20fila%20o%20en%20columna.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[box-layout|caja]]--> que coloca a sus hijos en fila o en columna. |
| `orientation: Clutter.Orientation.VERTICAL` | Los hijos van uno debajo de otro. |
| `x_expand: true, y_expand: true` | La caja ocupa todo el espacio que le dan, a lo ancho y a lo alto. |
| `x_align / y_align: …CENTER` | Y su contenido se centra. |
| `style: 'spacing: 4px;'` | Un estilo en [CSS](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20CSS%20y%20c%C3%B3mo%20se%20escribe%20una%20regla%20sencilla%20%28color%2C%20font-size%29%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[css-style|CSS]]-->, el lenguaje de estilos de la web: 4 píxeles de separación entre hijos. |
| `new St.Label({…})` ×3 | Tres [etiquetas](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20etiqueta%20de%20texto%20%28label%29%20en%20una%20interfaz%20gr%C3%A1fica%20y%20c%C3%B3mo%20se%20cambia%20su%20texto.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[label|etiquetas]]--> de texto: saludo, hora y contador. Aún están vacías. |
| `box.add_child(…)` ×3 | Mete cada etiqueta dentro de la caja, en ese orden. |
| `box.accessible_name = host.tr('name', 'Hello');` | El nombre que leerá en voz alta un [lector de pantalla](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20lector%20de%20pantalla%20%28como%20Orca%20en%20Linux%29%20y%20c%C3%B3mo%20lo%20usan%20las%20personas%20ciegas.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[screen-reader|lector de pantalla]]--> ([nombre accesible](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20nombre%20accesible%20de%20un%20elemento%20en%20accesibilidad%20y%20c%C3%B3mo%20lo%20usan%20los%20lectores%20de%20pantalla.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[accessible-name|nombre accesible]]-->). `host.tr(clave, respaldo)` busca la clave `name` en `locale/<idioma>.json` y, si no la encuentra, usa `'Hello'`. |

Después, los colores y tamaños, y el texto:

<!-- excerpt: templates/hello-widget/org.example.hello/widget.js -->
```js
        const style = () => {
            // host.size is [width, height] in logical pixels; host.settings.get() returns the user's choice.
            const scale = host.settings.get('scale') / 100;
            const big = Math.round(Math.min(host.size[0], host.size[1]) / 4 * scale);
            const counterColor = host.settings.get('tint') === 'accent' ? theme.accent : theme.foreground;
            greeting.style = `color: ${theme.foreground}; font-size: ${Math.max(12, Math.round(big / 2))}px;`;
            clock.style = `color: ${theme.foreground}; font-size: ${Math.max(16, big)}px; font-weight: 700;`;
            counter.style = `color: ${counterColor}; font-size: ${Math.max(11, Math.round(11 * scale))}px;`;
        };
```

| Línea | Qué significa |
|---|---|
| `const style = () => { … };` | Guarda una función<!--[[function|función]]--> en una variable. `() => { … }` es una [función flecha](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20arrow%20function%20%28funci%C3%B3n%20flecha%29%20en%20JavaScript%20y%20en%20qu%C3%A9%20se%20diferencia%20de%20una%20funci%C3%B3n%20normal.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[arrow-function|función flecha]]-->: la forma corta de escribir una. Aún no se ejecuta: solo se define. Se ejecutará cuando alguien escriba `style()`. |
| `host.settings.get('scale') / 100` | Lee el ajuste `scale` (por ejemplo 100) y lo pasa a un factor (1). |
| `host.size[0]`, `host.size[1]` | El ancho y el alto de la tarjeta, en una [lista](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20array%20o%20lista%20en%20JavaScript%20y%20por%20qu%C3%A9%20se%20empieza%20a%20contar%20desde%20cero.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[array|lista]]-->: `[ancho, alto]`. Se numera desde 0. |
| `Math.min(…) / 4 * scale` | El lado menor entre cuatro, por el factor: tamaño de letra proporcional a la tarjeta. |
| `cond ? a : b` | Un [condicional](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20condicional%20if%2Felse%20en%20programaci%C3%B3n%2C%20con%20un%20ejemplo%20cotidiano%20y%20uno%20en%20JavaScript.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[conditional|condicional]]--> corto: "si `tint` es `accent`, usa el [color de acento](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20color%20de%20acento%20de%20un%20sistema%20operativo%20y%20para%20qu%C3%A9%20lo%20usan%20las%20aplicaciones.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[accent-color|color de acento]]-->; si no, el de texto". |
| `` `color: ${theme.foreground}; …` `` | Un [texto con huecos](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20template%20literal%20%28plantilla%20de%20texto%20con%20backticks%29%20en%20JavaScript%2C%20con%20ejemplos.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[template-literal|texto con huecos]]-->: lo que va dentro de `${ }` se sustituye por su valor. |

<!-- excerpt: templates/hello-widget/org.example.hello/widget.js -->
```js
        const update = () => {
            // Text that needs translating goes through host.tr(key, fallback): it reads locale/<lang>.json.
            const format = host.settings.get('use24h') ? '%H:%M' : '%I:%M %p';
            clock.text = GLib.DateTime.new_now_local().format(format);
            greeting.text = host.settings.get('greeting') || host.tr('greeting', 'Hello');
            counter.text = host.tr('launches', 'Started %s times').replace('%s', String(launches));
        };
```

| Línea | Qué significa |
|---|---|
| `const update = () => {` | Otra función: la que **escribe los textos**. La separamos para poder llamarla muchas veces. |
| `'%H:%M'` / `'%I:%M %p'` | Plantillas de hora: `%H` hora de 00 a 23, `%M` minutos, `%I` hora de 01 a 12, `%p` AM/PM. |
| `GLib.DateTime.new_now_local().format(format)` | "La hora de ahora, en la zona de este ordenador, escrita con esa plantilla". |
| `clock.text = …` | Pone el texto en la etiqueta. Es todo lo que hace falta para que cambie en pantalla. |
| `a \|\| b` | "Usa `a`; si está vacío, usa `b`". Aquí: el saludo del ajuste, o el traducido si el ajuste está vacío. |
| `.replace('%s', String(launches))` | Cambia el `%s` del texto por el número. |

Y para acabar, avisar al host de lo que te interesa y devolver el resultado:

<!-- excerpt: templates/hello-widget/org.example.hello/widget.js -->
```js
        host.onTheme(t => { theme = t; style(); });      // appearance or wallpaper changed
        host.onResize(() => style());                    // the host resized the card
        host.settings.onChange(() => { style(); update(); });   // the user edited a setting (Edit Widget…)
        style();
        update();

        return {
            actor: box,
            refresh: update,   // optional; the host calls it every `refreshInterval` seconds (30 here)
            destroy() {},      // optional; free anything you created that the host does not know about
        };
```

| Línea | Qué significa |
|---|---|
| `host.onTheme(t => {…})` | "Avísame cuando cambie el tema". Lo que pasas es un [callback](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20callback%20en%20JavaScript%2C%20con%20una%20analog%C3%ADa%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[callback|callback]]-->: una función que otro llamará más tarde. `t => {…}` recibe el tema nuevo. |
| `host.onResize(…)`, `host.settings.onChange(…)` | Lo mismo para el [cambio de tamaño](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20significa%20responder%20al%20cambio%20de%20tama%C3%B1o%20de%20una%20ventana%20o%20tarjeta%20en%20una%20interfaz%2C%20con%20un%20ejemplo%20de%20dise%C3%B1o%20adaptable.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[resize|cambio de tamaño]]--> y para cuando el usuario edita un ajuste. Fíjate: no hay ningún bucle que vigile. El host avisa. |
| `style(); update();` | Primera pasada: pinta y escribe, para que la tarjeta no salga vacía. |
| `return { actor: box, … }` | Lo que devuelve `create`: el **actor** que el host meterá en la tarjeta, y dos funciones opcionales. |
| `refresh: update` | "Cada `refreshInterval` segundos, llama a `update`". El reloj se actualiza así. |
| `destroy() {}` | Se llama cuando el widget se quita o se recarga. Aquí no hay nada que limpiar. Si tú creaste algo por tu cuenta (un temporizador propio, una suscripción), lo cierras aquí. |

Lo importante: **`create` debe terminar rápido** (el host se queja si tarda más de 250 ms) y **no debe bloquear**. Construye las piezas, apunta los avisos y vuelve.

## Paso 5. Verlo en tu escritorio: `link` y `enable`

```sh
pulsar-widget link .
pulsar-widget enable org.example.hello
```

**Qué hace `link`.** Crea, en la carpeta donde Pulsar busca widgets de usuario (`~/.local/share/pulsar-widgets/`), un [enlace simbólico](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20enlace%20simb%C3%B3lico%20%28symlink%29%20en%20Linux%20y%20en%20qu%C3%A9%20se%20diferencia%20de%20copiar%20un%20fichero.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[symlink|enlace simbólico]]--> (un acceso directo) que apunta a tu carpeta. Así el escritorio ve tu widget **como si estuviera instalado**, pero cuando editas un fichero, editas el de verdad. Antes de crearlo, valida; si hay errores, no lo hace.

```
~/.local/share/pulsar-widgets/org.example.hello -> /ruta/a/tu/org.example.hello
Place it from Edit Widgets… in the Notification Centre, or: pulsar-widget enable org.example.hello
Changes you save are picked up by the host within about a second. `pulsar-widget reload org.example.hello` forces it.
```

**Qué hace `enable`.** Instalar un widget no lo coloca: es como comprar un cuadro y no colgarlo. `enable` lo anota en la lista de widgets visibles de Pulsar (es una configuración del escritorio, [GSettings](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20GSettings%20%28dconf%29%20en%20GNOME%20y%20c%C3%B3mo%20guarda%20la%20configuraci%C3%B3n%20del%20escritorio.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[gsettings|GSettings]]-->). [Por defecto](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20valor%20por%20defecto%20en%20la%20configuraci%C3%B3n%20de%20un%20programa%20y%20por%20qu%C3%A9%20es%20importante%20elegir%20uno%20bueno.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[default-value|Por defecto]]--> lo pone en el escritorio; con `--host nc` lo pone en el Centro de notificaciones.

```
enabled org.example.hello on: desktop
```

**Esto lo verás en tu escritorio.** Debe aparecer una tarjeta de cristal de unos 200 x 140 píxeles con tres líneas centradas, más o menos así (boceto en texto, no es una captura):

```
┌──────────────────────┐
│        Hello         │   saludo
│        09:05         │   hora, grande
│   Started 1 times    │   contador
└──────────────────────┘
```

Haz clic derecho sobre ella y elige **Editar widget…**: verás los cuatro ajustes (saludo, reloj de 24 horas, tamaño del texto, color del contador) y un selector de tamaño. Cámbialos y la tarjeta reacciona al instante. También puedes colocarla desde **Editar widgets…** en el Centro de notificaciones.

> Si no aparece nada, ve a [Preguntas y errores comunes](faq.md): ahí está el "no me sale" paso a paso.

## Paso 6. Cambiarlo y ver el resultado

Abre `widget.js` y cambia el tamaño de la letra de la hora. Por ejemplo, en la línea de `clock.style`, sustituye `Math.max(16, big)` por `Math.max(16, big * 2)`. Guarda. En un segundo, más o menos, la tarjeta se recarga sola. Si tarda, fuérzalo:

```sh
pulsar-widget reload org.example.hello
```

Prueba también estas, de más fácil a más difícil:

1. Cambia `'Hello'` por tu nombre en el valor por defecto del ajuste `greeting` de `widget.json`.
2. Añade una línea al `locale/es.json` y úsala con `host.tr`.
3. Sube `refreshInterval` a 120: ¿cómo afecta a la hora?
4. Rómpelo a propósito (borra un `)`) y lee el error (Paso 8).

## Paso 7. Ajustes desde la terminal

Todo lo que puedes tocar en "Editar widget…" se puede tocar también desde la terminal:

```sh
pulsar-widget settings org.example.hello list
pulsar-widget settings org.example.hello set greeting "Hola"
pulsar-widget settings org.example.hello reset greeting
```

La lista muestra cada ajuste como `clave = valor [tipo] etiqueta`.

## Paso 8. Cuando algo falla: leer los errores

El escritorio cuenta lo que le pasa en el **[registro](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20registro%20o%20log%20en%20programaci%C3%B3n%20y%20c%C3%B3mo%20se%20usa%20para%20encontrar%20errores.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[log|registro]]-->** del sistema (el *[journal](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20journalctl%20en%20Linux%20y%20c%C3%B3mo%20se%20usa%20para%20leer%20errores%20de%20un%20programa%2C%20con%20ejemplos%20sencillos.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[journal|journal]]-->*). Para ver solo lo de WidgetKit:

```sh
journalctl --user -b -o cat /usr/bin/gnome-shell | grep WidgetKit
```

Qué significa cada parte: `journalctl` lee el registro; `--user` el de tu sesión; `-b` solo desde que arrancó el ordenador; `-o cat` solo el mensaje, sin adornos; `/usr/bin/gnome-shell` solo lo escrito por el escritorio; `| grep WidgetKit` filtra las líneas que contienen esa palabra (la `|` pasa la salida de un comando al siguiente).

Todas las líneas empiezan por `[WidgetKit] <id>:`. Algunas que verás de verdad:

| Mensaje | Qué ha pasado | Qué hacer |
|---|---|---|
| `[WidgetKit] org.example.hello: SyntaxError: …` | Hay un error de escritura en el JavaScript (falta un paréntesis, una llave, una comilla). La tarjeta muestra el nombre y un ⚠. | Mira el número de línea del mensaje; arregla; guarda. |
| `[WidgetKit] org.example.hello: ReferenceError: x is not defined` | Usas una variable que no existe (¿la escribiste distinto? ¿falta un `import`?). | Revisa el nombre. |
| `[WidgetKit] org.example.hello refresh: TypeError: …` | Falla algo dentro de `refresh`. Tras **3 fallos seguidos**, el widget se desactiva. | Arregla y guarda para recargar. |
| `[WidgetKit] org.example.hello: create() took 400 ms (budget 250 ms)` | `create` tarda demasiado. | Mueve el trabajo pesado a `refresh`. |
| `permissions not granted yet (…); its host APIs are off` | Pide un permiso que aún no has aceptado. | `pulsar-widget grant org.example.hello`. |
| `<ruta>: <motivo>` sin id | El paquete no pasa la validación y se ignora. | `pulsar-widget validate <carpeta>`. |

Para escribir tus propios mensajes de depuración, usa `host.log('hola', valor)`: aparece como `[WidgetKit] <id>: hola …`. Es el `print` de los widgets.

## Paso 9. Empaquetarlo: `pack`

```sh
pulsar-widget pack . -o ..
```

**Qué hace.** Mete el widget en **un único fichero** `org.example.hello-0.1.0.pulsarwidget` (es un [archivo comprimido](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20archivo%20comprimido%20%28zip%29%20y%20para%20qu%C3%A9%20sirve%20empaquetar%20varios%20ficheros%20en%20uno.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[archive|archivo comprimido]]--> [ZIP](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20formato%20ZIP%20y%20c%C3%B3mo%20funciona%20la%20compresi%C3%B3n%20de%20ficheros%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[zip|ZIP]]--> con otra extensión) y calcula su [huella SHA-256](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20SHA-256%20y%20c%C3%B3mo%20se%20calcula%20con%20sha256sum%20en%20Linux%20para%20verificar%20una%20descarga.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[sha256|huella SHA-256]]-->: una cadena de 64 letras y números que es como la "[huella](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20hash%20criptogr%C3%A1fico%20y%20c%C3%B3mo%20sirve%20para%20comprobar%20que%20un%20fichero%20no%20ha%20cambiado.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[hash|huella]]--> dactilar" del fichero. Si alguien cambia un solo byte, la huella cambia. Se guarda también en un fichero `.sha256` al lado.

`-o ..` pone el resultado en la carpeta de arriba. (Sin `-o` lo dejaría **dentro** del widget y no es lo que quieres.)

```
../org.example.hello-0.1.0.pulsarwidget
sha256 f8666c8c79e55cf1b9d08cfe895ec8f3ef06d59047cc658b43d3fd7481a32005
```

La huella de tu fichero será otra (depende de todo su contenido, también de tu nombre de autor) si has cambiado algo; si lo empaquetas dos veces sin cambiar nada, sale **la misma** (el empaquetado es reproducible).

## Paso 10. Instalarlo de verdad: `install`

Para no mezclarlo con tu enlace de desarrollo, primero quítalo:

```sh
pulsar-widget unlink org.example.hello
pulsar-widget install ../org.example.hello-0.1.0.pulsarwidget
```

**Qué hace `unlink`.** Borra solo el acceso directo; tu carpeta no se toca.

**Qué hace `install`.** Abre el fichero en una carpeta temporal, comprueba que es seguro (no escribe fuera de su sitio, no lleva ejecutables, no es una bomba comprimida…), valida el manifiesto, te enseña autor, [licencia](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20licencia%20de%20software%20y%20qu%C3%A9%20diferencias%20hay%20entre%20MIT%2C%20GPL%20y%20CC0%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[licence|licencia]]--> y permisos, **te pregunta** si quieres seguir, y solo entonces lo mueve a su sitio. Si algo falla, no queda nada a medias. Añade `-y` para no preguntar (pero las comprobaciones se hacen siempre).

Después colócalo con `pulsar-widget enable org.example.hello`. Para ver lo instalado:

```sh
pulsar-widget list
```

```
org.example.hello  0.1.0      api2  user           placed: desktop
```

Cuando quieras quitarlo del todo: `pulsar-widget remove org.example.hello` (y `--purge` borra también sus ajustes y datos guardados).

## Lista de comprobación antes de dar el widget por bueno

* `pulsar-widget validate -W .` no dice nada malo.
* Se ve bien en modo claro y oscuro, y en todos los tamaños que declaras.
* Aguanta que no haya [internet](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20la%20red%20o%20internet%20en%20t%C3%A9rminos%20sencillos%20y%20c%C3%B3mo%20un%20programa%20pide%20datos%20a%20un%20servidor.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[network|internet]]--> o que un programa falle (cuando los uses).
* No hay temporizadores que "latan" más de lo necesario.
* Todo texto visible está en `locale/<idioma>.json`.

## Siguiente paso

Ahora que sabes leer un widget, vamos a construir ocho: [3. Aprende construyendo](projects/README.md).
