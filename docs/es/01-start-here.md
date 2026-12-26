# 1. Empieza aquí: qué es un widget de Pulsar

## La idea en una frase

Un [widget](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20widget%20de%20escritorio%20y%20para%20qu%C3%A9%20sirve%2C%20con%20ejemplos%20como%20un%20reloj%20o%20el%20tiempo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widget|widget]]--> es una tarjeta pequeña de tu [escritorio](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20escritorio%20de%20un%20sistema%20operativo%20y%20qu%C3%A9%20lo%20forma%2C%20con%20un%20ejemplo%20de%20GNOME.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[desktop|escritorio]]--> que muestra algo vivo: la hora, el tiempo, la batería, los días que faltan para tus vacaciones. Como un post-it que se actualiza solo.

Un widget de Pulsar se escribe con **[WidgetKit](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20kit%20o%20sistema%20para%20crear%20widgets%20%28WidgetKit%20de%20Pulsar%20OS%29%20y%20qu%C3%A9%20problema%20resuelve.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widgetkit|WidgetKit]]-->**: el sistema de [Pulsar OS](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20sistema%20operativo%20basado%20en%20Linux%20con%20escritorio%20GNOME%2C%20explicado%20sin%20tecnicismos.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[pulsar-os|Pulsar OS]]--> para crear widgets sin tocar el interior del escritorio.

## De qué está hecho

Un widget es una **carpeta**. Dentro, dos ficheros importantes:

```
org.example.clock/
├── widget.json     la ficha: cómo se llama, de qué tamaño es, qué permisos pide
└── widget.js       el cerebro: el código que dibuja y actualiza la tarjeta
```

Piensa en una pequeña tienda. `widget.json` es el cartel de la puerta: nombre, horario, qué vende. `widget.js` es la persona que atiende dentro. El cartel no hace nada, pero sin él nadie sabe qué hay en la tienda.

Además puede llevar un icono (`icon.svg`), una [licencia](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20licencia%20de%20software%20y%20qu%C3%A9%20diferencias%20hay%20entre%20MIT%2C%20GPL%20y%20CC0%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[licence|licencia]]--> (`LICENSE`) y [traducciones](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20c%C3%B3mo%20se%20traducen%20los%20textos%20de%20un%20programa%20con%20ficheros%20de%20idioma%20y%20claves%2C%20con%20un%20ejemplo%20en%20JSON.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[translation|traducciones]]--> (`locale/es.json`, `locale/en.json`).

* `widget.json` es un [manifiesto](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20manifiesto%20JSON%20y%20para%20qu%C3%A9%20sirve%20en%20una%20aplicaci%C3%B3n%20o%20plugin.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[manifest|manifiesto]]--> escrito en [JSON](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20formato%20JSON%20y%20c%C3%B3mo%20se%20escribe%2C%20para%20alguien%20que%20nunca%20ha%20programado.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[json|JSON]]-->: una lista ordenada de datos.
* `widget.js` es un [módulo](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20m%C3%B3dulo%20en%20JavaScript%20%28import%20y%20export%29%2C%20con%20una%20analog%C3%ADa%20sencilla.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[module|módulo]]--> de [JavaScript](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20JavaScript%20y%20para%20qu%C3%A9%20sirve%2C%20explicado%20para%20alguien%20que%20nunca%20ha%20programado.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[javascript|JavaScript]]-->: el lenguaje con el que se programa casi todo en la web y también el escritorio de GNOME.

## Quién hace qué

Esto es lo más importante de entender, así que va con una analogía. Un widget es un cuadro y el escritorio es la pared.

| Lo pone el widget (tú) | Lo pone el escritorio (el [host](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20significa%20%27host%27%20o%20anfitri%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20la%20idea%20de%20un%20programa%20que%20ejecuta%20c%C3%B3digo%20de%20otros%20%28plugins%29.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[host|host]]-->) |
|---|---|
| Qué dibuja dentro: textos, barras, números | El marco de la tarjeta y el efecto de cristal |
| Cuándo actualiza sus datos | Dónde se coloca, arrastrarlo, su tamaño |
| Qué [ajustes](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20son%20los%20ajustes%20o%20preferencias%20de%20una%20aplicaci%C3%B3n%20y%20c%C3%B3mo%20se%20declaran%20de%20forma%20declarativa.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[settings|ajustes]]--> ofrece | La ventana de ajustes ("Editar widget…") |
| Qué [permisos](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20permiso%20en%20una%20aplicaci%C3%B3n%20o%20plugin%20y%20qu%C3%A9%20significa%20declarar%20permisos%20y%20pedir%20consentimiento.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[permission|permisos]]--> necesita | Preguntar al usuario si los permite |

