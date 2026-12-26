# Ejemplo 7: Tarjeta adaptable (varios tamaños)

**Objetivo.** Un único [widget](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20widget%20de%20escritorio%20y%20para%20qu%C3%A9%20sirve%2C%20con%20ejemplos%20como%20un%20reloj%20o%20el%20tiempo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widget|widget]]--> que muestra solo la hora cuando la tarjeta es pequeña, hora y fecha cuando es ancha, y hora, fecha y semana cuando es alta. El usuario elige el tamaño.

**Conceptos nuevos:** `sizes` en el [manifiesto](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20manifiesto%20JSON%20y%20para%20qu%C3%A9%20sirve%20en%20una%20aplicaci%C3%B3n%20o%20plugin.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[manifest|manifiesto]]-->, [onResize](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20significa%20responder%20al%20cambio%20de%20tama%C3%B1o%20de%20una%20ventana%20o%20tarjeta%20en%20una%20interfaz%2C%20con%20un%20ejemplo%20de%20dise%C3%B1o%20adaptable.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[resize|onResize]]-->, mostrar y ocultar piezas en vez de reconstruir, cambiar la orientación de una caja, diferencias entre `desktop` y `nc`.

**Carpeta:** `examples/org.example.sizes/`. **[Permisos](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20permiso%20en%20una%20aplicaci%C3%B3n%20o%20plugin%20y%20qu%C3%A9%20significa%20declarar%20permisos%20y%20pedir%20consentimiento.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[permission|Permisos]]-->:** ninguno.

## La ficha: `widget.json`

<!-- file: examples/org.example.sizes/widget.json -->
```json
{
  "apiVersion": 2,
  "id": "org.example.sizes",
  "name": { "en": "Adaptive card", "es": "Tarjeta adaptable" },
  "description": {
    "en": "Shows more or less information depending on the size you pick in Edit Widget.",
    "es": "Muestra más o menos información según el tamaño que elijas en Editar widget."
  },
  "version": "1.0.0",
  "author": "Inled Group",
  "license": "CC0-1.0",
  "entry": "widget.js",
  "hosts": {
    "desktop": { "size": [160, 160], "sizes": [[160, 160], [280, 150], [280, 280]] },
    "nc": { "size": "full" }
  },
  "category": "clock",
  "refreshInterval": 30,
  "permissions": []
}
```

* `"size": [160, 160]` es el tamaño con el que arranca.
* `"sizes": [[160, 160], [280, 150], [280, 280]]` son las opciones entre las que el usuario elige en "Editar widget…" (hasta 6). Cuadrada pequeña, ancha, y cuadrada grande.
* El usuario **no** puede arrastrar el borde para un tamaño libre: solo elige entre los que declaras.
* En el Centro de notificaciones el tamaño es `"full"` (301 x 146: ancho completo), que cae en la disposición "ancha".

## Los textos

<!-- file: examples/org.example.sizes/locale/es.json -->
```json
{ "week": "Semana" }
```

<!-- file: examples/org.example.sizes/locale/en.json -->
```json
{ "week": "Week" }
```

## El código: `widget.js`

<!-- file: examples/org.example.sizes/widget.js -->
```js
// Example 7: one widget, several sizes. Guide: docs/es/projects/07-sizes.md
import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import St from 'gi://St';

// Which layout fits a card of width x height pixels?
//   'small' : only the time        'wide'  : time and date side by side        'tall' : time, date and week
export function layoutFor(width, height) {
    if (height >= 240)
        return 'tall';
    if (width >= 240 && height < 200)
        return 'wide';
    return 'small';
}

export default {
    create(host) {
        const box = new St.BoxLayout({
            x_expand: true,
            y_expand: true,
            x_align: Clutter.ActorAlign.CENTER,
            y_align: Clutter.ActorAlign.CENTER,
        });
        const time = new St.Label({y_align: Clutter.ActorAlign.CENTER});
        const date = new St.Label({y_align: Clutter.ActorAlign.CENTER});
        const week = new St.Label({y_align: Clutter.ActorAlign.CENTER});
        box.add_child(time);
        box.add_child(date);
        box.add_child(week);

        // Build the layout ONCE and only show/hide pieces afterwards: cheaper than rebuilding actors.
        const arrange = () => {
            const layout = layoutFor(host.size[0], host.size[1]);
            const vertical = layout !== 'wide';
            box.orientation = vertical ? Clutter.Orientation.VERTICAL : Clutter.Orientation.HORIZONTAL;
            date.visible = layout !== 'small';
            week.visible = layout === 'tall';
            const fg = host.theme.foreground;
            const gap = vertical ? 'spacing: 6px;' : 'spacing: 18px;';
            box.style = gap;
            time.style = `color: ${fg}; font-size: ${layout === 'small' ? 34 : 46}px; font-weight: 700;`;
            date.style = `color: ${fg}; font-size: 16px;`;
            week.style = `color: ${fg}; font-size: 13px;`;
            time.x_align = date.x_align = week.x_align = vertical ? Clutter.ActorAlign.CENTER : Clutter.ActorAlign.START;
        };

        const update = () => {
            const now = GLib.DateTime.new_now_local();
            time.text = now.format('%H:%M');
            date.text = now.format('%d/%m/%Y');
            week.text = `${host.tr('week', 'Week')} ${now.get_week_of_year()}`;
            box.accessible_name = `${time.text}, ${date.text}`;
        };

        // The host calls onResize with the new [width, height] when the user picks another size.
        host.onResize(arrange);
        host.onTheme(arrange);
        arrange();
        update();

        return {actor: box, refresh: update};
    },
};
```

