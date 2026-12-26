# 3. Aprende construyendo

Ocho [widgets](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20widget%20de%20escritorio%20y%20para%20qu%C3%A9%20sirve%2C%20con%20ejemplos%20como%20un%20reloj%20o%20el%20tiempo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widget|widgets]]--> pequeños, de más fácil a más difícil. Cada uno añade **una idea nueva** y reutiliza lo que ya sabes. Todos son carpetas reales del [repositorio](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20repositorio%20git%20y%20para%20qu%C3%A9%20sirve%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[repository|repositorio]]-->, dentro de `examples/`, y se comprueban con un script (`examples/check.sh`), así que **funcionan**.

| # | Widget | Idea nueva | [Permisos](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20permiso%20en%20una%20aplicaci%C3%B3n%20o%20plugin%20y%20qu%C3%A9%20significa%20declarar%20permisos%20y%20pedir%20consentimiento.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[permission|Permisos]]--> |
|---|---|---|---|
| 1 | [Reloj sencillo](01-clock.md) | un [actor](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20actor%20en%20Clutter%20y%20GNOME%20Shell%2C%20con%20una%20analog%C3%ADa%20de%20piezas%20de%20Lego.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[actor|actor]]--> que se actualiza solo | ninguno |
| 2 | [Saludo](02-greeting.md) | decidir con `if`, textos [traducibles](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20c%C3%B3mo%20se%20traducen%20los%20textos%20de%20un%20programa%20con%20ficheros%20de%20idioma%20y%20claves%2C%20con%20un%20ejemplo%20en%20JSON.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[translation|traducibles]]--> con `host.tr` | ninguno |
| 3 | [Días juntos](03-counter.md) | guardar datos con `host.storage` | ninguno |
| 4 | [Cuenta atrás](04-countdown.md) | [ajustes](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20son%20los%20ajustes%20o%20preferencias%20de%20una%20aplicaci%C3%B3n%20y%20c%C3%B3mo%20se%20declaran%20de%20forma%20declarativa.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[settings|ajustes]]--> configurables con `host.settings` | ninguno |
| 5 | [Temperatura](05-temperature.md) | pedir datos a [internet](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20la%20red%20o%20internet%20en%20t%C3%A9rminos%20sencillos%20y%20c%C3%B3mo%20un%20programa%20pide%20datos%20a%20un%20servidor.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[network|internet]]--> con `host.http` | `network:api.open-meteo.com` |
| 6 | [Batería](06-battery.md) | ejecutar un programa con `host.exec` | `exec:upower` |
| 7 | [Tarjeta adaptable](07-sizes.md) | varios tamaños y `onResize` | ninguno |
| 8 | [Hoy](08-locale.md) | idiomas, fechas y [plurales](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20c%C3%B3mo%20se%20manejan%20los%20plurales%20en%20la%20traducci%C3%B3n%20de%20software%20y%20por%20qu%C3%A9%20hay%20idiomas%20con%20m%C3%A1s%20de%20dos%20formas.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[plural|plurales]]--> | ninguno |

## Cómo probar un ejemplo

Los ficheros están en `examples/org.example.<nombre>/` del repositorio de [WidgetKit](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20kit%20o%20sistema%20para%20crear%20widgets%20%28WidgetKit%20de%20Pulsar%20OS%29%20y%20qu%C3%A9%20problema%20resuelve.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widgetkit|WidgetKit]]-->. Tienes dos caminos:

**Camino A, tecleando (el que más enseña).** Crea la carpeta y los ficheros copiando el código de cada página. Así lees cada línea.

```sh
mkdir -p org.example.clock/locale
# crea org.example.clock/widget.json y org.example.clock/widget.js con el contenido de la página
pulsar-widget validate -W org.example.clock
pulsar-widget link org.example.clock
pulsar-widget enable org.example.clock
```

**Camino B, usando la carpeta del repositorio.** Si has clonado el repositorio:

```sh
pulsar-widget validate -W examples/org.example.clock
pulsar-widget link examples/org.example.clock
pulsar-widget enable org.example.clock
```

Para quitar un ejemplo cuando acabes: `pulsar-widget disable org.example.clock` y `pulsar-widget unlink org.example.clock`.

## Cómo sabemos que funcionan

El script `examples/check.sh` hace, para los ocho, sin abrir tu [escritorio](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20escritorio%20de%20un%20sistema%20operativo%20y%20qu%C3%A9%20lo%20forma%2C%20con%20un%20ejemplo%20de%20GNOME.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[desktop|escritorio]]-->:

1. `pulsar-widget validate -W` (la única [excepción](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20error%20o%20excepci%C3%B3n%20en%20programaci%C3%B3n%20y%20c%C3%B3mo%20se%20lee%20un%20mensaje%20de%20error%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[error|excepción]]--> es la batería, que avisa de que ejecuta un programa: es verdad y es lo que hace);
2. los empaqueta, verifica e instala en una carpeta temporal;
3. prueba su lógica con `gjs` (fechas, lectura de datos, mensajes de error, idiomas) y los hace pasar por el código real del [host](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20significa%20%27host%27%20o%20anfitri%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20la%20idea%20de%20un%20programa%20que%20ejecuta%20c%C3%B3digo%20de%20otros%20%28plugins%29.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[host|host]]--> cuando lo encuentra;
4. comprueba que el código de estas páginas es **idéntico** al de los ficheros.

Lo que **no** puede probar es el aspecto: cómo se pinta con [Clutter](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20Clutter%20en%20GNOME%20y%20qu%C3%A9%20hace%2C%20explicado%20a%20un%20principiante.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[clutter|Clutter]]--> en el escritorio. Eso lo ves tú; en cada página te decimos qué debe aparecer ("esto lo verás en tu escritorio").

## Reglas del juego

* Los textos que verá el usuario van en `locale/<idioma>.json` o como `{ "es": …, "en": … }`, no escritos a pelo en el código.
* Los colores salen de `host.theme`, no se inventan.
* Nada de [temporizadores](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20temporizador%20en%20programaci%C3%B3n%20y%20qu%C3%A9%20diferencia%20hay%20entre%20uno%20que%20se%20repite%20y%20uno%20que%20se%20ejecuta%20una%20vez.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[timer|temporizadores]]--> rápidos: el sistema ya te llama cuando toca (`refreshInterval`).
* Si algo puede fallar (internet, un programa), el widget debe decirlo con calma en vez de romperse.

Empieza por el [Reloj](01-clock.md).
