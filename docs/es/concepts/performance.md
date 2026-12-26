# Rendimiento: por qué un widget debe ser ligero

## El problema: vives dentro del escritorio

Tu código no corre en su propio programa: corre **dentro de [GNOME Shell](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20GNOME%20Shell%20en%20Linux%2C%20qu%C3%A9%20dibuja%20y%20qu%C3%A9%20significa%20que%20un%20widget%20corra%20dentro%20de%20%C3%A9l.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[gnome-shell|GNOME Shell]]-->**, que a la vez dibuja todas las ventanas, anima el ratón y atiende el teclado. Y lo hace en **un solo hilo** de ejecución: una sola cola de tareas, donde todo el mundo espera su turno. Es el [bucle principal](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20bucle%20principal%20%28main%20loop%20o%20event%20loop%29%20en%20una%20aplicaci%C3%B3n%20gr%C3%A1fica%20y%20por%20qu%C3%A9%20no%20se%20debe%20bloquear.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[main-loop|bucle principal]]-->.

Analogía: el [escritorio](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20escritorio%20de%20un%20sistema%20operativo%20y%20qu%C3%A9%20lo%20forma%2C%20con%20un%20ejemplo%20de%20GNOME.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[desktop|escritorio]]--> es **una cocina con un solo cocinero**. Cada tarea que tu [widget](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20widget%20de%20escritorio%20y%20para%20qu%C3%A9%20sirve%2C%20con%20ejemplos%20como%20un%20reloj%20o%20el%20tiempo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widget|widget]]--> le pide es un plato más. Un plato rápido ni se nota. Pero si le pides algo que tarda (esperar a que llegue un paquete por correo, quedarse mirando el horno) **todos los demás platos esperan**: las ventanas dejan de moverse, el ratón va a saltos.

Por eso hay una regla: **tu código nunca debe hacer esperar al cocinero.**

## Presupuesto de tiempo

A 60 imágenes por segundo, el escritorio tiene unos **16 milisegundos** para cada imagen. El [host](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20significa%20%27host%27%20o%20anfitri%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20la%20idea%20de%20un%20programa%20que%20ejecuta%20c%C3%B3digo%20de%20otros%20%28plugins%29.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[host|host]]--> te avisa en el [registro](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20registro%20o%20log%20en%20programaci%C3%B3n%20y%20c%C3%B3mo%20se%20usa%20para%20encontrar%20errores.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[log|registro]]--> si te pasas:

* `create()` por encima de **250 ms**.
* Cualquier [callback](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20callback%20en%20JavaScript%2C%20con%20una%20analog%C3%ADa%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[callback|callback]]--> ([refresh](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20refrescar%20o%20actualizar%20peri%C3%B3dicamente%20los%20datos%20de%20un%20widget%20y%20cada%20cu%C3%A1nto%20conviene%20hacerlo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[refresh|refresh]]-->, [temporizador](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20temporizador%20en%20programaci%C3%B3n%20y%20qu%C3%A9%20diferencia%20hay%20entre%20uno%20que%20se%20repite%20y%20uno%20que%20se%20ejecuta%20una%20vez.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[timer|temporizador]]-->, aviso) por encima de **50 ms**.

Y recuerda que el ordenador de referencia de Pulsar es un MacBook Air de 2014: dos núcleos, memoria compartida, sin nada de sobra. Si tu widget va bien ahí, va bien en todas partes.

## Las cinco reglas

### 1. Nada de temporizadores que laten sin parar

Cada pocos segundos despertar al procesador cuesta energía y tiempo. Tres opciones, de mejor a peor:

1. **[Eventos](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20evento%20en%20programaci%C3%B3n%20y%20c%C3%B3mo%20se%20reacciona%20a%20un%20evento%2C%20con%20un%20ejemplo%20cotidiano.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[event|Eventos]]-->**: `host.onTheme`, `host.onResize`, `host.settings.onChange`. El host te avisa cuando pasa algo: no gastas nada esperando.
2. **`refreshInterval` grande**: 15 segundos o más, salvo que el dato sea realmente en directo. Un reloj de minutos: 15 o 30. Una temperatura: 600 o 900. Un contador de días: 600.
3. **`host.timer(segundos, fn)`**: un temporizador propio, de 1 segundo como mínimo y 8 como máximo por widget. Úsalo solo si de verdad lo necesitas.

**Evita** las animaciones continuas (`Clutter.Timeline`, `add_tick_callback`, `ease()` en bucle): `pulsar-widget validate` te avisa si las usas.

