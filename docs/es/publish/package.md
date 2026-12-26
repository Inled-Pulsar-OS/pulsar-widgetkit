# 5.1 Empaquetar: el fichero `.pulsarwidget`, su huella y su firma

Tu [widget](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20widget%20de%20escritorio%20y%20para%20qu%C3%A9%20sirve%2C%20con%20ejemplos%20como%20un%20reloj%20o%20el%20tiempo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widget|widget]]--> funciona en tu ordenador. Para que otra persona lo use, necesitas **un solo fichero** que pueda descargar, y una forma de que se **fíe** de que es el que tú publicaste. Esta página lo hace paso a paso con el widget `org.example.clock` del ejemplo 1.

## Qué es un `.pulsarwidget`

Un [archivo comprimido](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20archivo%20comprimido%20%28zip%29%20y%20para%20qu%C3%A9%20sirve%20empaquetar%20varios%20ficheros%20en%20uno.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[archive|archivo comprimido]]--> [ZIP](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20formato%20ZIP%20y%20c%C3%B3mo%20funciona%20la%20compresi%C3%B3n%20de%20ficheros%2C%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[zip|ZIP]]--> con otra extensión. Dentro, **una única carpeta** con el nombre del id:

```
org.example.clock-1.0.0.pulsarwidget
└── org.example.clock/
    ├── widget.json
    ├── widget.js
    ├── icon.svg
    └── LICENSE
```

Solo se aceptan ficheros de estos tipos: `.js .mjs .json .svg .png .jpg .jpeg .webp .txt .md .css` y ficheros llamados `LICENSE`, `COPYING`, `NOTICE`, `AUTHORS`, `README`. **Nada de ejecutables, [enlaces simbólicos](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20enlace%20simb%C3%B3lico%20%28symlink%29%20en%20Linux%20y%20en%20qu%C3%A9%20se%20diferencia%20de%20copiar%20un%20fichero.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[symlink|enlaces simbólicos]]--> ni ficheros ocultos.** Si tu widget necesita un programa, lo declara con `exec:` y depende de su paquete; nunca lo lleva dentro.

## Paso 1. Antes de empaquetar

```sh
pulsar-widget validate -W examples/org.example.clock
```

Debe decir `OK`. Sube la `version` de `widget.json` si es una versión nueva (`1.0.0` → `1.0.1` para arreglos; `1.1.0` para novedades; `2.0.0` para cambios que rompen cosas). Si pides un [permiso](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20permiso%20en%20una%20aplicaci%C3%B3n%20o%20plugin%20y%20qu%C3%A9%20significa%20declarar%20permisos%20y%20pedir%20consentimiento.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[permission|permiso]]--> nuevo, sube al menos la versión menor.

## Paso 2. Empaquetar

```sh
pulsar-widget pack examples/org.example.clock -o releases
```

```
releases/org.example.clock-1.0.0.pulsarwidget
sha256 544d90d00c792035c2ef910c0c52735d610e080359c9436fa14243b17fac7e7a
```

Y deja también `releases/org.example.clock-1.0.0.pulsarwidget.sha256`. El empaquetado es **reproducible**: orden fijo, fechas fijas, permisos fijos. Empaqueta el mismo contenido mil veces y siempre sale el mismo fichero con la misma huella.

## Qué es una huella (hash) y para qué sirve

Un [hash](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20hash%20criptogr%C3%A1fico%20y%20c%C3%B3mo%20sirve%20para%20comprobar%20que%20un%20fichero%20no%20ha%20cambiado.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[hash|hash]]--> (aquí [SHA-256](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20SHA-256%20y%20c%C3%B3mo%20se%20calcula%20con%20sha256sum%20en%20Linux%20para%20verificar%20una%20descarga.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[sha256|SHA-256]]-->) es una **huella dactilar de un fichero**: un programa lee todos sus bytes y escribe 64 caracteres. Tres propiedades que lo hacen útil:

1. El mismo fichero da **siempre** la misma huella.
2. Si cambias **un solo bit**, la huella cambia por completo.
3. No se puede fabricar otro fichero con la misma huella a propósito.

Así, tú publicas "mi widget pesa 3381 bytes y su huella es `544d…`". Quien lo descarga calcula la huella del fichero que le llegó. Si coincide, es **exactamente** el tuyo: nadie lo cambió por el camino. Puedes calcularla tú a mano:

```sh
sha256sum releases/org.example.clock-1.0.0.pulsarwidget
```

Lo que **no** demuestra una huella: *quién* hizo el fichero. Para eso está la firma.

## Paso 3. Firmar (opcional, recomendado)

Una [firma digital](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20una%20firma%20digital%20y%20c%C3%B3mo%20demuestra%20qui%C3%A9n%20public%C3%B3%20un%20fichero%2C%20con%20una%20analog%C3%ADa%20del%20sello%20de%20lacre.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[digital-signature|firma digital]]--> demuestra **quién** publicó algo. Funciona con dos llaves matemáticas ([clave pública y clave privada](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20la%20criptograf%C3%ADa%20de%20clave%20p%C3%BAblica%20%28clave%20p%C3%BAblica%20y%20privada%29%20explicada%20con%20una%20analog%C3%ADa%20sencilla.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[public-key|clave pública y clave privada]]-->): firmas con la **privada** (que solo tienes tú) y cualquiera puede comprobar con tu **pública** que la firma es tuya y que el fichero no cambió. Como un sello de lacre con tu anillo: cualquiera ve que es tuyo; nadie lo fabrica sin el anillo.

