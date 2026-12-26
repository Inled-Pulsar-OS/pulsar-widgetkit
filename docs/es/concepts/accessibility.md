# Accesibilidad: widgets para todo el mundo

La [accesibilidad](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20la%20accesibilidad%20en%20software%20y%20qu%C3%A9%20hace%20falta%20para%20que%20una%20aplicaci%C3%B3n%20sea%20accesible.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[accessibility|accesibilidad]]--> es que tu [widget](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20widget%20de%20escritorio%20y%20para%20qu%C3%A9%20sirve%2C%20con%20ejemplos%20como%20un%20reloj%20o%20el%20tiempo.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[widget|widget]]--> lo pueda usar **cualquier persona**: quien no ve bien, quien no distingue colores, quien usa un lector de pantalla, quien se marea con el movimiento. Casi siempre cuesta una línea y mejora el widget para todos.

## 1. Un nombre para los lectores de pantalla

Un [lector de pantalla](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20un%20lector%20de%20pantalla%20%28como%20Orca%20en%20Linux%29%20y%20c%C3%B3mo%20lo%20usan%20las%20personas%20ciegas.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[screen-reader|lector de pantalla]]--> lee en voz alta lo que hay en pantalla. Una tarjeta con tres etiquetas sueltas es un caos para él. Dale **un nombre al conjunto**:

```js
box.accessible_name = `${title.text}: ${number.text} ${note.text}`;
```

Mira cómo lo hacen los ejemplos: el saludo (2), la cuenta atrás (4), la batería (6). Reglas:

* Vuelve a escribirlo cada vez que cambie el texto (en `update`).
* Que sea una frase que se entienda al oírla: "Batería: 85 %, Con batería".
* Usa **texto real**, no texto dibujado dentro de una imagen: el lector no lo lee.

## 2. No dependas solo del color

Una persona con daltonismo puede no distinguir el rojo del verde. En la batería, el rojo por debajo del 20 % es un **refuerzo**: la información ya está en el número ("18 %") y en el estado de texto. Pregúntate: *¿se entiende en blanco y negro?*

## 3. Contraste

Usa `host.theme.foreground` para el texto: el [host](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20significa%20%27host%27%20o%20anfitri%C3%B3n%20en%20programaci%C3%B3n%2C%20con%20la%20idea%20de%20un%20programa%20que%20ejecuta%20c%C3%B3digo%20de%20otros%20%28plugins%29.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[host|host]]--> lo elige para que contraste con el fondo, claro u [oscuro](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20modo%20oscuro%20y%20por%20qu%C3%A9%20las%20aplicaciones%20deben%20adaptarse%20al%20tema%20claro%20u%20oscuro.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[dark-mode|oscuro]]-->. **No pintes `host.theme.background`** (la tarjeta la dibuja el host) ni asumas que el fondo es oscuro. Tu [color de acento](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20color%20de%20acento%20de%20un%20sistema%20operativo%20y%20para%20qu%C3%A9%20lo%20usan%20las%20aplicaciones.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[accent-color|color de acento]]--> propio, si lo usas, debe verse sobre ambos.

## 4. Tamaño del texto

Hay personas que agrandan las letras en la configuración del [escritorio](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20es%20el%20escritorio%20de%20un%20sistema%20operativo%20y%20qu%C3%A9%20lo%20forma%2C%20con%20un%20ejemplo%20de%20GNOME.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[desktop|escritorio]]-->. `host.a11y.textScale` te lo dice (1 es lo normal; 1.25 es un 25 % más grande):

```js
font-size: ${Math.round(20 * host.a11y.textScale)}px
```

(Lo hace el ejemplo 8.) **Léelo cada vez que pintes**: puede cambiar mientras el widget está vivo (`host.a11y` es "vivo").

## 5. Movimiento reducido

Si `host.a11y.reducedMotion` es `true`, la persona ha pedido que no haya animaciones (por mareos o por gusto). Los widgets de esta guía no animan; si tú añades animaciones, apágalas cuando esté activado.

## 6. Alto contraste

`host.a11y.highContrast` es `true` cuando se ha activado el modo de alto contraste. Haz los textos más gruesos o quita transparencias.

## 7. Los ajustes también se leen con lector

La ventana "Editar widget…" la genera el host a partir de tus `label` y `description`. Escríbelos como **frases completas**: "Mostrar los segundos", no "seg".

## Lista de comprobación

* [ ] Mi widget tiene `accessible_name` con la información importante.
* [ ] Nada depende solo del color.
* [ ] El texto usa `host.theme.foreground`.
* [ ] Los tamaños de letra se multiplican por `host.a11y.textScale`.
* [ ] No hay animaciones, o se apagan con `reducedMotion`.
* [ ] Los `label` y `description` de los [ajustes](https://www.google.com/search?udm=50&q=Expl%C3%ADcame%20como%20a%20un%20principiante%20qu%C3%A9%20son%20los%20ajustes%20o%20preferencias%20de%20una%20aplicaci%C3%B3n%20y%20c%C3%B3mo%20se%20declaran%20de%20forma%20declarativa.%20Usa%20una%20analog%C3%ADa%20de%20la%20vida%20cotidiana%20y%20un%20ejemplo%20muy%20sencillo%2C%20y%20no%20des%20nada%20por%20sabido. "Explícamelo con la IA de Google (AI Mode)")<!--[[settings|ajustes]]--> son frases.

Referencia: [host-api.md, Accessibility](../../host-api.md#accessibility). Siguiente: [Idiomas y localización](localisation.md).