Pregunta clave antes de bajar `refreshInterval`: *¿cuánto se nota una hora vieja?* Un reloj de minutos mostrando las 09:05 durante 15 segundos de más lo nota casi nadie. Un reloj con segundos pide un temporizador por segundo; la tarjeta es una ventana de información, no un cronómetro: piensa si de verdad lo necesitas.

*(Si quieres precisión de minuto sin gastar, una técnica: calcular cuántos segundos faltan para el siguiente minuto y pedir un único `host.after(esos_segundos, …)`, que vuelve a programarse a sí mismo. Es una idea para ampliar; los ejemplos usan `refreshInterval`, que es más simple.)*

### 2. En `create`, solo construir

`create` debe tardar milisegundos. Construye los [actores](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20actor%20en%20Clutter%20y%20GNOME%20Shell%2C%20con%20una%20analog%C3%ADa%20de%20piezas%20de%20Lego.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[actor|actores]]--> y vuelve. Nada de leer ficheros grandes ni pedir cosas a [internet](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20la%20red%20o%20internet%20en%20t%C3%A9rminos%20sencillos%20y%20c%C3%B3mo%20un%20programa%20pide%20datos%20a%20un%20servidor.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[network|internet]]--> ahí: eso va en `refresh`.

### 3. Nada de esperar a lo lento: usa lo asíncrono

Lo lento (red, programas, ficheros) se pide con **`await`** o con [funciones](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20funci%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20una%20analog%C3%ADa%20de%20receta%20de%20cocina%20y%20un%20ejemplo%20en%20JavaScript.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[function|funciones]]--> `_async`: así el cocinero sigue atendiendo mientras llega. `host.http` y `host.exec` ya lo son. Lo que **no debes** usar jamás:

* `GLib.spawn_command_line_sync`, `communicate_utf8()` (síncrono), `wait(null)`: esperan *bloqueando*. `validate` los marca.
* Un `while` que espera a que algo cambie.

Y recuerda: en `refresh`, **no hagas `await` de lo largo**; lanza la tarea y vuelve (como en los ejemplos 5 y 6).

### 4. Pocos actores, y reutilizados

Un árbol de decenas de actores va bien; de cientos, no. Cuando algo cambia, **cambia la propiedad** (`label.text = …`), no destruyas y vuelvas a crear (ejemplo 7).

### 5. Poco en disco

`host.storage` y los [ajustes](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20son%20los%20ajustes%20o%20preferencias%20de%20una%20aplicaci%C3%B3n%20y%20c%C3%B3mo%20se%20declaran%20de%20forma%20declarativa.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[settings|ajustes]]--> se escriben en disco: que sean pequeños y no cambien cada segundo.

## Trucos para no pasarte

* **Evita repetir [peticiones](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20petici%C3%B3n%20HTTP%20GET%20y%20qu%C3%A9%20contiene%20la%20respuesta%20%28c%C3%B3digo%20de%20estado%2C%20cuerpo%29%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[http-request|peticiones]]-->**: si una petición sigue en camino (`busy`), no lances otra.
* **Cachea**: si tu dato no cambia más a menudo que cada 15 minutos, pídelo cada 15 minutos.
* **Para de trabajar si no hay nadie mirando**: `refreshInterval: 0` + `host.requestRefresh()` solo cuando haya algo nuevo.
* **Mide**: abre el registro y busca avisos de "took … ms".

## Qué pasa si te pasas

* Pasarte de 50 ms ocasionalmente: un aviso en el registro.
* Fallar tres veces seguidas: el widget se desactiva.
* Un bucle infinito o una llamada bloqueante: **se congela el escritorio** hasta que acaba; es lo único que el host no puede arreglar. Si te pasa en pruebas, cambia a una consola de texto (en la mayoría de sistemas [Linux](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20Linux%20y%20qu%C3%A9%20es%20una%20distribuci%C3%B3n%20de%20Linux%2C%20para%20alguien%20que%20solo%20ha%20usado%20Windows%20o%20macOS.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[linux|Linux]]-->, `Ctrl+Alt+F3`), inicia sesión, quita el widget con `pulsar-widget unlink <id>` (o `remove`) y reinicia tu sesión gráfica.

## Resumen en una frase

> Construye rápido, actualiza poco, no esperes bloqueando y deja que el sistema te avise.

Referencia: [host-api.md, Performance](../../host-api.md#performance). Siguiente: [Accesibilidad](accessibility.md).
