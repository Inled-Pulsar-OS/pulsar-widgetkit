# 7. Preguntas y errores comunes

Si algo no funciona, casi siempre es una de estas. Las más comunes, primero.

## Primero, mira el registro

Casi todo lo que le pasa a un [widget](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20widget%20de%20escritorio%20y%20para%20qu%C3%A9%20sirve%2C%20con%20ejemplos%20como%20un%20reloj%20o%20el%20tiempo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widget|widget]]--> queda escrito:

```sh
journalctl --user -b -o cat /usr/bin/gnome-shell | grep WidgetKit
```

Las líneas empiezan por `[WidgetKit] <id>:`. Si tu código usa `host.log(...)`, sale ahí. Y antes de nada, valida:

```sh
pulsar-widget validate -W <carpeta>
```

## "El widget no aparece"

Compruébalo en este orden:

1. **¿Está instalado?** `pulsar-widget list`. Si no sale, ejecuta `pulsar-widget link <carpeta>` o `install`.
2. **¿Es válido?** `pulsar-widget validate <carpeta>`. Un paquete inválido se salta y el motivo queda en el [registro](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20registro%20o%20log%20en%20programaci%C3%B3n%20y%20c%C3%B3mo%20se%20usa%20para%20encontrar%20errores.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[log|registro]]-->.
3. **¿La carpeta se llama igual que el id?** Si no, `validate` y `link` se quejan (`pack` sí lo arregla al empaquetar).
4. **¿Está colocado?** Instalar no coloca. `pulsar-widget enable <id>` (o **Editar widgets…** en el Centro de notificaciones). `list` muestra `placed: desktop` si está colocado, y `placed: -` si no.
5. **¿Declara el sitio?** Si `hosts` solo tiene `desktop`, no se ofrece en el Centro de notificaciones.
6. **¿Pide una API más nueva?** Con `minApi` mayor que la del sistema, se ignora con un mensaje en el registro.
7. **Fuerza una recarga:** `pulsar-widget reload <id>`.

## "Aparece con un triángulo de aviso ⚠"

`create()` lanzó un error, no devolvió un `actor`, o `refresh()` falló tres veces seguidas. Mira el registro, arregla el código y **guarda el fichero**: se recarga solo.

## "Dice permiso denegado" / `host.http is undefined` / `host.exec is undefined`

Falta el [permiso](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20permiso%20en%20una%20aplicaci%C3%B3n%20o%20plugin%20y%20qu%C3%A9%20significa%20declarar%20permisos%20y%20pedir%20consentimiento.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[permission|permiso]]-->, o no está aceptado todavía.

1. ¿Lo declaraste? Mira `permissions` en `widget.json`: `["network:api.ejemplo.org"]`, `["exec:upower"]`.
2. ¿Lo aceptó el usuario? `pulsar-widget info <id>`: si la línea `consent:` dice `NOT granted`, ejecuta `pulsar-widget grant <id>` (o pulsa *Permitir* en **Editar widget…**) y luego `pulsar-widget reload <id>`.
3. Si el error es `host.http: xxx is not in this widget's network permission` o `host.exec: xxx is not in this widget's exec permissions`, el permiso está, pero **no cubre ese [servidor](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20servidor%20en%20inform%C3%A1tica%20y%20c%C3%B3mo%20contesta%20a%20lo%20que%20le%20pide%20un%20cliente.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[server|servidor]]--> o programa**: la lista declarada es más estrecha que lo que pides.
4. En el registro, el aviso `permissions not granted yet (…); its host APIs are off` lo confirma.

## "Error de red"

* `host.http: only https:// is allowed`: usa `https://`.
* `host.http: timeout`: el servidor no respondió a tiempo (15 s [por defecto](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20valor%20por%20defecto%20en%20la%20configuraci%C3%B3n%20de%20un%20programa%20y%20por%20qu%C3%A9%20es%20importante%20elegir%20uno%20bueno.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[default-value|por defecto]]-->).
* `host.http: response larger than … bytes`: la respuesta es mayor de 1 MiB.
* `host.http: too many requests in flight`: hay 4 [peticiones](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20petici%C3%B3n%20HTTP%20GET%20y%20qu%C3%A9%20contiene%20la%20respuesta%20%28c%C3%B3digo%20de%20estado%2C%20cuerpo%29%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[http-request|peticiones]]--> sin acabar. No lances una nueva mientras otra sigue (mira `busy` en el ejemplo 5).

## "He cambiado el código y no pasa nada"

* Guarda el fichero y espera un segundo. Si no, `pulsar-widget reload <id>`.
* Si cambiaste un fichero que tu `widget.js` importa (`import './lib.js'`), el [escritorio](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20escritorio%20de%20un%20sistema%20operativo%20y%20qu%C3%A9%20lo%20forma%2C%20con%20un%20ejemplo%20de%20GNOME.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[desktop|escritorio]]--> lo recuerda hasta que reinicies la sesión: solo `widget.js` se recarga solo.
* ¿Editas la carpeta que está enlazada? `pulsar-widget list` indica `user (link)`; si indica `user` sin `(link)`, estás editando otra copia.

## "El texto sale en inglés (o aparece una clave como `morning`)"

Falta la clave en el fichero `locale/<idioma>.json` de tu idioma, y el [host](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20significa%20%27host%27%20o%20anfitri%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20la%20idea%20de%20un%20programa%20que%20ejecuta%20c%C3%B3digo%20de%20otros%20%28plugins%29.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[host|host]]--> usa **el primer fichero que encuentra, entero**; no mezcla. Repite todas las claves en todos los ficheros (`validate` te avisa de las que faltan) y pon un respaldo en `host.tr(clave, respaldo)`.

