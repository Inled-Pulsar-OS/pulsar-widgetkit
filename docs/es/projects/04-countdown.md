# Ejemplo 4: Cuenta atrás con ajustes

**Objetivo.** Mostrar los días que faltan para una fecha que elige el usuario, con título, unidad (días o semanas), color y tamaño configurables, **sin escribir ninguna ventana de ajustes**.

**Conceptos nuevos:** [ajustes](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20son%20los%20ajustes%20o%20preferencias%20de%20una%20aplicaci%C3%B3n%20y%20c%C3%B3mo%20se%20declaran%20de%20forma%20declarativa.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[settings|ajustes]]--> (`host.settings`), tipos de ajuste, [valor por defecto](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20valor%20por%20defecto%20en%20la%20configuraci%C3%B3n%20de%20un%20programa%20y%20por%20qu%C3%A9%20es%20importante%20elegir%20uno%20bueno.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[default-value|valor por defecto]]-->, escuchar cambios, `destroy`, [validar](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20significa%20validar%20un%20fichero%20de%20configuraci%C3%B3n%20y%20por%20qu%C3%A9%20es%20%C3%BAtil%20hacerlo%20antes%20de%20ejecutar%20un%20programa.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[validate|validar]]--> lo que escribe el usuario.

**Carpeta:** `examples/org.example.countdown/`. **[Permisos](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20permiso%20en%20una%20aplicaci%C3%B3n%20o%20plugin%20y%20qu%C3%A9%20significa%20declarar%20permisos%20y%20pedir%20consentimiento.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[permission|Permisos]]-->:** ninguno.

## La diferencia entre ajustes y almacenamiento

| | Ajustes (`host.settings`) | [Almacenamiento](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20almacenamiento%20local%20clave-valor%20persistente%20para%20una%20aplicaci%C3%B3n%20y%20en%20qu%C3%A9%20se%20diferencia%20de%20los%20ajustes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[storage|Almacenamiento]]--> (`host.storage`) |
|---|---|---|
| Quién lo decide | **El usuario**, en "Editar [widget](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20widget%20de%20escritorio%20y%20para%20qu%C3%A9%20sirve%2C%20con%20ejemplos%20como%20un%20reloj%20o%20el%20tiempo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widget|widget]]-->…" | Tu código, a escondidas |
| Se declara en | `widget.json` (`settings`) | en ningún sitio |
| Ejemplo | "la fecha de mi boda" | "cuántas veces arrancó" |

## La ficha: `widget.json`

<!-- file: examples/org.example.countdown/widget.json -->
```json
{
  "apiVersion": 2,
  "id": "org.example.countdown",
  "name": { "en": "Countdown", "es": "Cuenta atrás" },
  "description": {
    "en": "Days left until a date you choose. Everything is configurable from Edit Widget.",
    "es": "Los días que faltan para una fecha que eliges. Todo se configura desde Editar widget."
  },
  "version": "1.0.0",
  "author": "Inled Group",
  "license": "CC0-1.0",
  "entry": "widget.js",
  "hosts": {
    "desktop": { "size": [200, 140] },
    "nc": { "size": "half" }
  },
  "category": "calendar",
  "refreshInterval": 600,
  "permissions": [],
  "settings": [
    {
      "key": "title", "type": "text", "default": "", "maxLength": 30,
      "label": { "en": "Title", "es": "Título" },
      "description": { "en": "What are you counting down to?", "es": "¿Para qué cuentas los días?" },
      "placeholder": { "en": "Holidays", "es": "Vacaciones" }
    },
    {
      "key": "date", "type": "text", "default": "2027-01-01", "maxLength": 10,
      "label": { "en": "Date (YYYY-MM-DD)", "es": "Fecha (AAAA-MM-DD)" },
      "description": { "en": "For example 2027-06-30.", "es": "Por ejemplo 2027-06-30." },
      "placeholder": { "en": "2027-06-30" }
    },
    {
      "key": "unit", "type": "choice", "default": "days",
      "label": { "en": "Show it in", "es": "Mostrarlo en" },
      "options": [
        { "value": "days", "label": { "en": "Days", "es": "Días" } },
        { "value": "weeks", "label": { "en": "Weeks", "es": "Semanas" } }
      ]
    },
    {
      "key": "color", "type": "color", "default": "#ff9f0a",
      "label": { "en": "Number colour", "es": "Color del número" }
    },
    {
      "key": "scale", "type": "int", "min": 50, "max": 150, "step": 10, "default": 100,
      "label": { "en": "Number size (%)", "es": "Tamaño del número (%)" }
    },
    {
      "key": "showDate", "type": "bool", "default": true,
      "label": { "en": "Show the date", "es": "Mostrar la fecha" }
    }
  ]
}
```

