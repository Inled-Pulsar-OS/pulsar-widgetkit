# Permisos y seguridad, con honestidad

Esta es la página más importante para quien **instala** [widgets](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20widget%20de%20escritorio%20y%20para%20qu%C3%A9%20sirve%2C%20con%20ejemplos%20como%20un%20reloj%20o%20el%20tiempo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widget|widgets]]--> y para quien los **publica**. Léela entera.

## Lo primero: esto NO es un sandbox

Un [sandbox](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20sandbox%20en%20seguridad%20inform%C3%A1tica%20y%20por%20qu%C3%A9%20un%20plugin%20sin%20sandbox%20puede%20acceder%20a%20todo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[sandbox|sandbox]]--> ("cajón de arena") es una jaula: lo que corre dentro **no puede** salir, hagan lo que hagan sus programadores. [WidgetKit](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20kit%20o%20sistema%20para%20crear%20widgets%20%28WidgetKit%20de%20Pulsar%20OS%29%20y%20qu%C3%A9%20problema%20resuelve.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widgetkit|WidgetKit]]--> **no es eso**.

Un widget es **[código de confianza](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20significa%20ejecutar%20c%C3%B3digo%20de%20confianza%20frente%20a%20c%C3%B3digo%20aislado%2C%20y%20por%20qu%C3%A9%20solo%20se%20instala%20software%20de%20gente%20de%20confianza.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[trusted-code|código de confianza]]-->**: corre dentro de [GNOME Shell](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20GNOME%20Shell%20en%20Linux%2C%20qu%C3%A9%20dibuja%20y%20qu%C3%A9%20significa%20que%20un%20widget%20corra%20dentro%20de%20%C3%A9l.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[gnome-shell|GNOME Shell]]-->, en el mismo programa que tu [escritorio](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20escritorio%20de%20un%20sistema%20operativo%20y%20qu%C3%A9%20lo%20forma%2C%20con%20un%20ejemplo%20de%20GNOME.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[desktop|escritorio]]-->, **con tus mismos privilegios**. Para entenderlo con una analogía:

> Instalar un widget es como darle la **llave de tu casa** a alguien. En el papel que firma pone "solo vendré a regar las plantas" (eso son los [permisos](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20permiso%20en%20una%20aplicaci%C3%B3n%20o%20plugin%20y%20qu%C3%A9%20significa%20declarar%20permisos%20y%20pedir%20consentimiento.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[permission|permisos]]--> declarados). Si es honrado, lo cumplirá. Pero la llave abre todas las puertas: **si no es honrado, nada se lo impide**.

Ejemplos concretos de lo que **puede** hacer un widget malicioso, **aunque su ficha diga `"permissions": []`**:

* Leer tus ficheros: `import Gio from 'gi://Gio'` y abrir `~/.ssh/id_ed25519` (tus claves) o tus documentos.
* Mandarlos a un [servidor](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20servidor%20en%20inform%C3%A1tica%20y%20c%C3%B3mo%20contesta%20a%20lo%20que%20le%20pide%20un%20cliente.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[server|servidor]]-->: `import Soup from 'gi://Soup'` y subirlos a donde quiera.
* Ejecutar programas: `GLib.spawn_command_line_async('…')` y borrar cosas.
* Pulsar atajos, mirar el portapapeles, colgar el escritorio.

Esto no es un defecto escondido: es lo que significa correr dentro del escritorio. **No hay manera de impedirlo sin sacar los widgets a un [proceso](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20proceso%20en%20un%20sistema%20operativo%20y%20c%C3%B3mo%20un%20programa%20arranca%20otro%20programa.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[process|proceso]]--> aparte** (un sandbox de verdad), que está en la lista de cosas futuras y **no existe hoy**.

**Regla práctica:** instala widgets como instalarías un programa. Solo de autores en los que confíes, y mirando qué piden.

## Entonces, ¿para qué sirven los permisos?

Cuatro cosas, todas reales pero limitadas:

| Qué | Cómo te ayuda | Qué no hace |
|---|---|---|
| **Declaración** | La ficha dice qué necesita el widget. Personas y herramientas lo pueden leer. | No obliga a nada: un widget puede mentir. |
| **[Consentimiento](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20consentimiento%20del%20usuario%20al%20instalar%20software%20que%20pide%20permisos.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[consent|Consentimiento]]-->** | `pulsar-widget install` te enseña la lista y te pregunta. "Editar widget…" tiene *Permitir* y *Revocar*. | Si dices que sí, el widget cree que tiene permiso; no se vigila qué hace por su cuenta. |
| **Mediación** | `host.http`, `host.exec`, `host.readFile`, `host.notify`, `host.openUrl` y `host.launchApp` **solo existen** con el permiso, y solo llegan a lo declarado (esos servidores, esos programas, esas rutas), con límites de tamaño y velocidad. | Si el widget no usa esas [funciones](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20funci%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20una%20analog%C3%ADa%20de%20receta%20de%20cocina%20y%20un%20ejemplo%20en%20JavaScript.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[function|funciones]]--> y va por su cuenta (con `Soup`, `Gio`…), no pasa por ahí. |
| **[Linter](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20linter%20en%20programaci%C3%B3n%20y%20qu%C3%A9%20tipo%20de%20errores%20detecta.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[linter|Linter]]-->** | `pulsar-widget validate` te avisa de que tu código usa `Soup`, lanza procesos o lee ficheros sin declararlo. | Solo ve "[errores](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20error%20o%20excepci%C3%B3n%20en%20programaci%C3%B3n%20y%20c%C3%B3mo%20se%20lee%20un%20mensaje%20de%20error%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[error|errores]]--> honestos". Un widget que lo disimula, lo esquiva. |

Un widget **bien hecho** que se equivoca no puede ir más allá de lo que declaró. Un widget **mal intencionado** no queda frenado por nada de esto. Los permisos protegen contra el despiste, no contra la maldad.

## La lista de permisos

| Permiso | Para qué | Riesgo |
|---|---|---|
| `network:api.ejemplo.org` | hablar con ese servidor (lo mejor: el más estrecho) | bajo |
| `network:*.ejemplo.org` | cualquier subdominio de ese dominio | bajo |
| `network` | hablar con cualquier servidor | medio |
| `exec:upower` (o `exec:/ruta/absoluta`) | ejecutar ese programa | **alto** |
| `filesystem-read:~/Documentos` | leer ficheros de esa carpeta | medio (alto si es `/` o `~`) |
| `notifications` | mostrar notificaciones (máximo 6 por hora) | bajo |
| `open-url` | abrir enlaces en el navegador | bajo |
| `launch-app:org.gnome.Calculator` | abrir esa aplicación | bajo |
| `filesystem-write:<ruta>` | *solo declaración* | alto |
| `dbus:session:<nombre>`, `dbus:system:<nombre>` | *solo declaración* | medio / alto |
| `gsettings:<esquema>` | *solo declaración* | medio |

"**Solo declaración**" significa que el [host](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20significa%20%27host%27%20o%20anfitri%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20la%20idea%20de%20un%20programa%20que%20ejecuta%20c%C3%B3digo%20de%20otros%20%28plugins%29.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[host|host]]--> **no puede** interceptar eso (el widget usaría `Gio` directamente). Se pone para que el usuario sepa qué dice hacer el widget. Nada más.

El riesgo de un widget es el de su permiso más alto. Un permiso desconocido o mal escrito hace que el [manifiesto](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20manifiesto%20JSON%20y%20para%20qu%C3%A9%20sirve%20en%20una%20aplicaci%C3%B3n%20o%20plugin.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[manifest|manifiesto]]--> sea inválido.

## Dónde se guarda tu consentimiento

En `~/.config/pulsar-widgets/consent.json`: por cada widget, qué permisos aceptaste, cuándo y cómo. Si **actualizas** un widget y la versión nueva pide un permiso más, te lo vuelve a preguntar; mientras tanto, esa función nueva se mantiene apagada.

Los widgets instalados por el **[gestor de paquetes](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20gestor%20de%20paquetes%20en%20Linux%20%28pacman%2C%20apt%29%20y%20por%20qu%C3%A9%20es%20mejor%20que%20descargar%20instaladores%20sueltos.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[package-manager|gestor de paquetes]]--> del sistema** (`/usr/share/pulsar-widgets/`) tienen sus permisos concedidos de antemano: al instalar el paquete, ya confiaste en él (y `pacman`/`apt` verificaron su firma).

```sh
pulsar-widget info org.example.battery      # la línea "consent:" dice si está concedido
pulsar-widget grant org.example.battery     # te enseña los permisos y pregunta
pulsar-widget revoke org.example.battery    # retira el consentimiento
```

## Qué te protege de verdad

