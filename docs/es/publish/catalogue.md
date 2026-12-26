# 5.2 El catálogo: que otros encuentren e instalen tus widgets

No hay una tienda central. Un [catálogo](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20cat%C3%A1logo%20o%20%C3%ADndice%20de%20paquetes%20%28como%20un%20repositorio%29%20y%20c%C3%B3mo%20un%20programa%20lo%20usa%20para%20instalar%20software.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[catalogue|catálogo]]--> es **un fichero de texto** (`index.json`) que cualquiera puede alojar en una web cualquiera (tu [servidor](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20servidor%20en%20inform%C3%A1tica%20y%20c%C3%B3mo%20contesta%20a%20lo%20que%20le%20pide%20un%20cliente.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[server|servidor]]-->, GitHub Pages…). Dice: "estos [widgets](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20widget%20de%20escritorio%20y%20para%20qu%C3%A9%20sirve%2C%20con%20ejemplos%20como%20un%20reloj%20o%20el%20tiempo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widget|widgets]]--> existen, aquí se descargan y esta es su [huella](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20hash%20criptogr%C3%A1fico%20y%20c%C3%B3mo%20sirve%20para%20comprobar%20que%20un%20fichero%20no%20ha%20cambiado.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[hash|huella]]-->". Quien quiera usar tu catálogo se lo dice a `pulsar-widget`.

> Estado honesto: el catálogo [por defecto](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20valor%20por%20defecto%20en%20la%20configuraci%C3%B3n%20de%20un%20programa%20y%20por%20qu%C3%A9%20es%20importante%20elegir%20uno%20bueno.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[default-value|por defecto]]--> que el programa trae preconfigurado (`https://hosted.inled.es/pulsar-widgets/index.json`) **todavía no está publicado**. Hasta que lo esté, cada persona añade el suyo con `pulsar-widget catalog add`.

## Paso 1. Una carpeta con tus versiones

```
releases/
├── org.example.clock-1.0.0.pulsarwidget
├── org.example.clock-1.0.0.pulsarwidget.asc     (si la firmaste)
└── org.example.greeting-1.0.0.pulsarwidget
```

## Paso 2. Generar el índice

```sh
pulsar-widget index releases -o releases/index.json --name "My widgets"
```

```
wrote releases/index.json: 2 widget(s). Nothing was uploaded; publish the folder yourself.
```

Lee cada `.pulsarwidget`, saca su [manifiesto](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20manifiesto%20JSON%20y%20para%20qu%C3%A9%20sirve%20en%20una%20aplicaci%C3%B3n%20o%20plugin.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[manifest|manifiesto]]-->, calcula su huella y su tamaño, y escribe esto (recortado):

```json
{
  "indexVersion": 1,
  "name": "My widgets",
  "widgets": [
    {
      "id": "org.example.clock",
      "name": { "en": "Simple clock", "es": "Reloj sencillo" },
      "versions": [
        {
          "version": "1.0.0",
          "apiVersion": 2,
          "url": "org.example.clock-1.0.0.pulsarwidget",
          "sha256": "544d90d00c792035c2ef910c0c52735d610e080359c9436fa14243b17fac7e7a",
          "size": 3381,
          "hosts": ["desktop", "nc"],
          "permissions": [],
          "signature": "org.example.clock-1.0.0.pulsarwidget.asc"
        }
      ]
    }
  ]
}
```

Lo importante:

* `url` y `signature` son direcciones `https://…` completas o **relativas al índice** (como arriba). Con `--base-url https://ejemplo.org/widgets/` salen completas.
* `sha256` es **obligatorio**: sin él, el programa se niega a instalar. Se compara con lo descargado antes de abrir nada.
* `permissions` en el índice es **solo para mostrar y buscar**; lo que manda es el manifiesto dentro del [archivo](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20archivo%20comprimido%20%28zip%29%20y%20para%20qu%C3%A9%20sirve%20empaquetar%20varios%20ficheros%20en%20uno.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[archive|archivo]]-->.
* Una versión se puede marcar `"yanked": true` para que no se ofrezca más (la gente que ya la tiene, la sigue teniendo).

## Paso 3. Subirlo