[WidgetKit](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20kit%20o%20sistema%20para%20crear%20widgets%20%28WidgetKit%20de%20Pulsar%20OS%29%20y%20qu%C3%A9%20problema%20resuelve.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widgetkit|WidgetKit]]--> admite dos herramientas: [gpg](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20GPG%20%28GnuPG%29%20y%20c%C3%B3mo%20se%20firma%20un%20fichero%20con%20una%20clave%2C%20paso%20a%20paso%20para%20principiantes.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[gpg|gpg]]--> y [minisign](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20minisign%20y%20en%20qu%C3%A9%20se%20diferencia%20de%20gpg%20para%20firmar%20ficheros.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[minisign|minisign]]-->.

```sh
pulsar-widget pack examples/org.example.clock -o releases --sign gpg --key <tu-clave>
```

```
releases/org.example.clock-1.0.0.pulsarwidget
sha256 544d90d00c792035c2ef910c0c52735d610e080359c9436fa14243b17fac7e7a
signature releases/org.example.clock-1.0.0.pulsarwidget.asc
```

`<tu-clave>` es el identificador de tu clave de gpg (míralo con `gpg --list-secret-keys`). Con minisign: `--sign minisign --key <fichero-de-clave-secreta>`, y genera un `.minisig`.

> Honestidad: la ruta de **gpg** está probada de punta a punta (con una clave temporal creada para probarla). La de **minisign** está escrita pero **no se ha podido probar** en la máquina de desarrollo (no tiene minisign instalado).

## Paso 4. Comprobar un fichero: `verify`

```sh
pulsar-widget verify releases/org.example.clock-1.0.0.pulsarwidget
```

```
sha256 544d90d00c792035c2ef910c0c52735d610e080359c9436fa14243b17fac7e7a
structure OK: org.example.clock, 4 file(s)
```

Comprueba la estructura (todas las reglas de seguridad) sin instalar. Si le das la huella esperada, y la firma, también las comprueba:

```sh
pulsar-widget verify releases/org.example.clock-1.0.0.pulsarwidget \
    --sha256 544d90d00c792035c2ef910c0c52735d610e080359c9436fa14243b17fac7e7a \
    --sig releases/org.example.clock-1.0.0.pulsarwidget.asc
```

Para que la firma cuente hace falta decir **en qué claves confías**. Se hace en `~/.config/pulsar-widgets/config.json`:

```json
{ "trustedKeys": { "gpg": ["HUELLA-COMPLETA-DE-LA-CLAVE"], "minisign": [] } }
```

Sin ninguna clave de confianza, la firma **no se puede comprobar** y `verify --sig` responde `error: no trusted gpg fingerprints configured`. Con una clave de confianza y una firma buena: `signature OK: gpg key <huella>`.

La confianza es **tuya y explícita**: nada se fía de una clave solo porque venga en el [catálogo](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20cat%C3%A1logo%20o%20%C3%ADndice%20de%20paquetes%20%28como%20un%20repositorio%29%20y%20c%C3%B3mo%20un%20programa%20lo%20usa%20para%20instalar%20software.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[catalogue|catálogo]]-->.

## Qué comprueba `install` en cada archivo

Antes de tocar nada de tu disco, `pulsar-widget install` rechaza el archivo si:

* pesa más de 10 MiB, tiene más de 200 ficheros, uno pesa más de 5 MiB, o descomprimido pasa de 20 MiB (las "bombas de compresión": un fichero pequeño que al abrirse llena el disco);
* un nombre de fichero es absoluto, contiene `..`, barras invertidas, caracteres raros o es demasiado largo (el truco "[zip slip](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20ataque%20zip%20slip%20%28path%20traversal%29%20en%20archivos%20comprimidos%20y%20c%C3%B3mo%20se%20evita.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[zip-slip|zip slip]]-->": un nombre como `../../.bashrc` que escribiría **fuera** de su carpeta);
* hay más de una carpeta principal, o su nombre no es el `id` del [manifiesto](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20manifiesto%20JSON%20y%20para%20qu%C3%A9%20sirve%20en%20una%20aplicaci%C3%B3n%20o%20plugin.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[manifest|manifiesto]]-->;
* hay enlaces simbólicos, dispositivos, ejecutables o ficheros cifrados;
* hay tipos de fichero fuera de la lista permitida;
* el manifiesto no es válido o falta el fichero de entrada;
* la huella no coincide (cuando se exige).

Se descomprime en una carpeta temporal y solo se mueve a su sitio cuando todo ha pasado. Si algo falla, no queda nada a medias.

## Lista para publicar

1. `validate -W` limpio, y probado en un [escritorio](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20escritorio%20de%20un%20sistema%20operativo%20y%20qu%C3%A9%20lo%20forma%2C%20con%20un%20ejemplo%20de%20GNOME.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[desktop|escritorio]]--> real (mira [Referencia → Probar](../reference.md)).
2. Versión subida.
3. `pack` y anotada la huella.
4. Firmado, si puedes.
5. Subes el `.pulsarwidget`, su `.sha256` y su firma a un sitio web. **Nunca sobrescribas una versión ya publicada**: publica una nueva, o márcala como retirada ("yanked") en el catálogo.

Siguiente: [Catálogo](catalogue.md).
