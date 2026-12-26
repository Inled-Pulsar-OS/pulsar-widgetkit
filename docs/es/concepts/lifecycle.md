# El ciclo de vida de un widget

El **[ciclo de vida](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20ciclo%20de%20vida%20de%20un%20componente%20de%20software%20%28crear%2C%20actualizar%2C%20destruir%29%2C%20con%20una%20analog%C3%ADa.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[lifecycle|ciclo de vida]]-->** es la historia de un [widget](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20widget%20de%20escritorio%20y%20para%20qu%C3%A9%20sirve%2C%20con%20ejemplos%20como%20un%20reloj%20o%20el%20tiempo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widget|widget]]--> desde que aparece hasta que desaparece. Entenderla evita la mitad de los [errores](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20error%20o%20excepci%C3%B3n%20en%20programaci%C3%B3n%20y%20c%C3%B3mo%20se%20lee%20un%20mensaje%20de%20error%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[error|errores]]-->.

## La historia, en seis escenas

```
        ┌──────────────┐
        │ 1. El host    │   lee widget.json y lo valida
        │    te descubre│   (si algo está mal: se salta y lo anota en el registro)
        └──────┬───────┘
               ▼
        ┌──────────────┐
        │ 2. create()   │   se llama UNA vez; construyes actores y te suscribes
        └──────┬───────┘
               ▼
        ┌──────────────┐
        │ 3. refresh()  │   se llama una vez al empezar y luego cada
        │               │   refreshInterval segundos (más los avisos)
        └──────┬───────┘
               ▼
        ┌──────────────┐
        │ 4. Avisos     │   onTheme, onResize, settings.onChange,
        │               │   temporizadores: el host te llama cuando pasa algo
        └──────┬───────┘
               ▼
        ┌──────────────┐
        │ 5. destroy()  │   una vez, al quitar, recargar o cerrar sesión
        └──────────────┘
```

(Y la escena 6, si tu código falla repetidamente: el [host](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20significa%20%27host%27%20o%20anfitri%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20la%20idea%20de%20un%20programa%20que%20ejecuta%20c%C3%B3digo%20de%20otros%20%28plugins%29.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[host|host]]--> te desactiva. Más abajo.)

## Escena por escena

**1. Descubrimiento.** El host mira en dos carpetas: `/usr/share/pulsar-widgets/` (widgets instalados por el sistema) y `~/.local/share/pulsar-widgets/` (los tuyos). Lee cada `widget.json` y lo [valida](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20significa%20validar%20un%20fichero%20de%20configuraci%C3%B3n%20y%20por%20qu%C3%A9%20es%20%C3%BAtil%20hacerlo%20antes%20de%20ejecutar%20un%20programa.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[validate|valida]]-->. Si el nombre de la carpeta no es el id, o falta `widget.js`, o el [manifiesto](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20manifiesto%20JSON%20y%20para%20qu%C3%A9%20sirve%20en%20una%20aplicaci%C3%B3n%20o%20plugin.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[manifest|manifiesto]]--> está mal, **se salta** ese widget y escribe el motivo en el [registro](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20registro%20o%20log%20en%20programaci%C3%B3n%20y%20c%C3%B3mo%20se%20usa%20para%20encontrar%20errores.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[log|registro]]-->: `[WidgetKit] <ruta>: <motivo>`.

**2. `create(host)`.** Es el punto de entrada. Se llama **una vez por cada sitio** donde esté el widget: si lo tienes en el [escritorio](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20escritorio%20de%20un%20sistema%20operativo%20y%20qu%C3%A9%20lo%20forma%2C%20con%20un%20ejemplo%20de%20GNOME.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[desktop|escritorio]]--> y en el Centro de notificaciones, son **dos instancias independientes**, cada una con su propio `create`. Debe:

* construir los [actores](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20actor%20en%20Clutter%20y%20GNOME%20Shell%2C%20con%20una%20analog%C3%ADa%20de%20piezas%20de%20Lego.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[actor|actores]]--> y devolver `{ actor, refresh?, destroy? }`;
* hacerlo **de forma síncrona** (no puede ser `async`): el host espera el resultado;
* ser **rápido**: el host registra un aviso si tarda más de 250 ms;
* no hacer trabajo pesado ni [peticiones](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20petici%C3%B3n%20HTTP%20GET%20y%20qu%C3%A9%20contiene%20la%20respuesta%20%28c%C3%B3digo%20de%20estado%2C%20cuerpo%29%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[http-request|peticiones]]-->: eso va en `refresh`.