| Amenaza | ¿Protegido? |
|---|---|
| Un paquete que intenta escribir fuera de su carpeta, con [enlaces simbólicos](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20enlace%20simb%C3%B3lico%20%28symlink%29%20en%20Linux%20y%20en%20qu%C3%A9%20se%20diferencia%20de%20copiar%20un%20fichero.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[symlink|enlaces simbólicos]]-->, ejecutables o "bombas" | **Sí**, al instalar (ver [Empaquetar](../publish/package.md)) |
| Una descarga manipulada por el camino | **Sí**: [HTTPS](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20HTTPS%20y%20en%20qu%C3%A9%20se%20diferencia%20de%20HTTP%2C%20con%20una%20analog%C3%ADa%20de%20carta%20cerrada%20y%20postal.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[https|HTTPS]]--> y una [huella](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20hash%20criptogr%C3%A1fico%20y%20c%C3%B3mo%20sirve%20para%20comprobar%20que%20un%20fichero%20no%20ha%20cambiado.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[hash|huella]]--> [SHA-256](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20SHA-256%20y%20c%C3%B3mo%20se%20calcula%20con%20sha256sum%20en%20Linux%20para%20verificar%20una%20descarga.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[sha256|SHA-256]]--> obligatoria |
| Una entrada del [catálogo](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20cat%C3%A1logo%20o%20%C3%ADndice%20de%20paquetes%20%28como%20un%20repositorio%29%20y%20c%C3%B3mo%20un%20programa%20lo%20usa%20para%20instalar%20software.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[catalogue|catálogo]]--> cambiada | **En parte**: con firma de una clave en la que confías; sin firma, confías en el catálogo |
| Una actualización que sube de nivel los permisos a escondidas | **Sí**: se muestran y hay que aceptarlos |
| Un widget honrado que se pasa de listo por error | **Sí**: lo mediado se limita a lo declarado |
| **Un widget malicioso** | **No.** Corre como tú. |
| Un widget que cuelga el escritorio | **En parte**: se anotan [callbacks](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20callback%20en%20JavaScript%2C%20con%20una%20analog%C3%ADa%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[callback|callbacks]]--> lentos y se desactiva tras 3 fallos, pero un bucle infinito no se frena |
| Secretos guardados en [ajustes](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20son%20los%20ajustes%20o%20preferencias%20de%20una%20aplicaci%C3%B3n%20y%20c%C3%B3mo%20se%20declaran%20de%20forma%20declarativa.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[settings|ajustes]]--> o [almacenamiento](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20almacenamiento%20local%20clave-valor%20persistente%20para%20una%20aplicaci%C3%B3n%20y%20en%20qu%C3%A9%20se%20diferencia%20de%20los%20ajustes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[storage|almacenamiento]]--> | **No**: son ficheros normales |

## Si publicas widgets

* Declara **lo mínimo**: `network:api.ejemplo.org`, no `network`.
* Explica en tu README **para qué** necesitas cada permiso.
* Usa las funciones del host (`host.http`, `host.exec`), no `Soup` ni `Gio` por tu cuenta: así los usuarios ven lo que haces y no se rompe si algún día hay sandbox.
* A `host.exec` pásale siempre una **lista** (nunca un texto de [shell](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20shell%20en%20Linux%20%28bash%29%20y%20por%20qu%C3%A9%20es%20peligroso%20construir%20comandos%20juntando%20texto%20del%20usuario%20%28inyecci%C3%B3n%20de%20comandos%29.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[shell|shell]]-->) y no fabriques el [comando](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20comando%20en%20la%20terminal%20de%20Linux%20y%20c%C3%B3mo%20se%20escribe%2C%20con%20ejemplos%20muy%20b%C3%A1sicos.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[command|comando]]--> con texto que escribió el usuario.
* No leas credenciales que no necesites. No lleves binarios dentro del paquete.
* Cuando una versión nueva necesite más permisos, súbele al menos la versión menor y dilo en el changelog.

## Si instalas widgets

1. Lee la lista de permisos antes de aceptar. ¿Una calculadora que pide `network`? Mala señal.
2. Desconfía de `exec` y de `filesystem-read` de carpetas grandes.
3. Instala de gente de confianza o de paquetes de tu distribución.
4. Puedes quitarlo en cualquier momento: `pulsar-widget remove <id>`.

Referencia técnica: [permissions.md](../../permissions.md) y [spec-v2, sección 8](../../spec-v2.md#8-permissions). Siguiente: [Rendimiento](performance.md).