Seis ajustes, cinco tipos distintos (hay dos de texto). Qué significa cada uno:

| Ajuste | Tipo | Qué ve el usuario en "Editar widget…" |
|---|---|---|
| `title` | `text` | una caja de texto (con un texto gris de ejemplo) |
| `date` | `text` | otra caja de texto; la validamos en el código, porque `text` no sabe qué es una fecha |
| `unit` | `choice` | un desplegable con las `options`; guarda el `value` ("days"/"weeks"), muestra el `label` |
| `color` | `color` | un selector de color; guarda `#rrggbb` |
| `scale` | `int` | un número entero entre `min` y `max`, de `step` en `step` |
| `showDate` | `bool` | un interruptor |

Cada ajuste necesita un `default` **válido**: `validate` lo comprueba. Por eso `title` por defecto es `""` (vacío): el código pone entonces un título traducido.

## Los textos

<!-- file: examples/org.example.countdown/locale/es.json -->
```json
{ "untitled": "Cuenta atrás", "days": "días", "weeks": "semanas", "ago": "hace %s", "invalid": "Usa el formato AAAA-MM-DD" }
```

<!-- file: examples/org.example.countdown/locale/en.json -->
```json
{ "untitled": "Countdown", "days": "days", "weeks": "weeks", "ago": "%s ago", "invalid": "Use the format YYYY-MM-DD" }
```

## El código: `widget.js`

<!-- file: examples/org.example.countdown/widget.js -->
```js
// Example 4: a widget with settings. Guide: docs/es/projects/04-countdown.md
import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import St from 'gi://St';

const DAY_MS = 24 * 60 * 60 * 1000;

// 'YYYY-MM-DD' -> milliseconds (UTC) or NaN. It also rejects dates that do not exist, like 2027-02-31.
function parseDate(text) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(text).trim());
    if (!m)
        return NaN;
    const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
    const ms = Date.UTC(y, mo - 1, d);
    const back = new Date(ms);
    return back.getUTCFullYear() === y && back.getUTCMonth() === mo - 1 && back.getUTCDate() === d ? ms : NaN;
}

// Days from `today` to `target` (negative = already passed), or null if a date is not valid.
export function daysUntil(today, target) {
    const a = parseDate(today);
    const b = parseDate(target);
    if (Number.isNaN(a) || Number.isNaN(b))
        return null;
    return Math.round((b - a) / DAY_MS);
}

// What to show for a number of days and a unit ('days' or 'weeks'): {value, unit}
export function amount(days, unit) {
    const n = Math.abs(days);
    return unit === 'weeks' ? {value: Math.floor(n / 7), unit: 'weeks'} : {value: n, unit: 'days'};
}

export default {
    create(host) {
        const box = new St.BoxLayout({
            orientation: Clutter.Orientation.VERTICAL,
            x_expand: true,
            y_expand: true,
            x_align: Clutter.ActorAlign.CENTER,
            y_align: Clutter.ActorAlign.CENTER,
        });
        const title = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        const number = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        const note = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        box.add_child(title);
        box.add_child(number);
        box.add_child(note);

        const paint = () => {
            const scale = host.settings.get('scale') / 100;
            title.style = `color: ${host.theme.foreground}; font-size: 14px; font-weight: 700;`;
            number.style = `color: ${host.settings.get('color')}; font-size: ${Math.round(44 * scale)}px; font-weight: 700;`;
            note.style = `color: ${host.theme.foreground}; font-size: 12px;`;
        };

        const update = () => {
            const date = host.settings.get('date');
            title.text = host.settings.get('title') || host.tr('untitled', 'Countdown');
            const days = daysUntil(GLib.DateTime.new_now_local().format('%Y-%m-%d'), date);
            if (days === null) {
                // The user typed something that is not a date: say so, kindly.
                number.text = '?';
                note.text = host.tr('invalid', 'Use the format YYYY-MM-DD');
            } else {
                const {value, unit} = amount(days, host.settings.get('unit'));
                number.text = String(value);
                const word = host.tr(unit, unit);
                note.text = days < 0 ? host.tr('ago', '%s ago').replace('%s', word) : word;
                if (host.settings.get('showDate'))
                    note.text += ` · ${date}`;
            }
            box.accessible_name = `${title.text}: ${number.text} ${note.text}`;
        };

        // The user edited a setting in Edit Widget…: repaint and recompute. `off` stops listening.
        const off = host.settings.onChange(() => {
            paint();
            update();
        });
        host.onTheme(paint);
        paint();
        update();

        return {
            actor: box,
            refresh: update,
            destroy() {
                off();
            },
        };
    },
};
```