Si lanza un error o no devuelve `actor`, la tarjeta muestra su nombre con un ⚠.

**3. `refresh()`.** Se llama al arrancar y luego, como mucho, cada `refreshInterval` segundos. El host "mira el reloj" cada 5 segundos y llama a quien le toca; por eso un `refreshInterval` de 1 no hace que te llamen cada segundo. Con `0`, solo se llama la primera vez, y si quieres otra vez usas `host.requestRefresh()` (como mucho una vez por segundo). Debe volver rápido: lo que sea lento va sin `await` y termina por su cuenta (ejemplos 5 y 6).

**4. Avisos.** Todo lo que registras con `host.onTheme(cb)`, `host.onResize(cb)`, `host.settings.onChange(cb)`, y los [temporizadores](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20temporizador%20en%20programaci%C3%B3n%20y%20qu%C3%A9%20diferencia%20hay%20entre%20uno%20que%20se%20repite%20y%20uno%20que%20se%20ejecuta%20una%20vez.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[timer|temporizadores]]--> `host.timer`/`host.after`. El host los llama cuando ocurre la cosa. No tienes que vigilar nada.

**5. `destroy()`.** Una única vez. Al quitar el widget, recargarlo (por guardar un cambio) o cerrar la sesión. Aquí **liberas lo que creaste por tu cuenta**: quitas oyentes (`off()`), cierras lo abierto. El host ya limpia por ti los temporizadores creados con `host.timer`/`host.after`, los oyentes de `host.settings.onChange` y las peticiones en curso de `host.http`/`host.exec`; pero tus propias [variables](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20variable%20en%20programaci%C3%B3n%20y%20cu%C3%A1l%20es%20la%20diferencia%20entre%20let%20y%20const%20en%20JavaScript.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[variable|variables]]--> de estado tipo `alive = false` las pones tú.

## ¿Y si mi código falla?

Una excepción dentro de `refresh`, de un temporizador o de un aviso **no tumba el escritorio**: el host la captura y la escribe en el registro. Si falla **tres veces seguidas**, destruye la instancia y la tarjeta muestra el aviso ⚠. Guardar un cambio en el fichero la recarga.

Y dos cosas que el host **no** puede arreglar:

* un **bucle infinito** (`while (true) {}`): congela el escritorio entero;
* una llamada que **bloquea** (esperar a un programa sin `await`, leer algo lento de forma síncrona): congela el escritorio mientras dura.

Cualquier [callback](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20callback%20en%20JavaScript%2C%20con%20una%20analog%C3%ADa%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[callback|callback]]--> que tarde más de 50 ms se anota en el registro como aviso (solo las 3 primeras veces por widget, para no llenarlo): son los síntomas de que estás a punto de dejar el escritorio a trompicones.

## Un esquema para recordar

| Quiero… | Lo hago en… |
|---|---|
| construir la interfaz | `create` |
| escribir datos que cambian con el tiempo | `refresh` |
| reaccionar a un cambio de [tema](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20tema%20de%20escritorio%20%28claro%2C%20oscuro%2C%20color%20de%20acento%29%20y%20por%20qu%C3%A9%20un%20programa%20debe%20respetarlo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[theme|tema]]-->, tamaño o ajuste | el aviso correspondiente |
| apagar lo que abrí | `destroy` |
| pedir datos a [internet](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20la%20red%20o%20internet%20en%20t%C3%A9rminos%20sencillos%20y%20c%C3%B3mo%20un%20programa%20pide%20datos%20a%20un%20servidor.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[network|internet]]--> o ejecutar un programa | `refresh` (sin bloquear) |

## Qué recomienda la especificación

Los números (250 ms, 50 ms, 3 fallos, 8 temporizadores) están en la [especificación v2, sección 5](../../spec-v2.md#5-entry-module-and-lifecycle) y en la [referencia de la API del host](../../host-api.md#lifecycle).

Siguiente: [El objeto host](host.md).