## "`validate` dice que la carpeta no se llama como el id"

Renombra la carpeta (o el `id`). `pack` y `install` lo arreglan al empaquetar, pero para desarrollar con `link` conviene que coincidan.

## "Se me ha quedado el escritorio congelado"

Casi seguro: un bucle infinito o una llamada que bloquea (`GLib.spawn_command_line_sync`, un `while` esperando). Mira [Rendimiento](concepts/performance.md) y la última sección ("Qué pasa si te pasas").

## "Mi navegador no abre los enlaces de la IA"

Cada palabra subrayada abre Google AI Mode con una pregunta ya escrita. Puede no estar disponible en tu país o requerir otra cuenta. No pasa nada: la definición corta está en el [glosario](glossary.md).

## Preguntas sueltas

**¿Cada cuánto se llama a `refresh()`?** Como mucho cada `refreshInterval` segundos (30 por defecto; el host mira cada 5 s). `host.requestRefresh()` fuerza una, como mucho una por segundo.

**¿Puedo usar `fetch`, `Soup` o `GLib.spawn` directamente?** Funciona (no hay [sandbox](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20sandbox%20en%20seguridad%20inform%C3%A1tica%20y%20por%20qu%C3%A9%20un%20plugin%20sin%20sandbox%20puede%20acceder%20a%20todo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[sandbox|sandbox]]-->), pero el *[linter](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20linter%20en%20programaci%C3%B3n%20y%20qu%C3%A9%20tipo%20de%20errores%20detecta.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[linter|linter]]-->* avisa, el usuario no verá el permiso en la lista, y se romperá el día que haya un sandbox. Usa `host.http` y `host.exec`.

**¿Puede el usuario cambiar el tamaño a mano?** Elige entre los `sizes` que declares. No hay tamaño libre.

**¿Hay un widget para el Centro de control?** Todavía no: el sitio `cc` es hoy una intención de futuro.

**¿Cómo guardo un token o contraseña?** No lo guardes ni en [ajustes](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20son%20los%20ajustes%20o%20preferencias%20de%20una%20aplicaci%C3%B3n%20y%20c%C3%B3mo%20se%20declaran%20de%20forma%20declarativa.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[settings|ajustes]]--> ni en `storage`: son ficheros normales. Si lo necesitas, léelo del llavero del usuario con un programa declarado en `exec`.

**¿Dónde están los ajustes y los datos?** Ajustes: `~/.config/pulsar-widgets/<id>/settings.json`. [Almacenamiento](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20almacenamiento%20local%20clave-valor%20persistente%20para%20una%20aplicaci%C3%B3n%20y%20en%20qu%C3%A9%20se%20diferencia%20de%20los%20ajustes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[storage|Almacenamiento]]-->: `~/.local/state/pulsar-widgets/<id>/storage.json`. Consentimientos: `~/.config/pulsar-widgets/consent.json`.

**¿Tengo que cerrar sesión tras instalar?** No. Los cambios dentro de la carpeta de un widget se ven en cosa de un segundo.

**Mi widget es de la versión 1. ¿Debo migrar?** No hace falta. Mira [migration.md](../migration.md).

**¿Puedo hacer un widget para otro escritorio?** No: el host corre dentro de [GNOME Shell](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20GNOME%20Shell%20en%20Linux%2C%20qu%C3%A9%20dibuja%20y%20qu%C3%A9%20significa%20que%20un%20widget%20corra%20dentro%20de%20%C3%A9l.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[gnome-shell|GNOME Shell]]--> ([GJS](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20GJS%2C%20el%20JavaScript%20de%20GNOME%2C%20y%20en%20qu%C3%A9%20se%20diferencia%20del%20JavaScript%20de%20una%20p%C3%A1gina%20web.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[gjs|GJS]]-->).

**El [catálogo](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20cat%C3%A1logo%20o%20%C3%ADndice%20de%20paquetes%20%28como%20un%20repositorio%29%20y%20c%C3%B3mo%20un%20programa%20lo%20usa%20para%20instalar%20software.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[catalogue|catálogo]]--> por defecto da error.** Todavía no está publicado. Añade el tuyo: `pulsar-widget catalog add <url>`.

## Dónde pedir ayuda

Esto es honesto y corto: este proyecto **no tiene un foro ni un canal de chat público** que podamos prometerte, y el [repositorio](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20repositorio%20git%20y%20para%20qu%C3%A9%20sirve%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[repository|repositorio]]--> de [WidgetKit](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20kit%20o%20sistema%20para%20crear%20widgets%20%28WidgetKit%20de%20Pulsar%20OS%29%20y%20qu%C3%A9%20problema%20resuelve.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widgetkit|WidgetKit]]--> es, de momento, **privado**. Así que:

1. **Lee esta guía y la [referencia](reference.md)**; casi todo lo común está.
2. **Pregúntale a una IA con los datos de verdad.** Pégale el mensaje de error exacto, la salida de `pulsar-widget validate` y tu `widget.json`. Si te contesta algo que contradice esta guía, fíate de la guía y comprueba.
3. **Si tienes acceso al repositorio** `Inled-Pulsar-OS/pulsar-widgetkit`, abre una incidencia (*issue*) con: qué querías hacer, qué pasó, la salida de `pulsar-widget validate`, las líneas `[WidgetKit]` del registro y tu versión (`pulsar-widget --version`).
4. **Si no tienes acceso**, pregunta a quien te dio el proyecto o te lo enseñó: enviará el problema a quien lo mantiene.

Si algún día hay un foro o un canal público, esta página será la primera en decirlo.