Tú no pintas el fondo ni el borde. Solo el contenido. Eso hace que todos los widgets se vean bien juntos.

## Dónde vive

Tu código corre **dentro de [GNOME Shell](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20GNOME%20Shell%20en%20Linux%2C%20qu%C3%A9%20dibuja%20y%20qu%C3%A9%20significa%20que%20un%20widget%20corra%20dentro%20de%20%C3%A9l.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[gnome-shell|GNOME Shell]]-->**: el programa que dibuja todo tu escritorio (barra superior, ventanas, notificaciones). Por eso se dice que un widget es una especie de pequeña [extensión](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20extensi%C3%B3n%20de%20GNOME%20Shell%20y%20en%20qu%C3%A9%20se%20parece%20a%20un%20widget.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[extension|extensión]]--> del escritorio.

Esto tiene una consecuencia práctica: si tu código se queda "colgado" en un bucle, **se cuelga el escritorio entero**. Por eso este curso insiste tanto en escribir código ligero (mira [Rendimiento](concepts/performance.md)).

Un widget puede aparecer en dos sitios, y cada uno se llama un *host*:

* `desktop`: sobre el escritorio.
* `nc`: en el Centro de notificaciones (el panel que se abre desde la barra superior).

El widget declara en qué hosts quiere estar y de qué tamaño. (Existe un tercer sitio, `cc`, el Centro de control, pero todavía no está implementado.)

## Qué vas a ver

Tendrás que comprobarlo tú en tu escritorio: aquí no inventamos capturas. Esto es un **boceto en texto**, no una captura, de cómo debe verse el primer ejemplo:

```
┌──────────────────┐
│                  │
│      09:05       │   (la hora actual, en letras grandes)
│                  │
└──────────────────┘
```

Los ocho ejemplos de la guía:

| # | Widget | Qué enseña | Se ve |
|---|---|---|---|
| 1 | [Reloj](projects/01-clock.md) | lo mínimo: un texto que se actualiza | la hora |
| 2 | [Saludo](projects/02-greeting.md) | decidir con `if` y textos traducibles | "Buenos días" / "Buenas tardes" |
| 3 | [Días juntos](projects/03-counter.md) | guardar datos que sobreviven a un reinicio | un número que crece |
| 4 | [Cuenta atrás](projects/04-countdown.md) | ajustes configurables | días hasta una fecha |
| 5 | [Temperatura](projects/05-temperature.md) | hablar con un servicio web (permiso de red) | grados de tu ciudad |
| 6 | [Batería](projects/06-battery.md) | ejecutar un programa (permiso exec) | porcentaje y barra |
| 7 | [Tarjeta adaptable](projects/07-sizes.md) | varios tamaños | más o menos información |
| 8 | [Hoy](projects/08-locale.md) | varios idiomas | fecha en tu idioma |

## Qué significa "declarar un permiso"

Si tu widget necesita salir al exterior ([internet](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20la%20red%20o%20internet%20en%20t%C3%A9rminos%20sencillos%20y%20c%C3%B3mo%20un%20programa%20pide%20datos%20a%20un%20servidor.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[network|internet]]-->, ejecutar un programa, leer un fichero), lo **declara** en su ficha y el usuario lo **acepta**. Es como un formulario de entrada: tú dices lo que vas a hacer y el usuario firma. Pero ojo: es un **aviso honesto, no una cerradura**. Un widget malicioso podría saltarse el formulario. Lo explicamos bien en [Permisos y seguridad](concepts/permissions.md); léelo antes de instalar widgets de desconocidos.

## Cómo se ve el viaje completo

```
carpeta del widget  --pulsar-widget pack-->  fichero .pulsarwidget  --pulsar-widget install-->  tu escritorio
       |                                                                       ^
       +-------------- pulsar-widget link (mientras desarrollas) --------------+
```

* Mientras desarrollas, `link` hace que tu carpeta **parezca instalada**, sin copiarla. Editas, guardas y el widget se recarga solo.
* Cuando acabas, `pack` mete todo en un único fichero `.pulsarwidget` (un [archivo comprimido](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20archivo%20comprimido%20%28zip%29%20y%20para%20qu%C3%A9%20sirve%20empaquetar%20varios%20ficheros%20en%20uno.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[archive|archivo comprimido]]-->) que puedes compartir.
* `install` lo instala en otro ordenador, comprobando que es seguro.

## Siguiente paso

Vamos a crear uno de verdad: [2. Tu primer widget](02-first-widget.md).
