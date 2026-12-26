# Ejemplo 5: Temperatura (hablar con internet)

**Objetivo.** Mostrar la temperatura actual de un lugar, pidiéndola a un servicio web gratuito.

**Conceptos nuevos:** [permiso](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20permiso%20en%20una%20aplicaci%C3%B3n%20o%20plugin%20y%20qu%C3%A9%20significa%20declarar%20permisos%20y%20pedir%20consentimiento.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[permission|permiso]]--> de red, [API web](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20API%20web%20%28REST%29%20y%20c%C3%B3mo%20se%20pide%20informaci%C3%B3n%20a%20un%20servicio%20como%20la%20del%20tiempo%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[web-api|API web]]-->, [petición HTTP](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20petici%C3%B3n%20HTTP%20GET%20y%20qu%C3%A9%20contiene%20la%20respuesta%20%28c%C3%B3digo%20de%20estado%2C%20cuerpo%29%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[http-request|petición HTTP]]-->, [async / await](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20c%C3%B3mo%20funcionan%20async%20y%20await%20en%20JavaScript%2C%20con%20una%20analog%C3%ADa%20y%20un%20ejemplo%20sencillo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[async-await|async / await]]-->, [promesas](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20Promise%20en%20JavaScript%2C%20con%20una%20analog%C3%ADa%20de%20pedir%20comida%20a%20domicilio.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[promise|promesas]]-->, [try / catch](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20c%C3%B3mo%20funciona%20try%2Fcatch%2Ffinally%20en%20JavaScript%20para%20manejar%20errores%2C%20con%20una%20analog%C3%ADa.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[try-catch|try / catch]]-->, qué hacer cuando no hay [internet](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20la%20red%20o%20internet%20en%20t%C3%A9rminos%20sencillos%20y%20c%C3%B3mo%20un%20programa%20pide%20datos%20a%20un%20servidor.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[network|internet]]-->.

**Carpeta:** `examples/org.example.temperature/`. **Permisos:** `network:api.open-meteo.com`.