Sube **toda la carpeta** `releases/` a un servidor web con [HTTPS](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20HTTPS%20y%20en%20qu%C3%A9%20se%20diferencia%20de%20HTTP%2C%20con%20una%20analog%C3%ADa%20de%20carta%20cerrada%20y%20postal.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[https|HTTPS]]-->. `pulsar-widget` nunca sube nada por ti, y exige `https://` (la única [excepción](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20error%20o%20excepci%C3%B3n%20en%20programaci%C3%B3n%20y%20c%C3%B3mo%20se%20lee%20un%20mensaje%20de%20error%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[error|excepción]]--> es `http://` a tu propio ordenador, para pruebas) y verifica siempre los certificados.

## Paso 4. Usarlo (como usuario)

```sh
pulsar-widget catalog add https://ejemplo.org/widgets/index.json
pulsar-widget search clock
pulsar-widget install org.example.clock
```

```
org.example.clock  1.0.0  Reloj sencillo: La hora en letras grandes. Tu primer widget que hace algo.
```

`install` descarga, **comprueba la huella**, comprueba la estructura, enseña autor, [licencia](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20licencia%20de%20software%20y%20qu%C3%A9%20diferencias%20hay%20entre%20MIT%2C%20GPL%20y%20CC0%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[licence|licencia]]--> y [permisos](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20permiso%20en%20una%20aplicaci%C3%B3n%20o%20plugin%20y%20qu%C3%A9%20significa%20declarar%20permisos%20y%20pedir%20consentimiento.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[permission|permisos]]-->, y te pregunta. Otras formas:

```sh
pulsar-widget install org.example.clock --version 1.0.0     # una versión concreta
pulsar-widget install https://ejemplo.org/x.pulsarwidget --sha256 <huella>   # una dirección directa: la huella es obligatoria
pulsar-widget install ./x.pulsarwidget                      # un fichero local
pulsar-widget update --check                                # ¿hay versiones nuevas? (código de salida 2 si las hay)
pulsar-widget update --all                                  # instalar las nuevas
pulsar-widget catalog list                                  # mis catálogos
pulsar-widget catalog remove <url>                          # quitar uno
```

Para probar un catálogo solo una vez sin guardarlo: `PULSAR_WIDGET_CATALOG=https://… pulsar-widget search clock`.

## Exigir firma

En el mismo `~/.config/pulsar-widgets/config.json`:

```json
{ "catalogs": ["https://ejemplo.org/widgets/index.json"],
  "trustedKeys": { "gpg": ["HUELLA-DE-TU-CLAVE"] },
  "requireSignature": true }
```

Con `requireSignature: true` (o `--require-signature` en el [comando](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20comando%20en%20la%20terminal%20de%20Linux%20y%20c%C3%B3mo%20se%20escribe%2C%20con%20ejemplos%20muy%20b%C3%A1sicos.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[command|comando]]-->), un archivo sin firma, o con una firma de alguien en quien no confías, **se rechaza**. Con la clave de confianza configurada, esto es lo que se ve (real):

```
Signature OK: gpg key 21D40972C2285EBEC5465E6C71DC74DAECBEE0F6
```

Si el catálogo trae firma pero no has configurado ninguna clave de confianza, `install` también se detiene: `error: signature check failed: no trusted gpg fingerprints configured`.

## Qué te protege y qué no

| | |
|---|---|
| Que alguien cambie el fichero por el camino | **Sí**: HTTPS + huella obligatoria |
| Que cambien el fichero **y** el índice en tu servidor | **Solo con firma** de una clave en la que confías |
| Que el autor sea malicioso | **No**: lee [Permisos y seguridad](../concepts/permissions.md) |

## Lista de publicación

1. `validate -W` limpio y probado en un [escritorio](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20escritorio%20de%20un%20sistema%20operativo%20y%20qu%C3%A9%20lo%20forma%2C%20con%20un%20ejemplo%20de%20GNOME.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[desktop|escritorio]]--> real.
2. Versión nueva y `pack`.
3. Firma (si puedes).
4. Subir el `.pulsarwidget`, su `.sha256` y firma.
5. Regenerar y subir `index.json`.
6. Probarlo como usuario, desde una cuenta limpia: `pulsar-widget install <id>`.

Siguiente: [Paquete de sistema (Arch y Debian)](system-package.md).
