# Ejemplo 6: Batería (ejecutar un programa)

**Objetivo.** Mostrar el porcentaje de batería, una barra y si se está cargando, preguntándoselo al programa `upower`.

**Conceptos nuevos:** [permiso](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20permiso%20en%20una%20aplicaci%C3%B3n%20o%20plugin%20y%20qu%C3%A9%20significa%20declarar%20permisos%20y%20pedir%20consentimiento.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[permission|permiso]]--> `exec`, [proceso](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20proceso%20en%20un%20sistema%20operativo%20y%20c%C3%B3mo%20un%20programa%20arranca%20otro%20programa.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[process|proceso]]--> y [comando](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20comando%20en%20la%20terminal%20de%20Linux%20y%20c%C3%B3mo%20se%20escribe%2C%20con%20ejemplos%20muy%20b%C3%A1sicos.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[command|comando]]-->, [lista de argumentos](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20argv%20o%20la%20lista%20de%20argumentos%20de%20un%20comando%20y%20por%20qu%C3%A9%20es%20m%C3%A1s%20seguro%20que%20construir%20un%20texto%20de%20shell.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[argv|lista de argumentos]]-->, [salida estándar](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20son%20stdout%20y%20stderr%20en%20un%20programa%20de%20l%C3%ADnea%20de%20comandos%20y%20para%20qu%C3%A9%20sirve%20cada%20uno.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[stdout|salida estándar]]--> y [código de salida](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20c%C3%B3digo%20de%20salida%20%28exit%20status%29%20de%20un%20comando%20en%20Linux%20y%20por%20qu%C3%A9%200%20significa%20%C3%A9xito.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[exit-status|código de salida]]-->, [expresión regular](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20expresi%C3%B3n%20regular%20%28regex%29%20y%20c%C3%B3mo%20leer%20una%20sencilla%2C%20con%20ejemplos%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[regex|expresión regular]]--> para leer texto, no usar el [shell](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20shell%20en%20Linux%20%28bash%29%20y%20por%20qu%C3%A9%20es%20peligroso%20construir%20comandos%20juntando%20texto%20del%20usuario%20%28inyecci%C3%B3n%20de%20comandos%29.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[shell|shell]]-->.

**Carpeta:** `examples/org.example.battery/`. **Permisos:** `exec:upower` (riesgo **alto**).

## Por qué un permiso "alto"

Ejecutar un programa es **la capacidad más poderosa** que puede pedir un [widget](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20widget%20de%20escritorio%20y%20para%20qu%C3%A9%20sirve%2C%20con%20ejemplos%20como%20un%20reloj%20o%20el%20tiempo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widget|widget]]-->: un programa puede hacer casi cualquier cosa que tú puedas. Por eso `pulsar-widget validate` dice:

```
warning: declares high-risk permissions (exec:upower): users will be asked to confirm them
```

No es un fallo: es el aviso honesto de que el widget pide algo serio. (Este es **el único aviso** que permitimos en los ejemplos. Los demás pasan `validate -W`.) La regla de oro: pide solo los programas que necesitas, **por su nombre exacto** (`exec:upower`, no `exec:sh`).

## Qué es `upower`

Un programa que ya trae tu sistema y que sabe cosas de la energía: batería, cargador, enchufe. Esto es lo que contesta (recortado) a `upower -i /org/freedesktop/UPower/devices/DisplayDevice`:

```
  battery
    state:               discharging
    energy-rate:         0,12384 W
    percentage:          100%
```

Nuestro widget tiene que **leer ese texto** y quedarse con `percentage` y `state`. Si no tienes `upower` (la mayoría de [escritorios](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20escritorio%20de%20un%20sistema%20operativo%20y%20qu%C3%A9%20lo%20forma%2C%20con%20un%20ejemplo%20de%20GNOME.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[desktop|escritorios]]--> GNOME sí), el widget lo dice con calma.

## La ficha: `widget.json`

<!-- file: examples/org.example.battery/widget.json -->
```json
{
  "apiVersion": 2,
  "id": "org.example.battery",
  "name": { "en": "Battery", "es": "Batería" },
  "description": {
    "en": "Battery level and whether it is charging, read with the upower program.",
    "es": "Nivel de batería y si se está cargando, leído con el programa upower."
  },
  "version": "1.0.0",
  "author": "Inled Group",
  "license": "CC0-1.0",
  "entry": "widget.js",
  "hosts": {
    "desktop": { "size": [200, 140] },
    "nc": { "size": "half" }
  },
  "category": "system",
  "refreshInterval": 60,
  "permissions": ["exec:upower"]
}
```

`"exec:upower"`: "necesito poder ejecutar `upower`". Solo ese. El [host](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20significa%20%27host%27%20o%20anfitri%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20la%20idea%20de%20un%20programa%20que%20ejecuta%20c%C3%B3digo%20de%20otros%20%28plugins%29.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[host|host]]--> solo dejará ejecutar un programa cuyo nombre (o ruta absoluta) coincida con uno declarado.

## Los textos

