# Ejemplo 2: Saludo según la hora

**Objetivo.** Decir "Buenos días", "Buenas tardes" o "Buenas noches" según la hora, en el idioma del usuario.

**Conceptos nuevos:** [condicional (if)](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20condicional%20if%2Felse%20en%20programaci%C3%B3n%2C%20con%20un%20ejemplo%20cotidiano%20y%20uno%20en%20JavaScript.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[conditional|condicional (if)]]-->, [textos traducibles](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20c%C3%B3mo%20se%20traducen%20los%20textos%20de%20un%20programa%20con%20ficheros%20de%20idioma%20y%20claves%2C%20con%20un%20ejemplo%20en%20JSON.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[translation|textos traducibles]]--> con `host.tr`, [ficheros de idioma](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20formato%20JSON%20y%20c%C3%B3mo%20se%20escribe%2C%20para%20alguien%20que%20nunca%20ha%20programado.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[json|ficheros de idioma]]-->, [nombre accesible](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20nombre%20accesible%20de%20un%20elemento%20en%20accesibilidad%20y%20c%C3%B3mo%20lo%20usan%20los%20lectores%20de%20pantalla.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[accessible-name|nombre accesible]]-->.

**Carpeta:** `examples/org.example.greeting/`. **[Permisos](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20permiso%20en%20una%20aplicaci%C3%B3n%20o%20plugin%20y%20qu%C3%A9%20significa%20declarar%20permisos%20y%20pedir%20consentimiento.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[permission|Permisos]]-->:** ninguno.

## La ficha: `widget.json`

<!-- file: examples/org.example.greeting/widget.json -->
```json
{
  "apiVersion": 2,
  "id": "org.example.greeting",
  "name": { "en": "Greeting", "es": "Saludo" },
  "description": {
    "en": "Says good morning, good afternoon or good night depending on the hour.",
    "es": "Dice buenos días, buenas tardes o buenas noches según la hora."
  },
  "version": "1.0.0",
  "author": "Inled Group",
  "license": "CC0-1.0",
  "entry": "widget.js",
  "hosts": {
    "desktop": { "size": [220, 120] },
    "nc": { "size": "half" }
  },
  "category": "clock",
  "refreshInterval": 60,
  "permissions": []
}
```

Igual que el reloj, pero con `refreshInterval` en 60: el saludo solo cambia tres veces al día, no necesita más.

## Los textos: `locale/es.json` y `locale/en.json`

<!-- file: examples/org.example.greeting/locale/es.json -->
```json
{ "morning": "Buenos días", "afternoon": "Buenas tardes", "night": "Buenas noches" }
```

<!-- file: examples/org.example.greeting/locale/en.json -->
```json
{ "morning": "Good morning", "afternoon": "Good afternoon", "night": "Good night" }
```

Cada fichero es un diccionario: a la izquierda una **clave** (el nombre que usa el código), a la derecha el texto en ese idioma. El código pide `morning` y cada usuario recibe el suyo. Si añades `locale/fr.json` con las mismas claves, los usuarios en francés lo verán sin tocar nada más.

## El código: `widget.js`

<!-- file: examples/org.example.greeting/widget.js -->
```js
// Example 2: a greeting that depends on the hour. Guide: docs/es/projects/02-greeting.md
import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import St from 'gi://St';

// Which part of the day is it? `hour` is a whole number from 0 to 23.
// Returns the KEY of the text (the words themselves live in locale/<lang>.json).
export function partOfDay(hour) {
    if (hour >= 6 && hour < 12)
        return 'morning';
    if (hour >= 12 && hour < 20)
        return 'afternoon';
    return 'night';                         // from 20:00 to 05:59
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
        const greeting = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        const clock = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        box.add_child(greeting);
        box.add_child(clock);

        const paint = () => {
            greeting.style = `color: ${host.theme.foreground}; font-size: 22px; font-weight: 700;`;
            clock.style = `color: ${host.theme.foreground}; font-size: 14px;`;
        };

        const update = () => {
            const now = GLib.DateTime.new_now_local();
            const key = partOfDay(now.get_hour());
            // host.tr(key, fallback): the text of `key` in the user's language, or `fallback` if it is missing.
            greeting.text = host.tr(key, 'Hello');
            clock.text = now.format('%H:%M');
            box.accessible_name = greeting.text;            // what a screen reader says
        };

        host.onTheme(paint);
        paint();
        update();

        return {actor: box, refresh: update};
    },
};
```

