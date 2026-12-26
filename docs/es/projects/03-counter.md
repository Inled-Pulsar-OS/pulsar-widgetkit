# Ejemplo 3: Contador que recuerda

**Objetivo.** Contar los días desde que viste el [widget](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20widget%20de%20escritorio%20y%20para%20qu%C3%A9%20sirve%2C%20con%20ejemplos%20como%20un%20reloj%20o%20el%20tiempo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widget|widget]]--> por primera vez y cuántas veces ha arrancado, y que **no se olvide** al reiniciar.

**Conceptos nuevos:** [almacenamiento (host.storage)](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20almacenamiento%20local%20clave-valor%20persistente%20para%20una%20aplicaci%C3%B3n%20y%20en%20qu%C3%A9%20se%20diferencia%20de%20los%20ajustes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[storage|almacenamiento (host.storage)]]-->, [pares clave-valor](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20almac%C3%A9n%20clave-valor%20y%20un%20par%20clave-valor%2C%20con%20una%20analog%C3%ADa%20cotidiana.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[key-value|pares clave-valor]]-->, [texto](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20string%20o%20cadena%20de%20texto%20en%20programaci%C3%B3n%20y%20c%C3%B3mo%20se%20escribe%20en%20JavaScript.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[string|texto]]--> con formato de fecha, valores de respaldo.

**Carpeta:** `examples/org.example.counter/`. **[Permisos](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20permiso%20en%20una%20aplicaci%C3%B3n%20o%20plugin%20y%20qu%C3%A9%20significa%20declarar%20permisos%20y%20pedir%20consentimiento.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[permission|Permisos]]-->:** ninguno.

## La ficha: `widget.json`

<!-- file: examples/org.example.counter/widget.json -->
```json
{
  "apiVersion": 2,
  "id": "org.example.counter",
  "name": { "en": "Days together", "es": "Días juntos" },
  "description": {
    "en": "Counts the days since you first saw this widget and how many times it started. It remembers across restarts.",
    "es": "Cuenta los días desde que viste este widget por primera vez y cuántas veces ha arrancado. Lo recuerda aunque reinicies."
  },
  "version": "1.0.0",
  "author": "Inled Group",
  "license": "CC0-1.0",
  "entry": "widget.js",
  "hosts": {
    "desktop": { "size": [200, 140] },
    "nc": { "size": "half" }
  },
  "category": "other",
  "refreshInterval": 600,
  "permissions": []
}
```

`refreshInterval: 600` son diez minutos: los días cambian a medianoche, no hace falta más (con esto, el contador puede tardar hasta 10 minutos en cambiar tras las 00:00).

## Los textos

<!-- file: examples/org.example.counter/locale/es.json -->
```json
{ "caption": "días juntos", "starts": "arrancado %s veces" }
```

<!-- file: examples/org.example.counter/locale/en.json -->
```json
{ "caption": "days together", "starts": "started %s times" }
```

El `%s` es un hueco: el código lo sustituirá por el número real.

## El código: `widget.js`

<!-- file: examples/org.example.counter/widget.js -->
```js
// Example 3: a counter that remembers. Guide: docs/es/projects/03-counter.md
import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import St from 'gi://St';

const DAY_MS = 24 * 60 * 60 * 1000;

// Whole days between two dates written as 'YYYY-MM-DD'. Returns null if either is not a valid date.
export function daysBetween(from, to) {
    const parse = text => {
        const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(text));
        if (!m)
            return NaN;
        return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    };
    const a = parse(from);
    const b = parse(to);
    if (Number.isNaN(a) || Number.isNaN(b))
        return null;
    return Math.round((b - a) / DAY_MS);
}

export default {
    create(host) {
        const today = () => GLib.DateTime.new_now_local().format('%Y-%m-%d');

        // host.storage: a drawer only this widget can open. It survives restarts.
        // get(key, fallback) gives `fallback` the first time, when nothing was saved yet.
        const since = host.storage.get('since', null) ?? today();
        host.storage.set('since', since);
        const starts = host.storage.get('starts', 0) + 1;
        host.storage.set('starts', starts);

        const box = new St.BoxLayout({
            orientation: Clutter.Orientation.VERTICAL,
            x_expand: true,
            y_expand: true,
            x_align: Clutter.ActorAlign.CENTER,
            y_align: Clutter.ActorAlign.CENTER,
        });
        const big = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        const small = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        box.add_child(big);
        box.add_child(small);

        const paint = () => {
            big.style = `color: ${host.theme.accent}; font-size: 44px; font-weight: 700;`;
            small.style = `color: ${host.theme.foreground}; font-size: 13px;`;
        };

        const update = () => {
            const days = daysBetween(since, today()) ?? 0;
            big.text = String(days);
            small.text = host.tr('caption', 'days together') + ' · ' + host.tr('starts', 'started %s times').replace('%s', String(starts));
            box.accessible_name = `${big.text} ${host.tr('caption', 'days together')}`;
        };

        host.onTheme(paint);
        paint();
        update();

        return {actor: box, refresh: update};
    },
};
```

## Línea a línea

**Las dos grandes ideas.** (1) El widget necesita **recordar cosas entre arranques**: eso es `host.storage`. (2) Calcular días entre fechas es lógica pura, así que va en una [función](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20funci%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20una%20analog%C3%ADa%20de%20receta%20de%20cocina%20y%20un%20ejemplo%20en%20JavaScript.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[function|función]]--> aparte que se puede probar.

