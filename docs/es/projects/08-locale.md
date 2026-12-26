# Ejemplo 8: Hoy (varios idiomas)

**Objetivo.** Mostrar la fecha de hoy escrita como la escribe cada idioma ("domingo, 27 de diciembre" / "Sunday, December 27") y cuántos días quedan de año, con la frase bien en singular o plural.

**Conceptos nuevos:** [idioma del usuario](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20locale%20%28configuraci%C3%B3n%20regional%29%20en%20inform%C3%A1tica%20y%20qu%C3%A9%20cambia%20entre%20es_ES%20y%20en_US.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[locale|idioma del usuario]]--> (`host.locale`), [internacionalización](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20la%20internacionalizaci%C3%B3n%20%28i18n%29%20de%20un%20software%20y%20c%C3%B3mo%20se%20separan%20los%20textos%20del%20c%C3%B3digo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[i18n|internacionalización]]-->, `Intl`, [plurales](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20c%C3%B3mo%20se%20manejan%20los%20plurales%20en%20la%20traducci%C3%B3n%20de%20software%20y%20por%20qu%C3%A9%20hay%20idiomas%20con%20m%C3%A1s%20de%20dos%20formas.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[plural|plurales]]-->, texto de respaldo, `host.a11y.textScale`.

**Carpeta:** `examples/org.example.locale/`. **[Permisos](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20permiso%20en%20una%20aplicaci%C3%B3n%20o%20plugin%20y%20qu%C3%A9%20significa%20declarar%20permisos%20y%20pedir%20consentimiento.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[permission|Permisos]]-->:** ninguno.

## Por qué no basta con traducir palabras

* El orden cambia: "Sunday, December 27" frente a "domingo, 27 de diciembre".
* Los plurales cambian: "1 día" / "2 días". En árabe hay seis formas.
* Los formatos de hora cambian: 24 horas o AM/PM.

Escribir las fechas a mano para cada idioma es un trabajo sin fin. Por suerte, **[JavaScript](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20JavaScript%20y%20para%20qu%C3%A9%20sirve%2C%20explicado%20para%20alguien%20que%20nunca%20ha%20programado.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[javascript|JavaScript]]--> ya sabe hacerlo**: se llama `Intl`, y lo usamos.

## La ficha: `widget.json`

<!-- file: examples/org.example.locale/widget.json -->
```json
{
  "apiVersion": 2,
  "id": "org.example.locale",
  "name": { "en": "Today", "es": "Hoy" },
  "description": {
    "en": "Today's date and how many days are left this year, written in the user's language.",
    "es": "La fecha de hoy y cuántos días quedan de año, escrito en el idioma del usuario."
  },
  "version": "1.0.0",
  "author": "Inled Group",
  "license": "CC0-1.0",
  "entry": "widget.js",
  "hosts": {
    "desktop": { "size": [220, 140] },
    "nc": { "size": "half" }
  },
  "category": "calendar",
  "refreshInterval": 600,
  "permissions": []
}
```

Fíjate en `name` y `description`: ya vienen en dos idiomas (`es` y `en`). Así la galería muestra el nombre en el idioma de cada persona.

## Los textos

<!-- file: examples/org.example.locale/locale/es.json -->
```json
{ "left_one": "Queda %s día de este año", "left_other": "Quedan %s días de este año" }
```

<!-- file: examples/org.example.locale/locale/en.json -->
```json
{ "left_one": "%s day left this year", "left_other": "%s days left this year" }
```

Una misma frase, **una versión por forma de plural**: `left_one` (cuando el número es 1) y `left_other` (los demás). Las claves terminan en `_one`, `_other`… porque son los nombres que usa el estándar `Intl` para las formas: `zero`, `one`, `two`, `few`, `many`, `other`.

## El código: `widget.js`

<!-- file: examples/org.example.locale/widget.js -->
```js
// Example 8: a widget in several languages. Guide: docs/es/projects/08-locale.md
import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import St from 'gi://St';

// "Saturday, 27 December" in Spanish, "Saturday, December 27" in English: the order and words change by language.
// `locale` is a language tag such as 'es' or 'en'; Intl is the standard JavaScript tool for this.
export function longDate(locale, year, month, day) {
    return new Date(year, month - 1, day).toLocaleDateString(locale, {weekday: 'long', day: 'numeric', month: 'long'});
}

// Chooses 'one' or 'other' (languages like Russian or Arabic have more forms: Intl knows them).
export function pluralForm(locale, n) {
    return new Intl.PluralRules(locale).select(n);
}

// Days left in the year after today. A year has 366 days if it is a leap year, 365 otherwise.
export function daysLeftInYear(year, dayOfYear) {
    const leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    return (leap ? 366 : 365) - dayOfYear;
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
        const date = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        const note = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        box.add_child(date);
        box.add_child(note);

        const paint = () => {
            date.style = `color: ${host.theme.foreground}; font-size: ${Math.round(20 * host.a11y.textScale)}px; font-weight: 700;`;
            note.style = `color: ${host.theme.foreground}; font-size: ${Math.round(13 * host.a11y.textScale)}px;`;
        };

        const update = () => {
            const now = GLib.DateTime.new_now_local();
            // host.locale is the user's main language ('es', 'en', 'fr'...).
            date.text = longDate(host.locale, now.get_year(), now.get_month(), now.get_day_of_month());
            // One sentence, one text per plural form: "left_one" and "left_other" in locale/<lang>.json.
            const n = daysLeftInYear(now.get_year(), now.get_day_of_year());
            const key = `left_${pluralForm(host.locale, n)}`;
            // If the language has a form we did not write (say "few"), fall back to the "other" text.
            note.text = host.tr(key, host.tr('left_other', '%s days left this year')).replace('%s', String(n));
            box.accessible_name = `${date.text}. ${note.text}`;
        };

        host.onTheme(paint);
        paint();
        update();

        return {actor: box, refresh: update};
    },
};
```