## Línea a línea

**`host.settings.get('clave')`.** Devuelve el valor actual del ajuste: el del usuario, o el `default` si no ha tocado nada (o si lo que guardó ya no es válido). **Siempre devuelve algo válido**, así que no hace falta que lo compruebes. Mira cómo se usa: `host.settings.get('scale') / 100`, `host.settings.get('color')`.

**`parseDate(text)`.** Convierte `'2027-06-30'` en una marca de tiempo. Hace algo más que la del contador: construye la fecha y comprueba que, al leerla de vuelta, es la misma. Así rechaza `2027-02-31`, que "cuadraría" con la [expresión regular](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20expresi%C3%B3n%20regular%20%28regex%29%20y%20c%C3%B3mo%20leer%20una%20sencilla%2C%20con%20ejemplos%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[regex|expresión regular]]--> pero no existe ([JavaScript](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20JavaScript%20y%20para%20qu%C3%A9%20sirve%2C%20explicado%20para%20alguien%20que%20nunca%20ha%20programado.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[javascript|JavaScript]]--> la convertiría en el 3 de marzo sin avisar).

**`daysUntil(today, target)`.** Los días que faltan: positivos si es futuro, negativos si ya pasó, `null` si alguna fecha no es válida.

**`amount(days, unit)`.** Convierte días en el valor y la unidad que se van a mostrar. En semanas, `Math.floor(n / 7)` redondea hacia abajo (15 días = 2 semanas). `Math.abs` quita el signo: "hace 3 días" lleva el "hace" aparte.

**`title.text = host.settings.get('title') || host.tr('untitled', …)`.** `a || b` es "usa `a`; si está vacío, usa `b`". Título vacío → "Cuenta atrás" traducido.

**El `if (days === null)`.** Aquí está lo importante: **el usuario es libre de escribir cualquier cosa** en una caja de texto. Si escribe "pronto", no explota: el widget muestra `?` y le dice con calma "Usa el formato AAAA-MM-DD". Tu código siempre debe estar preparado para entradas raras.

**`note.text = days < 0 ? … : word;`.** [Condicional](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20condicional%20if%2Felse%20en%20programaci%C3%B3n%2C%20con%20un%20ejemplo%20cotidiano%20y%20uno%20en%20JavaScript.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[conditional|Condicional]]--> corto: si ya pasó, "hace 3 días"; si no, "días".