## Línea a línea

**`partOfDay(hour)`.** Es el cerebro del [widget](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20widget%20de%20escritorio%20y%20para%20qu%C3%A9%20sirve%2C%20con%20ejemplos%20como%20un%20reloj%20o%20el%20tiempo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widget|widget]]--> y no sabe nada de pantallas. Recibe un número de 0 a 23 y devuelve **la clave** (`'morning'`, `'afternoon'` o `'night'`), no la frase. Dentro hay condicionales<!--[[conditional|condicionales]]-->:

```js
if (hour >= 6 && hour < 12)
    return 'morning';
```

Se lee: "si la hora es mayor o igual que 6 **y** menor que 12, devuelve `'morning'`". `&&` significa "y"; `>=` "mayor o igual". Si ninguna condición se cumple, se llega al último `return 'night'`: de 20 a 23 y de 0 a 5. Prueba mentalmente: a las 5 → noche; a las 6 → mañana; a las 12 → tarde; a las 20 → noche.

**La caja y las dos etiquetas.** Como en el paso 2: una caja vertical con dos etiquetas, `greeting` y `clock`.

**`const key = partOfDay(now.get_hour());`.** `now.get_hour()` es la hora actual (de 0 a 23). Se la damos a la [función](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20funci%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20una%20analog%C3%ADa%20de%20receta%20de%20cocina%20y%20un%20ejemplo%20en%20JavaScript.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[function|función]]--> y guardamos la clave.

**`greeting.text = host.tr(key, 'Hello');`.** Esta es la línea importante. `host.tr` es "traducir": busca `key` en el fichero de idioma del usuario (`locale/es.json` si su [escritorio](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20escritorio%20de%20un%20sistema%20operativo%20y%20qu%C3%A9%20lo%20forma%2C%20con%20un%20ejemplo%20de%20GNOME.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[desktop|escritorio]]--> está en español). El segundo valor es el **respaldo**: si la clave no existe, se usa ese texto. Si el idioma del usuario no tiene fichero, se prueba con `en`.

**`box.accessible_name = greeting.text;`.** Un [lector de pantalla](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20lector%20de%20pantalla%20%28como%20Orca%20en%20Linux%29%20y%20c%C3%B3mo%20lo%20usan%20las%20personas%20ciegas.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[screen-reader|lector de pantalla]]--> leerá "Buenos días" al llegar a la tarjeta. Sin esto leería solo "sin nombre". Es un detalle de [accesibilidad](../concepts/accessibility.md) que cuesta una línea.

**`refresh: update`.** Cada 60 segundos se reescribe: si pasan las 12:00, el saludo cambia solo.

## Qué debes ver

**Esto lo verás en tu escritorio:** dos líneas, el saludo y debajo la hora. A las 9:05 en un sistema en español:

```
┌──────────────────────┐
│     Buenos días      │
│        09:05         │
└──────────────────────┘
```

## Prueba a cambiar…

1. Cambia el límite de la mañana: `hour >= 6` por `hour >= 5`.
2. Añade un cuarto tramo, `'evening'` (de 18 a 20), con su texto en los dos ficheros de idioma: ¿qué debes tocar en `partOfDay` y en `locale/*.json`?
3. Añade `locale/fr.json` con los tres textos en francés y pon tu sistema en francés para verlo (o cambia el idioma de tu sesión).
4. Cambia `'Hello'` (el respaldo) por otra cosa y borra `"night"` de `locale/es.json`: `validate` te avisará de que falta una clave. ¿Qué sale por la noche?

## Errores típicos

* Se ve la clave en vez del texto (`morning`): falta esa clave en el fichero de idioma **y** no pusiste respaldo.
* El saludo no cambia tras editar `locale/es.json`: guarda de nuevo o ejecuta `pulsar-widget reload org.example.greeting`.
* Una coma de más al final de un fichero de `locale/`: `pulsar-widget validate` revisa esos ficheros y te dice cuál falla. Si te lo saltas, el widget ignora el fichero y verás los textos de respaldo.

Siguiente: [Ejemplo 3, el contador que recuerda](03-counter.md).
