# Ajustes: que el usuario configure tu widget sin que escribas una ventana

Un **ajuste** es un dato que el usuario puede cambiar. Tú lo describes en `widget.json` y el [host](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20significa%20%27host%27%20o%20anfitri%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20la%20idea%20de%20un%20programa%20que%20ejecuta%20c%C3%B3digo%20de%20otros%20%28plugins%29.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[host|host]]--> dibuja los controles en **Editar [widget](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20widget%20de%20escritorio%20y%20para%20qu%C3%A9%20sirve%2C%20con%20ejemplos%20como%20un%20reloj%20o%20el%20tiempo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widget|widget]]-->…**, guarda los valores y te avisa cuando cambian. El ejemplo práctico es la [cuenta atrás](../projects/04-countdown.md).

## Los seis tipos

| Tipo | El usuario ve | Tu código recibe | Propiedades extra |
|---|---|---|---|
| `bool` | un interruptor | `true` / `false` | — |
| `int` | un campo numérico entero | un número entero | `min`, `max`, `step` |
| `number` | un campo numérico decimal | un número | `min`, `max`, `step` |
| `choice` | un desplegable | el `value` elegido (un texto) | `options` (hasta 32) |
| `text` | una caja de texto | un texto (hasta `maxLength`) | `maxLength`, `placeholder` |
| `color` | un selector de color | `#rrggbb` o `#rrggbbaa` | — |

Comunes: `key` (nombre interno: minúscula inicial, solo letras, cifras y `_`, hasta 40), `type`, `label`, `description`, `default` (**obligatorio y válido**).

## Cómo se declara

```json
"settings": [
  { "key": "city", "type": "text", "default": "Madrid", "maxLength": 40,
    "label": { "en": "City", "es": "Ciudad" }, "placeholder": { "en": "City name" } },
  { "key": "units", "type": "choice", "default": "c",
    "label": { "en": "Units", "es": "Unidades" },
    "options": [ { "value": "c", "label": { "en": "Celsius" } }, { "value": "f", "label": { "en": "Fahrenheit" } } ] }
]
```

## Cómo se usa en el código

```js
const city = host.settings.get('city');                 // siempre válido
const off = host.settings.onChange((key, value) => {   // cuando el usuario edita algo
    if (key === 'city') reload(value);
});
// en destroy(): off();
```

* `get(clave)` **siempre devuelve un valor válido**: el del usuario o, si no hay o ya no vale, el `default`. No tienes que defenderte de valores raros... **salvo en los `text`**, porque cualquier texto es "válido" (por eso la cuenta atrás comprueba si es una fecha).
* `onChange(cb)` devuelve una [función](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20funci%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20una%20analog%C3%ADa%20de%20receta%20de%20cocina%20y%20un%20ejemplo%20en%20JavaScript.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[function|función]]-->; llamarla deja de escuchar.
* `set(clave, valor)` existe pero un widget casi nunca lo necesita: los [ajustes](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20son%20los%20ajustes%20o%20preferencias%20de%20una%20aplicaci%C3%B3n%20y%20c%C3%B3mo%20se%20declaran%20de%20forma%20declarativa.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[settings|ajustes]]--> los cambia el usuario.

## Dónde se guardan

En `~/.config/pulsar-widgets/<id>/settings.json`, y **solo los ajustes que el usuario ha tocado** (y no ha restablecido con `reset`). Ventaja: si en una versión nueva cambias el `default`, los usuarios que nunca tocaron ese ajuste reciben el nuevo; quien fijó un valor, aunque fuera igual al defecto, se queda con el suyo. Es un fichero [JSON](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20formato%20JSON%20y%20c%C3%B3mo%20se%20escribe%2C%20para%20alguien%20que%20nunca%20ha%20programado.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[json|JSON]]--> normal: puedes editarlo a mano y el widget lo notará en un segundo.

Desde la [terminal](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20la%20terminal%20o%20l%C3%ADnea%20de%20comandos%20en%20Linux%20y%20c%C3%B3mo%20empezar%20a%20usarla%20sin%20miedo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[terminal|terminal]]-->:

```sh
pulsar-widget settings org.example.countdown list
pulsar-widget settings org.example.countdown get date
pulsar-widget settings org.example.countdown set date 2027-06-30
pulsar-widget settings org.example.countdown reset date
```

Al desinstalar con `pulsar-widget remove`, los ajustes se **conservan**; con `--purge` se borran.

## Buenas prácticas

* Pocos ajustes. Cada uno es una decisión que le pides al usuario.
* Nómbralos como los diría una persona: "Mostrar la fecha", no `showDt`.
* Que el widget funcione **sin abrir nunca** el editor: buenos [valores por defecto](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20valor%20por%20defecto%20en%20la%20configuraci%C3%B3n%20de%20un%20programa%20y%20por%20qu%C3%A9%20es%20importante%20elegir%20uno%20bueno.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[default-value|valores por defecto]]-->.
* **Nunca pongas secretos** (contraseñas, claves de acceso): son texto plano en disco.
* Escribe `label` y `description` como frases completas, porque el editor se lee con [lector de pantalla](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20lector%20de%20pantalla%20%28como%20Orca%20en%20Linux%29%20y%20c%C3%B3mo%20lo%20usan%20las%20personas%20ciegas.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[screen-reader|lector de pantalla]]-->.

Y recuerda la diferencia: **ajustes** = lo que decide el usuario; **[almacenamiento](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20almacenamiento%20local%20clave-valor%20persistente%20para%20una%20aplicaci%C3%B3n%20y%20en%20qu%C3%A9%20se%20diferencia%20de%20los%20ajustes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[storage|almacenamiento]]-->** (`host.storage`) = lo que recuerda tu código.

Referencia: [settings.md](../../settings.md). Siguiente: [Permisos y seguridad](permissions.md).
