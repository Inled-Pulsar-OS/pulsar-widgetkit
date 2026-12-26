# Idiomas y localización

Que un [widget](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20widget%20de%20escritorio%20y%20para%20qu%C3%A9%20sirve%2C%20con%20ejemplos%20como%20un%20reloj%20o%20el%20tiempo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widget|widget]]--> hable el idioma de cada persona. Hay dos palabras que se confunden:

* [Internacionalizar](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20la%20internacionalizaci%C3%B3n%20%28i18n%29%20de%20un%20software%20y%20c%C3%B3mo%20se%20separan%20los%20textos%20del%20c%C3%B3digo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[i18n|Internacionalizar]]-->: preparar el widget para poder traducirlo (no escribir los textos dentro del código).
* [Localizar](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20la%20localizaci%C3%B3n%20%28l10n%29%20de%20software%20y%20en%20qu%C3%A9%20se%20diferencia%20de%20la%20internacionalizaci%C3%B3n.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[l10n|Localizar]]-->: hacer de verdad las [traducciones](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20c%C3%B3mo%20se%20traducen%20los%20textos%20de%20un%20programa%20con%20ficheros%20de%20idioma%20y%20claves%2C%20con%20un%20ejemplo%20en%20JSON.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[translation|traducciones]]--> y adaptar fechas, números y formatos.

## Dónde van los textos

| Qué | Dónde | Cómo se lee |
|---|---|---|
| Nombre y descripción del widget; etiquetas de los [ajustes](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20son%20los%20ajustes%20o%20preferencias%20de%20una%20aplicaci%C3%B3n%20y%20c%C3%B3mo%20se%20declaran%20de%20forma%20declarativa.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[settings|ajustes]]--> | `widget.json`, como texto simple o `{ "es": "…", "en": "…" }` | lo usa el [host](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20significa%20%27host%27%20o%20anfitri%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20la%20idea%20de%20un%20programa%20que%20ejecuta%20c%C3%B3digo%20de%20otros%20%28plugins%29.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[host|host]]--> para la galería y el editor |
| Textos dentro del widget | `locale/<idioma>.json`, un diccionario plano `{"clave": "texto"}` | `host.tr('clave', 'respaldo')` |
| Fechas, horas, números | `Intl` de [JavaScript](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20JavaScript%20y%20para%20qu%C3%A9%20sirve%2C%20explicado%20para%20alguien%20que%20nunca%20ha%20programado.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[javascript|JavaScript]]--> con `host.locale` | ejemplo 8 |

## Cómo se elige el idioma

**En el [manifiesto](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20manifiesto%20JSON%20y%20para%20qu%C3%A9%20sirve%20en%20una%20aplicaci%C3%B3n%20o%20plugin.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[manifest|manifiesto]]-->** (nombres y etiquetas), el host prueba en este orden: el idioma completo (`es_ES`), el idioma (`es`), el inglés `en`, y por último cualquier entrada que haya.

**En `locale/`**, `host.tr` busca los ficheros según los idiomas preferidos del usuario (por ejemplo `es_ES`, `es`, y al final `en`) y **usa el primer fichero que existe, entero**. Dos consecuencias importantes:

1. **Repite todas las claves** en cada fichero. Si `es.json` no tiene `"night"`, no se va a buscar a `en.json`: sale el respaldo que escribiste en el código.
2. **Siempre incluye `en.json`**: es [la red](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20la%20red%20o%20internet%20en%20t%C3%A9rminos%20sencillos%20y%20c%C3%B3mo%20un%20programa%20pide%20datos%20a%20un%20servidor.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[network|la red]]--> de seguridad final. `pulsar-widget validate` te avisa si falta o si algún idioma no tiene todas las claves del inglés.

## Reglas para escribir textos traducibles

1. **Ninguna frase "a pelo"** en el código. Todo va con `host.tr('clave', 'respaldo')`.
2. **No cortes las frases**: `tr('hello') + ' ' + nombre` no se puede traducir a idiomas con otro orden. Usa un hueco: `"Hola, %s"` y `.replace('%s', nombre)`.
3. **[Plurales](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20c%C3%B3mo%20se%20manejan%20los%20plurales%20en%20la%20traducci%C3%B3n%20de%20software%20y%20por%20qu%C3%A9%20hay%20idiomas%20con%20m%C3%A1s%20de%20dos%20formas.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[plural|Plurales]]-->**: "1 día" / "2 días". Usa `Intl.PluralRules` y claves `_one`/`_other` (ejemplo 8). No escribas "día(s)".
4. **Respaldo siempre**: un widget nunca debe mostrar una clave tipo `night` al usuario.
5. **Fechas y números con `Intl`**, no a mano.
6. **Textos cortos**: en alemán o finés las palabras son largas; da holgura.

## Idiomas que se escriben de derecha a izquierda

El árabe y el hebreo van de derecha a izquierda. No escribas "izquierda"/"derecha": usa **`START`** y **`END`** (`Clutter.ActorAlign.START`), que significan "donde empieza la lectura" y "donde termina", y se invierten solos. El centro (`CENTER`) no cambia.

## Cómo añadir un idioma, paso a paso

1. Copia `locale/en.json` a `locale/fr.json` (el código del idioma: `fr`, `pt`, `pt_BR`, `de`…).
2. Traduce **los valores**, no las claves.
3. Añade el idioma a `name` y `description` de `widget.json` si quieres: `"fr": "…"`.
4. `pulsar-widget validate .`: te dirá si falta alguna clave.
5. Cambia el idioma de tu sesión y mira cómo queda.

## Qué se traduce de la herramienta

La herramienta `pulsar-widget` también está traducida (gettext, en `po/`). Eso es independiente de tus widgets.

Referencia: [manifest.md, localised strings](../../manifest.md#localised-strings), [host-api.md, Localisation](../../host-api.md#localisation). Siguiente: [5. Publicar y distribuir](../publish/package.md).