<!-- file: examples/org.example.battery/locale/es.json -->
```json
{
  "name": "Batería", "noData": "Sin datos de batería", "noPermission": "Permite ejecutar programas en Editar widget…",
  "state-charging": "Cargando", "state-discharging": "Con batería", "state-fully-charged": "Carga completa",
  "state-pending-charge": "Esperando para cargar", "state-pending-discharge": "Esperando para descargar", "state-empty": "Vacía",
  "state-unknown": "Desconocido"
}
```

<!-- file: examples/org.example.battery/locale/en.json -->
```json
{
  "name": "Battery", "noData": "No battery data", "noPermission": "Allow running programs in Edit Widget…",
  "state-charging": "Charging", "state-discharging": "On battery", "state-fully-charged": "Fully charged",
  "state-pending-charge": "Waiting to charge", "state-pending-discharge": "Waiting to discharge", "state-empty": "Empty",
  "state-unknown": "Unknown"
}
```

`upower` dice los estados en inglés (`discharging`, `fully-charged`…); nosotros los convertimos a frases con la clave `state-<estado>`.

## El código: `widget.js`

<!-- file: examples/org.example.battery/widget.js -->
```js
// Example 6: a widget that runs a command. Guide: docs/es/projects/06-battery.md
import Clutter from 'gi://Clutter';
import St from 'gi://St';

const DEVICE = '/org/freedesktop/UPower/devices/DisplayDevice';   // "the battery as the desktop shows it"

// `upower -i` prints lines like "    percentage:          85%" and "    state:               discharging".
// This function finds them and returns {percent, state}, or null if there is no battery data.
export function parseUpower(text) {
    const percent = /^\s*percentage:\s*([\d.,]+)\s*%/m.exec(text);
    if (!percent)
        return null;
    const state = /^\s*state:\s*(\S+)/m.exec(text);
    return {
        percent: Math.round(Number(percent[1].replace(',', '.'))),
        state: state ? state[1] : 'unknown',
    };
}

export default {
    create(host) {
        const box = new St.BoxLayout({
            orientation: Clutter.Orientation.VERTICAL,
            x_expand: true,
            y_expand: true,
            x_align: Clutter.ActorAlign.CENTER,
            y_align: Clutter.ActorAlign.CENTER,
            style: 'spacing: 6px;',
        });
        const number = new St.Label({x_align: Clutter.ActorAlign.CENTER, text: '…'});
        // The bar is two rectangles side by side: the filled part and the empty part (120 px in total).
        const filled = new St.Widget({height: 8});
        const empty = new St.Widget({height: 8});
        empty.opacity = 70;                 // 0 (invisible) to 255 (solid): the empty part is faint
        const bar = new St.BoxLayout({x_align: Clutter.ActorAlign.CENTER});
        bar.add_child(filled);
        bar.add_child(empty);
        const note = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        box.add_child(number);
        box.add_child(bar);
        box.add_child(note);

        let reading = null;     // the last {percent, state} we understood
        let alive = true;

        const paint = () => {
            const low = reading && reading.percent <= 20 && reading.state !== 'charging';
            const color = low ? '#ff453a' : host.theme.accent;       // red only as a bonus: the text also says it
            number.style = `color: ${host.theme.foreground}; font-size: 36px; font-weight: 700;`;
            note.style = `color: ${host.theme.foreground}; font-size: 12px;`;
            filled.style = `background-color: ${color};`;
            empty.style = `background-color: ${host.theme.foreground};`;
            filled.width = Math.round(120 * (reading ? reading.percent : 0) / 100);
            empty.width = 120 - filled.width;
        };

        const show = () => {
            if (!reading) {
                number.text = '—';
                note.text = host.tr('noData', 'No battery data');
            } else {
                number.text = `${reading.percent}%`;
                note.text = host.tr(`state-${reading.state}`, reading.state);
            }
            box.accessible_name = `${host.tr('name', 'Battery')}: ${number.text}, ${note.text}`;
            paint();
        };

        const load = async () => {
            if (!host.exec) {
                reading = null;
                show();
                note.text = host.tr('noPermission', 'Allow running programs in Edit Widget…');
                return;
            }
            try {
                // The command is a LIST: the program first, then its arguments. No shell involved.
                const out = await host.exec(['upower', '-i', DEVICE]);
                if (!alive)
                    return;
                reading = out.status === 0 ? parseUpower(out.stdout) : null;
            } catch (e) {
                host.log('could not run upower:', e.message);
                reading = null;
            }
            if (alive)
                show();
        };

        host.onTheme(paint);
        show();
        load();

        return {
            actor: box,
            refresh() {
                load();
            },
            destroy() {
                alive = false;
            },
        };
    },
};
```

## Línea a línea

**`host.exec(['upower', '-i', DEVICE])`.** Ejecuta un programa y **espera su respuesta sin bloquear** (por el `await`). Lo más importante: **el comando es una lista**, no un texto. El primer elemento es el programa; los siguientes, sus argumentos, uno por elemento. Compara:

| Mal (con un shell) | Bien (con lista) |
|---|---|
| `"upower -i " + nombre` | `['upower', '-i', nombre]` |

