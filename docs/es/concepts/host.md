# El objeto `host`: tu enlace con el escritorio

Tu código no ve el [escritorio](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20escritorio%20de%20un%20sistema%20operativo%20y%20qu%C3%A9%20lo%20forma%2C%20con%20un%20ejemplo%20de%20GNOME.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[desktop|escritorio]]-->. Solo ve un [objeto](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20objeto%20en%20JavaScript%2C%20con%20una%20analog%C3%ADa%20de%20ficha%20o%20formulario.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[object|objeto]]--> llamado `host` que el sistema le pasa a `create(host)`. Piensa en `host` como el **mayordomo**: tú le pides cosas ("¿qué hora es en tu [tema](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20tema%20de%20escritorio%20%28claro%2C%20oscuro%2C%20color%20de%20acento%29%20y%20por%20qu%C3%A9%20un%20programa%20debe%20respetarlo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[theme|tema]]-->?", "guárdame esto", "avísame si cambia el tamaño") y él las hace dentro de unos límites.

La referencia exacta, con todos los límites, está en [host-api.md](../../host-api.md). Aquí va el mapa para orientarse.

## Siempre disponible

| Qué necesitas | Miembro de `host` | Ejemplo en la guía |
|---|---|---|
| Colores del tema | `host.theme` → `{foreground, background, dark, accent}` (textos [CSS](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20CSS%20y%20c%C3%B3mo%20se%20escribe%20una%20regla%20sencilla%20%28color%2C%20font-size%29%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[css-style|CSS]]--> tipo `rgba(255, 255, 255, 1)`) | todos |
| Tamaño de la tarjeta | `host.size` → `[ancho, alto]` | 1, 7 |
| Qué sitio es | `host.kind` → `'desktop'` o `'nc'` | (mejor usa el tamaño) |
| Avisarte de cambios | `host.onTheme(cb)`, `host.onResize(cb)` | 1, 7 |
| Textos traducidos | `host.tr(clave, respaldo)`, `host.locale`, `host.languages` | 2, 8 |
| [Ajustes](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20son%20los%20ajustes%20o%20preferencias%20de%20una%20aplicaci%C3%B3n%20y%20c%C3%B3mo%20se%20declaran%20de%20forma%20declarativa.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[settings|Ajustes]]--> del usuario | `host.settings.get`, `.onChange`… | 4, 5 |
| Cajón privado | `host.storage.get`, `.set`, `.remove`… | 3 |
| [Accesibilidad](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20la%20accesibilidad%20en%20software%20y%20qu%C3%A9%20hace%20falta%20para%20que%20una%20aplicaci%C3%B3n%20sea%20accesible.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[accessibility|Accesibilidad]]--> | `host.a11y` → `{reducedMotion, textScale, highContrast}` | 8 |
| [Temporizadores](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20temporizador%20en%20programaci%C3%B3n%20y%20qu%C3%A9%20diferencia%20hay%20entre%20uno%20que%20se%20repite%20y%20uno%20que%20se%20ejecuta%20una%20vez.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[timer|Temporizadores]]--> | `host.timer(seg, fn)`, `host.after(seg, fn)`, `host.clear(id)` | (ver Rendimiento) |
| Pedir una actualización | `host.requestRefresh()` | |
| Escribir en el [registro](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20registro%20o%20log%20en%20programaci%C3%B3n%20y%20c%C3%B3mo%20se%20usa%20para%20encontrar%20errores.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[log|registro]]--> | `host.log(...)` | 5, 6 |
| Quién eres | `host.id`, `host.version`, `host.api`, `host.permissions` | |

## Solo si lo declaras **y** el usuario lo acepta

| [Permiso](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20permiso%20en%20una%20aplicaci%C3%B3n%20o%20plugin%20y%20qu%C3%A9%20significa%20declarar%20permisos%20y%20pedir%20consentimiento.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[permission|Permiso]]--> que declaras | Aparece | Ejemplo |
|---|---|---|
| `network` o `network:<servidor>` | `host.http.get(url)`, `host.http.post(url, cuerpo)` | 5 |
| `exec:<programa>` | `host.exec([programa, ...argumentos])` | 6 |
| `filesystem-read:<ruta>` | `host.readFile(ruta)` | |
| `notifications` | `host.notify(título, texto)` | |
| `open-url` | `host.openUrl(url)` | |
| `launch-app:<id>` | `host.launchApp(id)` | |

Si no lo declaras o no está aceptado, el miembro **no existe** (`host.http === undefined`). Pregunta antes de usarlo: `if (!host.http) {…}`, como en los ejemplos 5 y 6.

## "Vivo" y "congelado"

`host` es un objeto **congelado**: no puedes añadirle ni cambiarle cosas. Pero algunos miembros (`size`, `theme`, `kind`, `a11y`) son "vivos": cada vez que los lees dan el valor de **ahora**. Por eso, en el ejemplo 1, `paint` lee `host.size` dentro de la [función](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20funci%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20una%20analog%C3%ADa%20de%20receta%20de%20cocina%20y%20un%20ejemplo%20en%20JavaScript.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[function|función]]--> y no una vez al empezar: si lo guardaras en una [variable](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20variable%20en%20programaci%C3%B3n%20y%20cu%C3%A1l%20es%20la%20diferencia%20entre%20let%20y%20const%20en%20JavaScript.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[variable|variable]]--> al principio, se quedaría con el tamaño viejo.

## Cosas que puedes importar

Puedes usar cualquier biblioteca de GNOME que el escritorio ya tenga (`gi://St`, `gi://Clutter`, `gi://GLib`, `gi://Gio`, `gi://Pango`, `gi://Cairo`…). **No importes** piezas internas del escritorio (`resource:///org/gnome/shell/…`): no son parte del contrato y cambian entre versiones. `pulsar-widget validate` te avisa si lo haces.

También puedes usar la biblioteca estándar de [JavaScript](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20JavaScript%20y%20para%20qu%C3%A9%20sirve%2C%20explicado%20para%20alguien%20que%20nunca%20ha%20programado.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[javascript|JavaScript]]--> (`Math`, `Date`, `Intl`, `JSON`, `Promise`…).

## Reglas de oro

1. Pide el color, el tamaño y los textos al `host`; no los inventes.
2. Un miembro que depende de un permiso se comprueba antes de usarse.
3. Un [callback](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20callback%20en%20JavaScript%2C%20con%20una%20analog%C3%ADa%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[callback|callback]]--> tiene que volver rápido.
4. Lo que abras, ciérralo en `destroy`.

Siguiente: [Ajustes](settings.md).