**`const off = host.settings.onChange(() => {…});`.** Esta es la pieza nueva. `onChange` registra un [callback](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20callback%20en%20JavaScript%2C%20con%20una%20analog%C3%ADa%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[callback|callback]]--> que el [host](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20significa%20%27host%27%20o%20anfitri%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20la%20idea%20de%20un%20programa%20que%20ejecuta%20c%C3%B3digo%20de%20otros%20%28plugins%29.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[host|host]]--> llama **cada vez que el usuario cambia un ajuste**. Dentro, repintamos y recalculamos. Devuelve una [función](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20funci%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20una%20analog%C3%ADa%20de%20receta%20de%20cocina%20y%20un%20ejemplo%20en%20JavaScript.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[function|función]]--> (`off`) que, al llamarla, deja de escuchar.

**`destroy() { off(); }`.** Cuando el widget se quita o se recarga, dejamos de escuchar. Hoy el host ya desuscribe por ti los oyentes de `host.settings.onChange` al destruir el widget, así que aquí no es imprescindible; lo dejamos porque es el hábito correcto: **todo lo que abres en `create`, lo cierras en `destroy`**, y para lo que el host no conoce (un `Gio.FileMonitor` propio, una señal de un [actor](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20actor%20en%20Clutter%20y%20GNOME%20Shell%2C%20con%20una%20analog%C3%ADa%20de%20piezas%20de%20Lego.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[actor|actor]]--> externo) es obligatorio. Los [temporizadores](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20temporizador%20en%20programaci%C3%B3n%20y%20qu%C3%A9%20diferencia%20hay%20entre%20uno%20que%20se%20repite%20y%20uno%20que%20se%20ejecuta%20una%20vez.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[timer|temporizadores]]--> de `host.timer` y `host.after` sí los quita siempre el host.

## Qué debes ver

**Esto lo verás en tu [escritorio](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20escritorio%20de%20un%20sistema%20operativo%20y%20qu%C3%A9%20lo%20forma%2C%20con%20un%20ejemplo%20de%20GNOME.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[desktop|escritorio]]-->:** abre "Editar widget…" (clic derecho). Verás seis controles, con las etiquetas en tu idioma. Mientras los cambias, la tarjeta cambia al momento. Sin tocar nada:

```
┌──────────────────────┐
│    Cuenta atrás      │
│          5           │   (los días que falten para el 1 de enero de 2027)
│  días · 2027-01-01   │
└──────────────────────┘
```

Después del 1 de enero de 2027 pondrá "hace N días".

Desde la [terminal](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20la%20terminal%20o%20l%C3%ADnea%20de%20comandos%20en%20Linux%20y%20c%C3%B3mo%20empezar%20a%20usarla%20sin%20miedo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[terminal|terminal]]-->:

```sh
pulsar-widget settings org.example.countdown set date 2027-06-30
pulsar-widget settings org.example.countdown set unit weeks
pulsar-widget settings org.example.countdown reset date
```

Los valores que cambias se guardan en `~/.config/pulsar-widgets/<id>/settings.json`, y solo los que has tocado.

## Prueba a cambiar…

1. Añade un ajuste `bool` nuevo, `bold`, para poner el título en negrita o no. ¿Qué tres sitios tocas? (`widget.json`, `paint`, y nada más: `onChange` ya repinta.)
2. Pon `"max": 200` a `scale` y vuelve a validar.
3. Escribe una fecha mala en "Editar widget…" y lee el mensaje.
4. Cambia el `default` de `date` en `widget.json` y reinstala: los usuarios que **no** tocaron ese ajuste verán la fecha nueva; los que sí, la suya.

## Errores típicos

* `validate`: `default` fuera del rango, o `choice` cuyo `default` no está entre las `options`.
* Abres algo propio (un monitor de ficheros, una señal) y olvidas cerrarlo en `destroy`: sigue vivo tras quitar el widget y se acumula con cada recarga.
* Pones un ajuste que es en realidad un secreto (una contraseña): los ajustes son un fichero de texto normal. No lo hagas.

Siguiente: [Ejemplo 5, hablar con internet](05-temperature.md).
