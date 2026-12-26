# Ejemplo 1: Reloj sencillo

**Objetivo.** La hora actual en letras grandes. Es el [widget](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20widget%20de%20escritorio%20y%20para%20qu%C3%A9%20sirve%2C%20con%20ejemplos%20como%20un%20reloj%20o%20el%20tiempo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widget|widget]]--> más pequeño que tiene sentido.

**Conceptos nuevos:** [actor](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20actor%20en%20Clutter%20y%20GNOME%20Shell%2C%20con%20una%20analog%C3%ADa%20de%20piezas%20de%20Lego.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[actor|actor]]-->, [etiqueta](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20etiqueta%20de%20texto%20%28label%29%20en%20una%20interfaz%20gr%C3%A1fica%20y%20c%C3%B3mo%20se%20cambia%20su%20texto.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[label|etiqueta]]-->, [refresh](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20refrescar%20o%20actualizar%20peri%C3%B3dicamente%20los%20datos%20de%20un%20widget%20y%20cada%20cu%C3%A1nto%20conviene%20hacerlo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[refresh|refresh]]-->, [función pura](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20funci%C3%B3n%20pura%20en%20programaci%C3%B3n%20y%20por%20qu%C3%A9%20es%20f%C3%A1cil%20de%20probar.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[pure-function|función pura]]-->, [tema](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20tema%20de%20escritorio%20%28claro%2C%20oscuro%2C%20color%20de%20acento%29%20y%20por%20qu%C3%A9%20un%20programa%20debe%20respetarlo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[theme|tema]]-->.

**Carpeta:** `examples/org.example.clock/`. **[Permisos](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20permiso%20en%20una%20aplicaci%C3%B3n%20o%20plugin%20y%20qu%C3%A9%20significa%20declarar%20permisos%20y%20pedir%20consentimiento.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[permission|Permisos]]-->:** ninguno.

## La ficha: `widget.json`

<!-- file: examples/org.example.clock/widget.json -->
```json
{
  "apiVersion": 2,
  "id": "org.example.clock",
  "name": { "en": "Simple clock", "es": "Reloj sencillo" },
  "description": {
    "en": "The time in big letters. Your first widget that does something.",
    "es": "La hora en letras grandes. Tu primer widget que hace algo."
  },
  "version": "1.0.0",
  "author": "Inled Group",
  "license": "CC0-1.0",
  "entry": "widget.js",
  "hosts": {
    "desktop": { "size": [200, 140] },
    "nc": { "size": "half" }
  },
  "category": "clock",
  "refreshInterval": 15,
  "permissions": []
}
```

Todos los campos los viste en [el paso 2](../02-first-widget.md). Lo único a decidir es `"refreshInterval": 15`: cada 15 segundos el sistema pedirá a tu código que reescriba la hora. Un reloj de minutos no necesita más. Con 15, el cambio de minuto puede verse con **unos 15 o 20 segundos de retraso como máximo** (el host mira el reloj cada 5 s); es el precio de no gastar batería (en [Rendimiento](../concepts/performance.md) verás cómo afinarlo).

## El código: `widget.js`

<!-- file: examples/org.example.clock/widget.js -->
```js
// Example 1: a simple clock. Guide: docs/es/projects/01-clock.md (English: docs/en/projects/01-clock.md)
import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import St from 'gi://St';

// A "pure" function: same input, same output, it touches nothing else. That makes it easy to test.
export function timeText(now) {
    return now.format('%H:%M');             // 09:05, 18:30...
}

export default {
    create(host) {
        // The actor: a text label centred in the card.
        const label = new St.Label({
            x_expand: true,
            y_expand: true,
            x_align: Clutter.ActorAlign.CENTER,
            y_align: Clutter.ActorAlign.CENTER,
        });

        // Colour and size. The host gives us the colours: never hard-code them.
        const paint = () => {
            const side = Math.min(host.size[0], host.size[1]);
            label.style = `color: ${host.theme.foreground}; font-size: ${Math.round(side / 3)}px; font-weight: 700;`;
        };

        // Write the current time into the label.
        const update = () => {
            label.text = timeText(GLib.DateTime.new_now_local());
        };

        host.onTheme(paint);                // light/dark changed: repaint
        host.onResize(paint);               // the card changed size: repaint
        paint();
        update();

        return {
            actor: label,                   // what the host puts inside the card
            refresh: update,                // the host calls this every `refreshInterval` seconds
        };
    },
};
```

## Línea a línea

**Las tres primeras líneas (`import …`).** Las mismas del paso 2: traes `Clutter` (dibujo), `GLib` (fechas) y `St` (elementos visuales).

**`export function timeText(now)`.** Una [función](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20funci%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20una%20analog%C3%ADa%20de%20receta%20de%20cocina%20y%20un%20ejemplo%20en%20JavaScript.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[function|función]]--> con nombre: recibe una fecha (`now`) y devuelve un texto. La palabra `export` la hace visible desde fuera del fichero: no la necesita el [host](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20significa%20%27host%27%20o%20anfitri%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20la%20idea%20de%20un%20programa%20que%20ejecuta%20c%C3%B3digo%20de%20otros%20%28plugins%29.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[host|host]]-->, la usamos en las pruebas. `now.format('%H:%M')` escribe la hora con 2 cifras de hora y 2 de minutos (`09:05`).

