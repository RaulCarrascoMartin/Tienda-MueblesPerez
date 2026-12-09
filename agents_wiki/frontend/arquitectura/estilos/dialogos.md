# Tema 13: Angular, diálogos

Resumen del tema 13 del curso DIW (logongas.es, "Angular: Diálogos"): diálogos modales con `MatDialog`, un marco común `mlt-dialogo` y un servicio por diálogo.

## Idea general

Los diálogos son ventanas modales: se abren encima de la página y hasta que se cierran no se puede tocar lo de debajo. Funcionan gracias a `MatDialog`, el servicio de Angular Material que abre un componente dentro de una ventana modal: pone el fondo oscuro, atrapa el foco, cierra con Escape y se ocupa de la accesibilidad (`aria`). El proyecto solo añade el marco común y un servicio por diálogo. Se usa Angular moderno (componentes standalone, `input()`, `inject()`).

## Crear un diálogo nuevo

Un diálogo nuevo son dos piezas que van en la misma carpeta:

- El componente de contenido: un componente normal, con su HTML, su CSS y su TS. El HTML es lo que se ve dentro de la ventana, envuelto en `<mlt-dialogo>`.
- El servicio: es lo que se llama desde TypeScript. Tiene un único método `open()` que, como mínimo, recibe la `ConfiguracionDialogo` como primer argumento (el título y, si hace falta, el ancho) y abre el componente con `MatDialog`.

El ejemplo más simple es un diálogo que solo muestra un texto en un `<p>`. Se cierra con la × o con Escape.

### El HTML

Todo va dentro de `<mlt-dialogo>`, que pone el marco de la ventana: título y botón de cerrar. Lo propio es solo el contenido: aquí, un párrafo.

`dialogo-mensaje.html`:

Ejemplo: [1.1 HTML del diálogo de mensaje](examples/dialogosExample.md#11-html-del-diálogo-de-mensaje)

### El componente de contenido

`dialogo-mensaje.ts`:

Ejemplo: [1.2 Componente de contenido dialogo-mensaje](examples/dialogosExample.md#12-componente-de-contenido-dialogo-mensaje)

### El servicio

Es el único sitio desde el que se abre el diálogo. Su primer argumento es siempre la `ConfiguracionDialogo`; detrás van los argumentos propios del diálogo (aquí, el texto). Como solo muestra información, devuelve el `MatDialogRef`.

`dialogo-mensaje-service.ts`:

Ejemplo: [1.3 Servicio dialogo-mensaje-service](examples/dialogosExample.md#13-servicio-dialogo-mensaje-service)

Aviso del curso: `maxWidth` va siempre en `vw`, nunca en `%`.

### Llamarlo desde TS

La página (o cualquier componente) inyecta el servicio del diálogo, nunca `MatDialog`, y llama a `open()` con la `ConfiguracionDialogo` y el texto:

Ejemplo: [1.4 Llamar al diálogo desde TS](examples/dialogosExample.md#14-llamar-al-diálogo-desde-ts)

## El marco: mlt-dialogo

Hay que crear una sola vez el componente `<mlt-dialogo>`. Tiene dos funciones:

- Dar la forma de ventana a cualquier diálogo: cabecera con el título, botón × de cerrar y zona de contenido. Así todos los diálogos se ven igual.
- Definir la clase `ConfiguracionDialogo` (título y tamaño), que todos los servicios de diálogo usan como primer argumento de su `open()`.

Aviso importante del curso: los ficheros siguientes se copian tal cual y no hay que modificarlos:

- `dialogo.ts`, `dialogo.html` y `dialogo.scss`: en la carpeta `src/app/shared/ui/componentes/dialogo/`.
- `_dialog.scss`, la personalización del contenedor de Material: en la carpeta `src/styles/s02_vendor/material/`.

### dialogo.ts

Ejemplo: [2.1 Fichero dialogo.ts](examples/dialogosExample.md#21-fichero-dialogots)

### dialogo.html

Ejemplo: [2.2 Fichero dialogo.html](examples/dialogosExample.md#22-fichero-dialogohtml)

### dialogo.scss

Ejemplo: [2.3 Fichero dialogo.scss](examples/dialogosExample.md#23-fichero-dialogoscss)

### Personalizar el contenedor de Material

Solo el contenedor: la cabecera y el contenido los pinta `mlt-dialogo` con su propio CSS.

`styles/s02_vendor/material/_dialog.scss`:

Ejemplo: [2.4 Personalizar el contenedor de Material](examples/dialogosExample.md#24-personalizar-el-contenedor-de-material)

### Estructura de carpetas

Ejemplo: [2.5 Estructura de carpetas](examples/dialogosExample.md#25-estructura-de-carpetas)

## Ejemplo: Confirmar

Diálogo que pregunta antes de una acción que no tiene vuelta atrás. Su servicio devuelve `true` solo si se pulsa el botón de aceptar; Cancelar, la ×, Escape o el fondo dan `false`.

`dialogo-confirmar.ts`:

Ejemplo: [3.1 Componente dialogo-confirmar](examples/dialogosExample.md#31-componente-dialogo-confirmar)

`dialogo-confirmar.html`:

Ejemplo: [3.2 HTML dialogo-confirmar](examples/dialogosExample.md#32-html-dialogo-confirmar)

`dialogo-confirmar-service.ts`:

Ejemplo: [3.3 Servicio dialogo-confirmar-service](examples/dialogosExample.md#33-servicio-dialogo-confirmar-service)

Uso desde un componente:

Ejemplo: [3.4 Uso de confirmar desde un componente](examples/dialogosExample.md#34-uso-de-confirmar-desde-un-componente)

## Para Muebles Pérez

- Un diálogo es un componente de contenido envuelto en el marco compartido más un servicio con `open()`; los componentes inyectan el servicio, nunca `MatDialog`. El código va en inglés (por ejemplo `ConfirmDialogService`, `title`, `width?`, `maxWidth?`) y los textos de la interfaz en español; `maxWidth` en `vw`, nunca en `%`.
- La confirmación devuelve `Promise<boolean>` y solo `true` autoriza la acción destructiva (borrar producto, cancelar pedido); la interfaz muestra "Cancelar" y "Aceptar".
- El estilo del marco usa tokens `--mp-sys-*` (el curso usa `mlt-` y `--mlt-sys-*`; en el proyecto se adapta a `mp-` y `--mp-sys-*`) y clases propias `c-dialogo`.
- De Material solo se sobrescribe el contenedor con `mat.dialog-overrides`; no se tocan las clases `.mdc-*`.