¿Por qué? Un shell<!--[[shell|shell]]--> interpreta caracteres especiales (`;`, `|`, `$()`…). Si `nombre` viniera de un ajuste del usuario y contuviera `; rm -rf ~`, el shell lo ejecutaría. Con una lista, cada elemento llega al programa **tal cual**, como un dato, sin interpretar. Por eso `host.exec` solo acepta listas.

**El resultado.** `host.exec` te da `{ status, stdout, stderr }`:

* `status`: el código de salida. **0 significa "todo bien"**; cualquier otro número, "algo fue mal".
* `stdout`: lo que el programa escribió como resultado (el texto de arriba).
* `stderr`: sus mensajes de error.

Y si el programa tarda más de 10 segundos, el host lo mata y `host.exec` falla con un error; de ahí el `try/catch`.

**`parseUpower(text)`.** Saca los dos datos del texto con expresiones regulares<!--[[regex|expresiones regulares]]-->:

* `/^\s*percentage:\s*([\d.,]+)\s*%/m` significa: "al principio de una línea (`^`, y `m` = por líneas), unos espacios (`\s*`), la palabra `percentage:`, más espacios, **un grupo de cifras, puntos o comas** (`([\d.,]+)`, que se captura), espacios y un `%`".
* `percent[1]` es lo capturado: `"85"`. Cambiamos una posible coma decimal por punto y redondeamos.
* Si no encuentra la línea (no hay batería, por ejemplo en un sobremesa), devuelve `null`.

No usamos nada del idioma del sistema para detectar las palabras: aunque `upower` traduzca otras líneas, `percentage:` y `state:` son las que lee el widget.

**La barra.** No hay un "componente barra": son dos rectángulos (`St.Widget`) de 8 de alto, uno detrás de otro dentro de una caja horizontal. El lleno mide `120 * porcentaje / 100` [píxeles](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20p%C3%ADxel%20y%20qu%C3%A9%20son%20los%20p%C3%ADxeles%20l%C3%B3gicos%20frente%20a%20los%20f%C3%ADsicos%20en%20pantallas%20HiDPI.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[pixel|píxeles]]--> y el vacío, el resto. `empty.opacity = 70` lo hace tenue (0 invisible, 255 sólido). Todo el color viene del [tema](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20tema%20de%20escritorio%20%28claro%2C%20oscuro%2C%20color%20de%20acento%29%20y%20por%20qu%C3%A9%20un%20programa%20debe%20respetarlo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[theme|tema]]-->; solo se pone rojo (`#ff453a`) al 20 % o menos si no se está cargando, **y además el texto lo dice**: nunca des información solo con el color (hay personas que no lo distinguen).

**`if (!host.exec)`.** Sin permiso, `host.exec` no existe: mostramos "Permite ejecutar programas…". El widget no se rompe.

**`let alive`.** Igual que en el ejemplo anterior: si el widget se destruye mientras el programa corre, el resultado tardío no toca nada.

## Qué debes ver

**La primera vez:** "Permite ejecutar programas en Editar widget…". Acepta con **Permitir** en "Editar widget…" o con la [terminal](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20la%20terminal%20o%20l%C3%ADnea%20de%20comandos%20en%20Linux%20y%20c%C3%B3mo%20empezar%20a%20usarla%20sin%20miedo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[terminal|terminal]]-->:

```sh
pulsar-widget grant org.example.battery
```

Te enseña `[HIGH  ] Run the program upower   (exec:upower)` (riesgo alto) y te pregunta si quieres concederlo. **Esto lo verás en tu escritorio** (boceto en texto):

```
┌──────────────────────┐
│         85%          │
│  ████████████░░░░    │   la barra: parte llena y parte tenue
│     Con batería      │
└──────────────────────┘
```

En un ordenador sin batería verás `—` y "Sin datos de batería".

## Prueba a cambiar…

1. Cambia `refreshInterval` a 300 en vez de 60. ¿Importa? Una batería se mueve despacio.
2. Cambia el umbral rojo (`<= 20`) a `<= 30`.
3. Muestra también el tiempo restante: busca en la salida de `upower -i …` la línea `time to empty` y léela con otra expresión regular. Ojo: ese texto sí depende del idioma de tu sistema; el widget real debería ser prudente y no depender de él.
4. Cambia `'upower'` por `'/usr/bin/upower'` en el código: funciona igual solo si declaras `exec:/usr/bin/upower` (o `exec:upower`: el host compara por nombre o por ruta absoluta).

## Errores típicos

* `host.exec: xxx is not in this widget's exec permissions`: el programa de `argv[0]` no coincide con lo declarado.
* `host.exec: upower timed out after 10 s`: el programa no responde. Siempre hay un límite de tiempo.
* Pasar una frase entera como programa (`host.exec(['upower -i x'])`): no existe un programa llamado así. Separa los argumentos.
* Fiarte de que el programa **existe**: no todos los ordenadores lo tienen. En un paquete de sistema, `upower` iría como [dependencia](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20dependencia%20en%20software%20y%20qu%C3%A9%20diferencia%20hay%20entre%20dependencia%20obligatoria%20y%20opcional.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[dependency|dependencia]]--> opcional.

Siguiente: [Ejemplo 7, varios tamaños](07-sizes.md).