Es una función *pura*: con la misma entrada da siempre la misma salida y no toca nada más. Por eso se prueba con un reloj [falso](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20mock%20o%20doble%20de%20pruebas%20en%20programaci%C3%B3n%2C%20con%20una%20analog%C3%ADa%20de%20maniqu%C3%AD%20de%20pr%C3%A1cticas.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[mock|falso]]-->: `timeText(las 9:05)` debe dar `09:05`. Cuando puedas, saca así la lógica del dibujo.

**`const label = new St.Label({…})`.** Creas el único actor<!--[[actor|actor]]--> del widget: una etiqueta de texto. Las cuatro propiedades le dicen "ocupa todo el hueco" (`x_expand`, `y_expand`) y "céntrate" (`x_align`, `y_align`).

**`const paint = () => {…}`.** Una [función flecha](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20arrow%20function%20%28funci%C3%B3n%20flecha%29%20en%20JavaScript%20y%20en%20qu%C3%A9%20se%20diferencia%20de%20una%20funci%C3%B3n%20normal.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[arrow-function|función flecha]]--> que da [estilo](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20CSS%20y%20c%C3%B3mo%20se%20escribe%20una%20regla%20sencilla%20%28color%2C%20font-size%29%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[css-style|estilo]]--> a la etiqueta:

* `Math.min(host.size[0], host.size[1])` toma el menor de ancho y alto (en una tarjeta de 200 x 140, 140);
* `side / 3` es un tercio de eso: letra de unos 47 [píxeles](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20p%C3%ADxel%20y%20qu%C3%A9%20son%20los%20p%C3%ADxeles%20l%C3%B3gicos%20frente%20a%20los%20f%C3%ADsicos%20en%20pantallas%20HiDPI.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[pixel|píxeles]]-->;
* `host.theme.foreground` es el color de texto que el [escritorio](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20escritorio%20de%20un%20sistema%20operativo%20y%20qu%C3%A9%20lo%20forma%2C%20con%20un%20ejemplo%20de%20GNOME.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[desktop|escritorio]]--> quiere ahora (blanco en [oscuro](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20modo%20oscuro%20y%20por%20qu%C3%A9%20las%20aplicaciones%20deben%20adaptarse%20al%20tema%20claro%20u%20oscuro.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[dark-mode|oscuro]]-->, casi negro en claro). **Nunca escribas `white` a mano**: en modo claro no se vería.

**`const update = () => {…}`.** Escribe la hora actual: `GLib.DateTime.new_now_local()` es "ahora"; `timeText(…)` lo convierte en texto; `label.text = …` lo pone en la etiqueta.

**`host.onTheme(paint); host.onResize(paint);`.** "Cuando cambie el tema, o el tamaño de la tarjeta, vuelve a llamar a `paint`". Pasas la función **sin paréntesis**: no la ejecutas ahora, la entregas para que el host la llame luego. Eso es un [callback](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20callback%20en%20JavaScript%2C%20con%20una%20analog%C3%ADa%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[callback|callback]]-->.

**`paint(); update();`.** Primera pasada manual, para que la tarjeta no salga vacía.

**`return { actor: label, refresh: update };`.** Devuelves lo que el host necesita: el actor (qué meter en la tarjeta) y la función `refresh` (qué ejecutar cada `refreshInterval` segundos).

## Qué debes ver

**Esto lo verás en tu escritorio** (boceto en texto, no una captura):

```
┌──────────────────┐
│      09:05       │
└──────────────────┘
```

Si cambias el reloj del sistema o esperas un minuto, la hora se actualiza sola (con el retraso de hasta ~15 segundos que mencionamos). Si lo pones en el Centro de notificaciones (`pulsar-widget enable org.example.clock --host nc`), la letra es más pequeña porque la tarjeta es de 146 x 146.

## Prueba a cambiar…

1. El formato: `'%H:%M'` por `'%I:%M %p'` (reloj de 12 horas con AM/PM). Valida y guarda.
2. El tamaño: `side / 3` por `side / 2`. ¿Cabe todavía?
3. Añade los segundos con `'%H:%M:%S'`. ¿Se actualizan cada segundo? **No**: solo cada 15. Esto es a propósito: la tarjeta no es un cronómetro. Si de verdad necesitas segundos, lee [Rendimiento](../concepts/performance.md) antes de bajar `refreshInterval` (no sirve: el host solo mira cada 5 s).
4. Añade en `widget.json` `"sizes": [[200, 140], [300, 200]]` dentro de `desktop`, elige el grande en "Editar widget…" y comprueba que la letra crece (eso lo hace `host.onResize`). Quita esa línea de `widget.js` y compara.

## Errores típicos

* [SyntaxError](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20SyntaxError%20en%20JavaScript%20y%20c%C3%B3mo%20encontrar%20un%20par%C3%A9ntesis%20o%20una%20llave%20que%20falta.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[syntax-error|SyntaxError]]--> en el [registro](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20registro%20o%20log%20en%20programaci%C3%B3n%20y%20c%C3%B3mo%20se%20usa%20para%20encontrar%20errores.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[log|registro]]-->: te falta una llave o un paréntesis. Mira el número de línea.
* La hora sale en blanco sobre fondo claro: pusiste un color a mano en vez de `host.theme.foreground`.
* `validate` dice que la carpeta no se llama como el id: renómbrala.

Siguiente: [Ejemplo 2, el saludo](02-greeting.md).