## Línea a línea

**`host.locale`.** El idioma principal del usuario como un código corto: `'es'`, `'en'`, `'fr'`, `'pt'`. (`host.languages` es la lista ordenada de todos los que prefiere.)

**`longDate(locale, year, month, day)`.** `new Date(año, mes - 1, día)` crea una fecha (JavaScript cuenta los meses desde 0). `.toLocaleDateString(locale, {weekday: 'long', day: 'numeric', month: 'long'})` la escribe **en ese idioma**: día de la semana entero, día en número, mes entero. Tú no sabes cómo se dice "diciembre" en finés: `Intl` sí.

**`pluralForm(locale, n)`.** `new Intl.PluralRules(locale).select(n)` devuelve qué forma toca para ese número en ese idioma: en español 1 → `'one'`, 2 → `'other'`; en árabe 3 → `'few'`.

**`daysLeftInYear(year, dayOfYear)`.** Un año tiene 366 días si es bisiesto (divisible entre 4, salvo los siglos que no lo son entre 400) y 365 si no. Resta el día del año.

**El plural con respaldo doble:**

```js
host.tr(key, host.tr('left_other', '%s days left this year'))
```

Se lee de dentro afuera: primero se busca la frase para la forma que toca (`left_few`, por ejemplo). Si ese idioma no la tiene, el respaldo es la frase `left_other`; y si ni siquiera esa existe, el inglés escrito en el código. Un [widget](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20widget%20de%20escritorio%20y%20para%20qu%C3%A9%20sirve%2C%20con%20ejemplos%20como%20un%20reloj%20o%20el%20tiempo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widget|widget]]--> nunca debe mostrar una clave desnuda.

**`host.a11y.textScale`.** Si una persona ha puesto un tamaño de letra más grande en su [escritorio](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20escritorio%20de%20un%20sistema%20operativo%20y%20qu%C3%A9%20lo%20forma%2C%20con%20un%20ejemplo%20de%20GNOME.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[desktop|escritorio]]-->, `textScale` es mayor que 1 (por ejemplo 1.25) y el widget multiplica sus tamaños. Se explica en [Accesibilidad](../concepts/accessibility.md). Ojo: se **lee cada vez** (en `paint`), porque puede cambiar.

## Cómo elige el host el fichero de idioma

`host.tr` mira los ficheros de `locale/` en el orden de los idiomas del usuario (`es_ES`, `es`, …) y, si ninguno existe, `en`. **Usa el primer fichero que encuentra, entero.** Importa porque si `locale/es.json` no tiene una clave, **no** se va a buscar a `en.json`: se usa el respaldo de tu código. Por eso `validate` te avisa cuando a un idioma le faltan claves que tiene `en.json`.

## Qué debes ver

**Esto lo verás en tu escritorio.** Con el sistema en español, el 27 de diciembre de 2026:

```
┌─────────────────────────────┐
│   domingo, 27 de diciembre  │
│ Quedan 4 días de este año   │
└─────────────────────────────┘
```

Con el sistema en inglés:

```
┌─────────────────────────────┐
│    Sunday, December 27      │
│  4 days left this year      │
└─────────────────────────────┘
```

(La capitalización exacta la decide `Intl`: en español minúsculas, en inglés mayúsculas.)

## Prueba a cambiar…

1. Añade `locale/fr.json` con `left_one` y `left_other` en francés.
2. Añade `{ hour: 'numeric', minute: '2-digit' }` para mostrar también la hora en el formato propio de cada idioma (12 h en inglés, 24 h en español).
3. El último día del año (31 de diciembre) dice "Quedan 0 días…": ¿cómo mostrarías "Último día del año"? Una pista: otra clave, `last`.
4. Idiomas de derecha a izquierda (árabe, hebreo): mira cómo `x_align: CENTER` no te da problemas, pero un `START` sí cambia de lado. Ver [Idiomas](../concepts/localisation.md).

## Errores típicos

* Escribir el mes a mano: se rompe en cuanto llega otro idioma. Usa `Intl`.
* Unir trozos traducidos (`tr('hello') + ' ' + name`): el orden de las palabras cambia entre idiomas. Pon el hueco dentro de la frase: `"Hola, %s"`.
* Olvidar que un número cambia la frase: "1 días". Usa plurales.

Has terminado los ocho ejemplos. Ahora, el porqué de todo esto: [4. Conceptos explicados](../concepts/lifecycle.md).