## Línea a línea

**`layoutFor(width, height)`.** La decisión de diseño, aislada y comprobable: dado un ancho y un alto, devuelve `'small'`, `'wide'` o `'tall'`. Con las medidas del manifiesto: 160 x 160 → pequeña; 280 x 150 → ancha; 280 x 280 → alta (`height >= 240`). Y las dos del Centro de notificaciones: 146 x 146 → pequeña; 301 x 146 → ancha. Un detalle que importa: **no mires `host.kind`** para decidir; mira el **tamaño**. Así, si mañana añaden otro sitio, tu widget ya sabe adaptarse.

**`host.size`.** El [ancho, alto] disponible ahora mismo. Es "vivo": si lo vuelves a leer tras un cambio, trae el valor nuevo.

**Construir una vez, mostrar y ocultar después.** Se crean las tres etiquetas **una sola vez**. `arrange()` solo cambia propiedades:

* `date.visible = layout !== 'small'` muestra u oculta la fecha;
* `week.visible = layout === 'tall'` igual con la semana;
* `box.orientation = …` cambia la caja de columna a fila.

Tirar y reconstruir [actores](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20actor%20en%20Clutter%20y%20GNOME%20Shell%2C%20con%20una%20analog%C3%ADa%20de%20piezas%20de%20Lego.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[actor|actores]]--> en cada cambio es más lento y deja basura. Cambiar propiedades es barato.

**`host.onResize(arrange)`.** El [host](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20significa%20%27host%27%20o%20anfitri%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20la%20idea%20de%20un%20programa%20que%20ejecuta%20c%C3%B3digo%20de%20otros%20%28plugins%29.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[host|host]]--> llama a `arrange` con el nuevo tamaño cuando el usuario elige otro en "Editar widget…". Sin esta línea, el widget seguiría con el diseño viejo en la tarjeta nueva.

**`x_align = START` en horizontal.** En la disposición ancha las piezas van en fila y alineadas al inicio. Usamos `START`/`END` y no "izquierda"/"derecha": en idiomas que se leen de derecha a izquierda, "inicio" es la derecha. Más en [Idiomas](../concepts/localisation.md).

## Qué debes ver

**Esto lo verás en tu [escritorio](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20escritorio%20de%20un%20sistema%20operativo%20y%20qu%C3%A9%20lo%20forma%2C%20con%20un%20ejemplo%20de%20GNOME.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[desktop|escritorio]]-->.** En "Editar widget…" hay tres tamaños. Bocetos en texto:

```
 pequeña 160x160      ancha 280x150                 alta 280x280
 ┌──────────┐   ┌───────────────────────┐   ┌───────────────┐
 │  09:05   │   │ 09:05    27/12/2026   │   │     09:05     │
 └──────────┘   └───────────────────────┘   │  27/12/2026   │
                                            │   Semana 52   │
                                            └───────────────┘
```

Al cambiar de tamaño, el widget se reorganiza al instante.

## Prueba a cambiar…

1. Añade `[200, 200]` a `sizes` y haz que `layoutFor` lo trate como `'small'` o `'tall'`. ¿Dónde pones el límite?
2. Haz que en la disposición alta salga un reloj aún más grande.
3. Añade el nombre del día de la semana (`now.format('%A')`) solo en la disposición `'tall'`.
4. Pon el widget en el Centro de notificaciones con `pulsar-widget enable org.example.sizes --host nc` y comprueba cuál de las tres disposiciones sale (la `'wide'`, con 301 x 146).

## Errores típicos

* La tarjeta no cambia al elegir tamaño: falta `host.onResize` o `sizes` tiene un solo elemento (hace falta más de uno para que aparezca el selector).
* El texto se corta en la pequeña: calcula los `font-size` a partir de `host.size`, no de números fijos (el reloj del ejemplo 1 lo hace).
* Usas `host.size` solo en `create` y no al cambiar: queda desfasado.

Siguiente: [Ejemplo 8, varios idiomas](08-locale.md).