**`host.storage`: el cajón privado.** Es como una libreta con páginas rotuladas que solo tu widget puede abrir, guardada en el disco. Tiene tres operaciones que usarás siempre:

| Operación | Qué hace |
|---|---|
| `host.storage.get('clave', respaldo)` | Lee lo guardado en `'clave'`. Si no hay nada (primera vez), devuelve el `respaldo`. |
| `host.storage.set('clave', valor)` | Guarda. El valor debe poder escribirse en [JSON](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20formato%20JSON%20y%20c%C3%B3mo%20se%20escribe%2C%20para%20alguien%20que%20nunca%20ha%20programado.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[json|JSON]]-->: números, textos, listas, [objetos](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20objeto%20en%20JavaScript%2C%20con%20una%20analog%C3%ADa%20de%20ficha%20o%20formulario.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[object|objetos]]-->. |
| `host.storage.remove('clave')` | Borra esa entrada. |

Se guarda en `~/.local/state/pulsar-widgets/<id>/storage.json`, poco después del último cambio, con un tope de 256 KiB. **No guardes secretos ahí**: es un fichero normal.

**`const since = host.storage.get('since', null) ?? today();`.** Lee la fecha de la primera vez. Si es la primera, `get` devuelve `null`, y el operador `??` ("si lo de la izquierda es `null`, usa lo de la derecha") pone la fecha de hoy. Después la guarda con `set`, para que mañana siga siendo la misma.

**`const starts = host.storage.get('starts', 0) + 1;`.** Lee cuántas veces arrancó (0 si nunca) y suma una. Y la guarda.

**`daysBetween(from, to)`.** Recibe dos fechas escritas como texto `'2026-12-20'` y devuelve cuántos días hay entre ellas. Dentro:

* `/^(\d{4})-(\d{2})-(\d{2})$/` es una **[expresión regular](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20expresi%C3%B3n%20regular%20%28regex%29%20y%20c%C3%B3mo%20leer%20una%20sencilla%2C%20con%20ejemplos%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[regex|expresión regular]]-->**: una plantilla para reconocer texto. Significa "cuatro cifras, guion, dos cifras, guion, dos cifras, y nada más". Los paréntesis capturan las tres partes.
* `Date.UTC(año, mes - 1, día)` convierte esa fecha en milisegundos. El mes resta 1 porque [JavaScript](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20JavaScript%20y%20para%20qu%C3%A9%20sirve%2C%20explicado%20para%20alguien%20que%20nunca%20ha%20programado.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[javascript|JavaScript]]--> cuenta los meses desde 0 (enero = 0).
* Se restan, se divide entre los milisegundos de un día y se redondea. Usar UTC evita [errores](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20error%20o%20excepci%C3%B3n%20en%20programaci%C3%B3n%20y%20c%C3%B3mo%20se%20lee%20un%20mensaje%20de%20error%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[error|errores]]--> por los cambios de hora de verano.
* Si no es una fecha válida devuelve `null`, y quien la llame decide qué hacer (`?? 0`, "si es null, usa 0").

**`update`.** Calcula los días, los escribe en grande, y debajo pone `días juntos · arrancado 3 veces`. El `.replace('%s', …)` rellena el hueco.

**Sin `destroy`.** Este widget no creó nada que haya que limpiar, así que no lo necesita.

## Qué debes ver

**Esto lo verás en tu [escritorio](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20escritorio%20de%20un%20sistema%20operativo%20y%20qu%C3%A9%20lo%20forma%2C%20con%20un%20ejemplo%20de%20GNOME.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[desktop|escritorio]]-->:** un número grande en el [color de acento](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20color%20de%20acento%20de%20un%20sistema%20operativo%20y%20para%20qu%C3%A9%20lo%20usan%20las%20aplicaciones.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[accent-color|color de acento]]--> y una línea pequeña debajo.

```
┌──────────────────────────┐
│            0             │
│  días juntos · arrancado │
│        1 veces           │
└──────────────────────────┘
```

(Boceto en texto; el reparto de líneas depende del ancho). El primer día pone 0. Cada vez que el widget se recarga (al guardar un cambio, al reiniciar la sesión) el contador de arranques sube. Mañana, el número grande será 1.

## Prueba a cambiar…

1. Mira el fichero real: `cat ~/.local/state/pulsar-widgets/org.example.counter/storage.json`. Verás `since` y `starts`.
2. Cámbiale a mano `since` por `"2026-01-01"` (espera un segundo o ejecuta `pulsar-widget reload org.example.counter`): el número salta.
3. Borra el fichero entero: el widget vuelve a empezar de cero. (`pulsar-widget remove --purge` hace lo mismo al desinstalar.)
4. Cambia `starts` para que cuente solo un arranque por día. Pista: guarda también la fecha del último arranque.

## Errores típicos

* El contador "se pone a cero" tras actualizar el widget: cambiaste la clave (`'since'` por `'desde'`). Es otro cajón distinto. Mantén las claves entre versiones.
* Guardas un objeto muy grande: a partir de 256 KiB, `set` lanza un error.
* Guardas una elección del usuario aquí. **Las elecciones del usuario son [ajustes](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20son%20los%20ajustes%20o%20preferencias%20de%20una%20aplicaci%C3%B3n%20y%20c%C3%B3mo%20se%20declaran%20de%20forma%20declarativa.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[settings|ajustes]]-->**, no almacenamiento: el siguiente ejemplo.

Siguiente: [Ejemplo 4, la cuenta atrás con ajustes](04-countdown.md).