> Los datos vienen de [Open-Meteo](https://open-meteo.com/), un servicio gratuito para uso no comercial que no pide clave y cuyos datos se publican con [licencia](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20licencia%20de%20software%20y%20qu%C3%A9%20diferencias%20hay%20entre%20MIT%2C%20GPL%20y%20CC0%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[licence|licencia]]--> CC BY 4.0 (hay que citarlo: por eso el [widget](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20widget%20de%20escritorio%20y%20para%20qu%C3%A9%20sirve%2C%20con%20ejemplos%20como%20un%20reloj%20o%20el%20tiempo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widget|widget]]--> muestra su nombre). Consulta sus condiciones antes de usarlo en un producto.

## Cómo funciona una API web, en cristiano

Una API web<!--[[web-api|API web]]--> es una **ventanilla** de un [servidor](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20servidor%20en%20inform%C3%A1tica%20y%20c%C3%B3mo%20contesta%20a%20lo%20que%20le%20pide%20un%20cliente.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[server|servidor]]-->: tú le haces una pregunta con una dirección y te contesta con datos. Aquí la pregunta es:

```
https://api.open-meteo.com/v1/forecast?latitude=40.42&longitude=-3.7&current=temperature_2m
```

que significa "dime la temperatura actual (`temperature_2m`) en esta latitud y longitud". El servidor responde en [JSON](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20formato%20JSON%20y%20c%C3%B3mo%20se%20escribe%2C%20para%20alguien%20que%20nunca%20ha%20programado.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[json|JSON]]-->:

```json
{"current": {"time": "2026-12-26T23:00", "temperature_2m": 2.7}, "current_units": {"temperature_2m": "°C"}}
```

(Recortado: la respuesta real trae más campos). Nosotros solo leemos `current.temperature_2m`.

## Dos ideas clave antes del código

**1. Internet tarda.** Pedir algo a un servidor lleva medio segundo… o diez, o falla. Si tu código se quedara **esperando parado**, se congelaría el [escritorio](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20escritorio%20de%20un%20sistema%20operativo%20y%20qu%C3%A9%20lo%20forma%2C%20con%20un%20ejemplo%20de%20GNOME.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[desktop|escritorio]]--> entero (recuerda: vives dentro de él). Por eso la petición es **asíncrona**: dices "avísame cuando llegue" y sigues. En [JavaScript](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20JavaScript%20y%20para%20qu%C3%A9%20sirve%2C%20explicado%20para%20alguien%20que%20nunca%20ha%20programado.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[javascript|JavaScript]]--> eso se escribe con `async` y `await`:

```js
const res = await host.http.get(url);   // "espera la respuesta SIN bloquear el escritorio"
```

`await` solo funciona dentro de una [función](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20funci%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20una%20analog%C3%ADa%20de%20receta%20de%20cocina%20y%20un%20ejemplo%20en%20JavaScript.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[function|función]]--> marcada `async`. Mientras espera, el escritorio sigue vivo. Lo que devuelve `host.http.get` es una promesa<!--[[promise|promesa]]-->: "te prometo un resultado más tarde".

**2. No se puede salir a internet sin permiso.** `host.http` **no existe** hasta que declaras el permiso en `widget.json` **y** el usuario lo acepta. Y solo puede hablar con los servidores que declares.

## La ficha: `widget.json`

<!-- file: examples/org.example.temperature/widget.json -->
```json
{
  "apiVersion": 2,
  "id": "org.example.temperature",
  "name": { "en": "Temperature", "es": "Temperatura" },
  "description": {
    "en": "The current temperature at a place, from the free Open-Meteo service.",
    "es": "La temperatura actual de un lugar, del servicio gratuito Open-Meteo."
  },
  "version": "1.0.0",
  "author": "Inled Group",
  "license": "CC0-1.0",
  "entry": "widget.js",
  "hosts": {
    "desktop": { "size": [200, 140] },
    "nc": { "size": "half" }
  },
  "category": "weather",
  "refreshInterval": 900,
  "permissions": ["network:api.open-meteo.com"],
  "settings": [
    {
      "key": "place", "type": "text", "default": "Madrid", "maxLength": 30,
      "label": { "en": "Place name", "es": "Nombre del lugar" },
      "description": { "en": "Only a label. The position comes from the two numbers below.", "es": "Solo una etiqueta. La posición sale de los dos números de abajo." }
    },
    {
      "key": "latitude", "type": "number", "min": -90, "max": 90, "step": 0.01, "default": 40.42,
      "label": { "en": "Latitude", "es": "Latitud" }
    },
    {
      "key": "longitude", "type": "number", "min": -180, "max": 180, "step": 0.01, "default": -3.7,
      "label": { "en": "Longitude", "es": "Longitud" }
    }
  ]
}
```

Lo nuevo:

* `"permissions": ["network:api.open-meteo.com"]`: "necesito hablar con **ese** servidor, y con ningún otro". Es la forma estrecha del permiso de red. Existe `"network"` a secas (cualquier servidor), pero **pide siempre lo mínimo**.
* `"refreshInterval": 900`: 15 minutos. El servicio actualiza sus datos cada 15 minutos; preguntar más a menudo solo gasta batería y molesta al servidor.
* [Ajustes](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20son%20los%20ajustes%20o%20preferencias%20de%20una%20aplicaci%C3%B3n%20y%20c%C3%B3mo%20se%20declaran%20de%20forma%20declarativa.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[settings|Ajustes]]--> `number` (con decimales) para latitud y longitud: son tus coordenadas. Búscalas en un mapa en línea.

## Los textos

<!-- file: examples/org.example.temperature/locale/es.json -->
```json
{ "noPermission": "Permite el acceso a la red en Editar widget…", "offline": "Sin datos ahora mismo" }
```

<!-- file: examples/org.example.temperature/locale/en.json -->
```json
{ "noPermission": "Allow network access in Edit Widget…", "offline": "No data right now" }
```

## El código: `widget.js`

<!-- file: examples/org.example.temperature/widget.js -->
```js
// Example 5: a widget that calls a web API. Guide: docs/es/projects/05-temperature.md
import Clutter from 'gi://Clutter';
import St from 'gi://St';

// The server answers with JSON like {"current": {"temperature_2m": 2.7}, "current_units": {"temperature_2m": "°C"}}.
// This function takes that answer (already turned into an object) and returns {value, unit}, or null if it is not what we expect.
export function parseTemperature(answer) {
    const value = answer?.current?.temperature_2m;
    if (typeof value !== 'number' || !Number.isFinite(value))
        return null;
    return {value, unit: answer?.current_units?.temperature_2m ?? '°C'};
}

export function buildUrl(latitude, longitude) {
    return 'https://api.open-meteo.com/v1/forecast' +
        `?latitude=${encodeURIComponent(latitude)}&longitude=${encodeURIComponent(longitude)}&current=temperature_2m`;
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
        const place = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        const number = new St.Label({x_align: Clutter.ActorAlign.CENTER, text: '…'});
        const note = new St.Label({x_align: Clutter.ActorAlign.CENTER});
        box.add_child(place);
        box.add_child(number);
        box.add_child(note);

        const paint = () => {
            place.style = `color: ${host.theme.foreground}; font-size: 14px; font-weight: 700;`;
            number.style = `color: ${host.theme.foreground}; font-size: 40px; font-weight: 700;`;
            note.style = `color: ${host.theme.foreground}; font-size: 11px;`;
        };

        let alive = true;           // becomes false in destroy(): an answer that arrives late must not touch dead actors
        let busy = false;           // do not start a second request while one is still on its way

        const show = (big, small) => {
            number.text = big;
            note.text = small;
            box.accessible_name = `${place.text}: ${big} ${small}`;
        };

        const load = async () => {
            place.text = host.settings.get('place');
            // If the permission is not declared or not allowed yet, host.http does not exist. Say so instead of failing.
            if (!host.http) {
                show('—', host.tr('noPermission', 'Allow network access in Edit Widget…'));
                return;
            }
            if (busy)
                return;
            busy = true;
            try {
                const res = await host.http.get(buildUrl(host.settings.get('latitude'), host.settings.get('longitude')));
                if (!alive)
                    return;
                if (!res.ok)
                    throw new Error(`HTTP ${res.status}`);
                const t = parseTemperature(res.json());
                if (!t)
                    throw new Error('unexpected answer');
                show(`${Math.round(t.value)}${t.unit}`, 'Open-Meteo');
            } catch (e) {
                host.log('could not load the temperature:', e.message);
                if (alive)
                    show('—', host.tr('offline', 'No data right now'));
            } finally {
                busy = false;
            }
        };

        const off = host.settings.onChange(() => load());
        host.onTheme(paint);
        paint();
        load();

        return {
            actor: box,
            refresh() {
                load();             // we do not wait for the answer: refresh() must return quickly
            },
            destroy() {
                alive = false;
                off();
            },
        };
    },
};
```

## Línea a línea

**`parseTemperature(answer)`.** Recibe lo que contestó el servidor (ya convertido en [objeto](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20objeto%20en%20JavaScript%2C%20con%20una%20analog%C3%ADa%20de%20ficha%20o%20formulario.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[object|objeto]]-->) y saca el número. Fíjate en `answer?.current?.temperature_2m`: los `?.` significan "si `answer` o `current` no existen, no explotes: devuelve `undefined`". **Nunca te fíes de lo que viene de internet**: puede cambiar, venir incompleto o ser otra cosa. Si no es un número, devolvemos `null` y quien llama decide qué mostrar.

**`buildUrl(latitude, longitude)`.** Monta la dirección. `encodeURIComponent` protege caracteres especiales dentro de una [dirección web](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20partes%20tiene%20una%20URL%20%28protocolo%2C%20servidor%2C%20ruta%2C%20par%C3%A1metros%29%20explicado%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[url|dirección web]]-->.

**`let alive = true; let busy = false;`.** Dos banderas ([booleanos](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20booleano%20en%20programaci%C3%B3n%20%28true%20y%20false%29%20y%20para%20qu%C3%A9%20se%20usa%20en%20un%20if.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[boolean|booleanos]]-->):

* `alive`: "sigo vivo". Si el widget se destruye mientras la respuesta viaja, cuando llegue no debe tocar [actores](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20actor%20en%20Clutter%20y%20GNOME%20Shell%2C%20con%20una%20analog%C3%ADa%20de%20piezas%20de%20Lego.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[actor|actores]]--> que ya no existen. `destroy()` la pone a `false`.
* `busy`: "ya hay una petición en camino". Si `refresh` se dispara otra vez, no lanzamos una segunda.

**`const show = (big, small) => {…}`.** Un pequeño ayudante que escribe los dos textos y el [nombre accesible](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20nombre%20accesible%20de%20un%20elemento%20en%20accesibilidad%20y%20c%C3%B3mo%20lo%20usan%20los%20lectores%20de%20pantalla.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[accessible-name|nombre accesible]]-->. Evita repetir.

**`const load = async () => {…}`.** La función `async` que hace el trabajo.

1. `if (!host.http) {…}`: si no existe `host.http` (permiso no declarado o no aceptado), **lo decimos con un texto claro** y salimos. En lugar de un error misterioso, el usuario lee "Permite el acceso a la red en Editar widget…".
2. `busy = true; try {…} catch {…} finally {…}`: el bloque try / catch / finally<!--[[try-catch|try / catch / finally]]--> significa "**intenta** esto; **si falla**, haz esto otro; **pase lo que pase**, haz esto al final". Es la red de seguridad: sin ella, un fallo de red lanzaría un error.
3. `await host.http.get(url)`: pide la dirección. Devuelve un objeto con `status` (200 = bien), `ok` (verdadero si 200–299), `text` y `json()` (el contenido ya convertido).
4. `if (!res.ok) throw new Error(…)`: si el servidor dice que no (404, 500…), lanzamos un error a propósito, y lo recoge el `catch`.
5. `catch (e)`: aquí caen **todos** los fallos: sin internet, servidor caído, tiempo agotado, servidor no permitido. Escribimos el detalle con `host.log` (para ti, en el [registro](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20registro%20o%20log%20en%20programaci%C3%B3n%20y%20c%C3%B3mo%20se%20usa%20para%20encontrar%20errores.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[log|registro]]-->) y mostramos algo amable al usuario: `—` y "Sin datos ahora mismo".
6. `finally { busy = false; }`: ocurra lo que ocurra, liberamos la bandera.

**`refresh() { load(); }`.** `refresh` **no espera** a `load()` (no lleva `await`): tiene que volver enseguida. La petición sigue sola y, cuando acabe, `show` actualiza los textos.

**`host.settings.onChange(() => load())`.** Si el usuario cambia la latitud, volvemos a pedir.

## Cómo se prueba esto sin internet

`host.http` es del [host](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20significa%20%27host%27%20o%20anfitri%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20la%20idea%20de%20un%20programa%20que%20ejecuta%20c%C3%B3digo%20de%20otros%20%28plugins%29.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[host|host]]-->, así que en las pruebas se sustituye por uno [falso](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20mock%20o%20doble%20de%20pruebas%20en%20programaci%C3%B3n%2C%20con%20una%20analog%C3%ADa%20de%20maniqu%C3%AD%20de%20pr%C3%A1cticas.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[mock|falso]]--> que devuelve respuestas inventadas (`examples/test/examples.test.js`): una buena, un error 500, una [excepción](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20error%20o%20excepci%C3%B3n%20en%20programaci%C3%B3n%20y%20c%C3%B3mo%20se%20lee%20un%20mensaje%20de%20error%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[error|excepción]]-->, una respuesta tardía tras `destroy()`, y la ausencia del permiso. Cada caso comprueba lo que el widget "dibujó". Y `parseTemperature` se prueba con respuestas reales y con basura.

## Qué debes ver

**Primera vez, sin permiso:** la tarjeta dice "Permite el acceso a la red en Editar widget…". Ve a **Editar widget…**, donde aparece el permiso con los botones *Permitir* y *Revocar*; o desde la [terminal](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20la%20terminal%20o%20l%C3%ADnea%20de%20comandos%20en%20Linux%20y%20c%C3%B3mo%20empezar%20a%20usarla%20sin%20miedo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[terminal|terminal]]-->:

```sh
pulsar-widget grant org.example.temperature
```

Te enseña el permiso (`Connect to api.open-meteo.com`, riesgo bajo) y pide confirmación.

**Con permiso, esto lo verás en tu escritorio:** pasa un instante en `…` y después aparece la temperatura.

```
┌──────────────────┐
│     Madrid       │
│       3°C        │
│   Open-Meteo     │
└──────────────────┘
```

**Sin internet:** `—` y "Sin datos ahora mismo". Cuando vuelva la conexión, en la siguiente actualización (hasta 15 minutos) se recupera sola. Para no esperar: `pulsar-widget reload org.example.temperature`.

## Prueba a cambiar…

1. Pon las coordenadas de tu ciudad en "Editar widget…".
2. Pide también el viento: añade `,wind_speed_10m` a `current=` en `buildUrl`, y lee `answer.current.wind_speed_10m` (la respuesta trae `current_units` para las unidades). Muéstralo en `note`.
3. Cambia `network:api.open-meteo.com` por otro servidor en el [manifiesto](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20manifiesto%20JSON%20y%20para%20qu%C3%A9%20sirve%20en%20una%20aplicaci%C3%B3n%20o%20plugin.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[manifest|manifiesto]]--> sin cambiar el código. Reinicia el widget: ahora `host.http.get` falla con "…is not in this widget's network permission". Eso es el permiso estrecho funcionando.
4. Desconecta el wifi y espera un refresco.

## Errores típicos

* `host.http is undefined`: no has declarado `network` o no está aceptado (`pulsar-widget info org.example.temperature` muestra `consent: NOT granted`).
* `only https:// is allowed`: solo se permiten direcciones `https://` (la excepción es `http://` a tu propio ordenador, para pruebas).
* Respuesta enorme: hay un tope de 1 MiB [por defecto](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20valor%20por%20defecto%20en%20la%20configuraci%C3%B3n%20de%20un%20programa%20y%20por%20qu%C3%A9%20es%20importante%20elegir%20uno%20bueno.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[default-value|por defecto]]-->.
* Pedir cada segundo: no. Mira [Rendimiento](../concepts/performance.md).

Siguiente: [Ejemplo 6, ejecutar un programa](06-battery.md).
