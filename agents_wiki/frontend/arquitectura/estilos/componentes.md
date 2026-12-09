# 11. Angular: Creación de componentes

Cómo crear un componente propio de Angular (un botón) con sus tres ficheros, usarlo, proyectar contenido, darle `input()`, `output()` y `signal()`, y formatear datos con pipes.

Fuente: https://logongas.es/doku.php?id=clase:daw:diw:angular-creacion-componentes (wiki de logongas, CC BY-SA 4.0). Los subapartados 11.x se numeran por orden de la tabla de contenidos.

## 11.1 Crear tu nuevo componente botón

Se crea un nuevo componente `boton` con los 3 ficheros que necesita todo componente:

- `boton/boton.ts`: el código TypeScript que tiene la lógica del botón.
- `boton/boton.html`: el HTML correspondiente al botón.
- `boton/boton.scss`: los estilos en SASS del botón. Por ahora es simplemente CSS.

Los 3 ficheros se crean dentro de la carpeta `src/app/shared/ui/components`.

### Dónde va cada cosa

Angular no crea ninguna estructura de carpetas: la decides tú desde el principio. Los componentes y layouts son reutilizables, así que van en `shared`, y las páginas en `features`, agrupadas por funcionalidad:

- `shared/ui/components`: los componentes visuales genéricos, como `boton` o `panel`.
- `shared/ui/layouts`: los layouts, los bloques `l-` de BEM. Solo colocan otros componentes dentro de ellos y no se ven.
- `features/<funcionalidad>/pages`: las páginas de cada funcionalidad de la aplicación.

Ejemplo: [11.1 Árbol de carpetas de la aplicación](examples/componentesExample.md#111-árbol-de-carpetas-de-la-aplicación)

Importante: no todo componente va en `shared`. Un `panel` genérico que recibe cualquier contenido va en `shared/ui/components`, pero la tarjeta que muestra la imagen, el nombre y el precio de un producto conoce los productos: va en `features/productos/components`.

### Los ficheros del botón

`boton.ts`:

Ejemplo: [11.1 Fichero boton.ts](examples/componentesExample.md#111-fichero-botonts)

La parte más importante es el objeto que se le pasa al decorador `@Component`. Sus propiedades:

- `selector`: la etiqueta que se usa para el componente: `<boton></boton>`.
- `templateUrl`: el nombre del fichero HTML.
- `styleUrl`: el nombre del fichero SCSS de estilos.

`boton.html`:

Ejemplo: [11.1 Fichero boton.html](examples/componentesExample.md#111-fichero-botonhtml)

`boton.scss`:

Ejemplo: [11.1 Fichero boton.scss](examples/componentesExample.md#111-fichero-botonscss)

## 11.2 Usando un componente

Como ya se hizo en el tema Angular: Material, hay que importarlo en el `.ts` donde se quiera usar y añadirlo al array de `imports`.

Primero se importa en el `app.ts` (líneas destacadas en el original: 4 y 8).

Ejemplo: [11.2 Importar Boton en app.ts](examples/componentesExample.md#112-importar-boton-en-appts)

Y ya se puede usar la etiqueta `<boton></boton>` en el `app.html` (línea destacada: 13).

Ejemplo: [11.2 Usar la etiqueta boton en app.html](examples/componentesExample.md#112-usar-la-etiqueta-boton-en-apphtml)

## 11.3 Contenido de la etiqueta

El botón es muy pobre porque no permite indicar el texto. Para poder hacerlo basta usar la etiqueta `<ng-content></ng-content>` en el `boton.html` (línea destacada: 2).

Ejemplo: [11.3 boton.html con ng-content](examples/componentesExample.md#113-botonhtml-con-ng-content)

Y ya se puede cambiar el texto (línea destacada: 13):

Ejemplo: [11.3 app.html con texto en el botón](examples/componentesExample.md#113-apphtml-con-texto-en-el-botón)

## 11.4 Personalizar el componente: input()

Se añaden atributos al componente para poder personalizarlo. Cada atributo es una propiedad de la clase TypeScript creada con la función `input()`.

El objetivo es poder hacer lo siguiente:

Ejemplo: [11.4 Objetivo de los atributos del botón](examples/componentesExample.md#114-objetivo-de-los-atributos-del-botón)

Lo primero es añadir las propiedades `backgroundColor` y `color` a la clase `Boton` (líneas destacadas: 1, 9 y 10).

Ejemplo: [11.4 boton.ts con input](examples/componentesExample.md#114-botonts-con-input)

- `input('#0B5CD5')`: crea el atributo con su valor por defecto. El tipo (`string`) lo deduce TypeScript del valor por defecto.
- El valor se lee **llamándolo como una función**: `color()`. Es un signal de solo lectura: lo cambia quien usa el componente, no el propio componente.
- `readonly`: la propiedad no se puede reasignar desde el componente (`this.color = ...`). La guía de estilo de Angular lo pide para todo lo que crea `input()` y `output()`.

Y en el `boton.html` se usan con `[style]` (línea destacada: 1):

Ejemplo: [11.4 boton.html con style](examples/componentesExample.md#114-botonhtml-con-style)

Importante: no olvides los paréntesis. Si escribes `[style.color]="color"` o `{{color}}`, Angular solo da un warning al compilar y en el HTML aparece el texto `[Input Signal: #F5F7FF]`.

Al usar el componente, el atributo se puede escribir de dos formas:

- `color="#00FF00"`: sin corchetes, el valor es un texto literal.
- `[porcentaje]="70"`: con corchetes, el valor es una expresión de TypeScript. Hace falta para números, booleanos y para pasar datos del componente padre: `[color]="colorElegido()"`.

Importante: `porcentaje="70"` pasa el texto `"70"`, no el número 70, y da el error `Type 'string' is not assignable to type 'number'`. Si el atributo es un número o un booleano, siempre con corchetes.

Lo ideal es usar clases CSS y no `style`, pero entonces los atributos ya no pueden valer cualquier color: hay que limitar los valores (siguiente apartado).

## 11.5 Limitando los valores

En el apartado anterior se definieron los colores de los botones, pero, como se vio en Diseño Web: Sistema de diseño, realmente solo hay unos valores de color posibles (en el original, tres imágenes de referencia: `primary.png`, `alt-primary.png` y `rojo-primary.png`).

Así que lo que se quiere es definir solo la función del botón, de forma que se use así (`app.html`):

Ejemplo: [11.5 Uso del atributo funcion](examples/componentesExample.md#115-uso-del-atributo-funcion)

- El atributo del botón va a ser `funcion` con los posibles valores de `'normal' | 'alternativa' | 'peligrosa'`. El tipo se indica entre `<>` (línea destacada: 9):

Ejemplo: [11.5 boton.ts con la propiedad funcion](examples/componentesExample.md#115-botonts-con-la-propiedad-funcion)

- Ahora hay que definir las clases CSS en `boton.scss`. Los nombres siguen BEM: el bloque es `c-boton` y cada función es un modificador del bloque, `c-boton--funcion-normal` (líneas destacadas: 20-24, 26-30 y 32-36).

Ejemplo: [11.5 boton.scss con modificadores BEM](examples/componentesExample.md#115-botonscss-con-modificadores-bem)

- Por último se relaciona la propiedad TypeScript `funcion` con las clases CSS en el HTML (línea destacada: 1):

Ejemplo: [11.5 boton.html con la clase de la función](examples/componentesExample.md#115-botonhtml-con-la-clase-de-la-función)

Truco: fíjate en `class="c-boton c-boton--funcion-{{funcion()}}"`.

## 11.6 Acción de href

Por último se añaden acciones al botón, como el `href` y el click.

Para crear el atributo `href` hay que hacer 3 cambios:

- Añadir la propiedad `href` a la clase `Boton`.
- Usar la propiedad en el HTML.
- Cambiar de tipo `<button>` a `<a>`.

`boton.ts` (línea destacada: 10):

Ejemplo: [11.6 boton.ts con href](examples/componentesExample.md#116-botonts-con-href)

`boton.html` (líneas destacadas: 1 y 3):

Ejemplo: [11.6 boton.html como enlace](examples/componentesExample.md#116-botonhtml-como-enlace)

Además de usar ahora `href`, también se ha cambiado la etiqueta a `<a>`.

Se ha puesto `[attr.href]="href() || null"` en vez de simplemente `href="{{href()}}"` porque así, si no hay nada en `href`, no se añade el atributo: con el valor `null` Angular quita el atributo.

## 11.7 Eventos: output()

Se quiere que se ejecute la función `alerta()` de la aplicación al pulsar en el botón.

`app.ts` (líneas destacadas: 15-17):

Ejemplo: [11.7 app.ts con alerta](examples/componentesExample.md#117-appts-con-alerta)

En el HTML se indica así (línea destacada: 13):

Ejemplo: [11.7 app.html con el evento pulsado](examples/componentesExample.md#117-apphtml-con-el-evento-pulsado)

Para ello hay que hacer 2 cosas en el botón:

- Declarar el evento con la función `output()`.
- Emitir el evento con `emit()` cuando se haga click en el `<a>`.

`boton.ts` (líneas destacadas: 1 y 11):

Ejemplo: [11.7 boton.ts con output](examples/componentesExample.md#117-botonts-con-output)

`boton.html` (línea destacada: 1):

Ejemplo: [11.7 boton.html con click](examples/componentesExample.md#117-botonhtml-con-click)

Si el evento lleva un dato, se indica su tipo y se pasa en `emit()`: `output<number>()` y `this.cambiado.emit(70)`. Quien lo escucha lo recibe en `$event`: `(cambiado)="guardar($event)"`.

Importante: no llames al evento `click` ni con el nombre de otro evento del navegador. El `click` de dentro del `<a>` sube hasta `<boton>` y `(click)="alerta()"` se ejecutaría dos veces: una por el evento del navegador y otra por el nuestro.

## 11.8 Datos que cambian: signal()

Los datos de un componente que cambian, por ejemplo un contador o la lista de productos que llega del servidor, se guardan en un signal. Es lo que ya trae el `app.ts` en `title`.

`app.ts` (líneas destacadas: 1 y 13-17):

Ejemplo: [11.8 app.ts con signal](examples/componentesExample.md#118-appts-con-signal)

`app.html`:

Ejemplo: [11.8 app.html con el contador](examples/componentesExample.md#118-apphtml-con-el-contador)

- `signal(0)`: crea el signal con su valor inicial.
- `contador()`: lee el valor, en el `.ts` y en el HTML.
- `contador.set(5)`: le da un valor nuevo.
- `contador.update(valor => valor + 10)`: le da un valor nuevo calculado a partir del actual.

Importante: Angular solo vuelve a pintar un componente cuando cambia uno de sus signals o cuando atiende un evento de su HTML, como un click. Si guardas los datos en una propiedad normal (`contador = 0`), el ejemplo anterior funciona porque el cambio viene de un click, pero cuando los datos llegan de un `fetch` o de un `setTimeout` la pantalla no se actualiza. Los datos que cambian, siempre en un signal.

## 11.9 Filtros (pipes)

Angular permite modificar los datos cuando se interpolan en el HTML.

- `currency` (https://angular.dev/api/common/CurrencyPipe): permite mostrar un número como una moneda. En nuestro caso mostrará el símbolo del "€".

Ejemplo: [11.9 Pipe currency](examples/componentesExample.md#119-pipe-currency)

- `date` (https://angular.dev/api/common/DatePipe): permite formatear una fecha.

Ejemplo: [11.9 Pipe date](examples/componentesExample.md#119-pipe-date)

Los formatos predefinidos de fecha se pueden ver en Pre-defined format options (https://angular.dev/api/common/DatePipe#pre-defined-format-options).

Cada filtro hay que importarlo en el `imports` del componente que lo usa, como un componente más. Si no, el error es `No pipe found with name 'currency'`.

Líneas destacadas en el original: 2 y 6.

Ejemplo: [11.9 Componente con pipes importados](examples/componentesExample.md#119-componente-con-pipes-importados)

## 11.10 Ejercicios

### Ejercicio 1

Usando el elemento HTML `<progress>` (https://developer.mozilla.org/es/docs/Web/HTML/Reference/Elements/progress):

Ejemplo: [11.10 Ejercicio 1 elemento progress](examples/componentesExample.md#1110-ejercicio-1-elemento-progress)

Crea el componente `<progreso>`:

Ejemplo: [11.10 Ejercicio 1 uso de progreso](examples/componentesExample.md#1110-ejercicio-1-uso-de-progreso)

y que muestre la imagen de referencia `file_progress.png`.

Añade en la página un botón de forma que al pulsarlo se incremente en 10 el valor.

Truco: para generar el `id` que une el `<label>` con el `<progress>` se usa `crypto.randomUUID()`, que ya trae el navegador:

Ejemplo: [11.10 Ejercicio 1 identificador con randomUUID](examples/componentesExample.md#1110-ejercicio-1-identificador-con-randomuuid)

### Ejercicio 2

Crea un componente llamado panel que permita hacer los paneles de la imagen de referencia `ejercicio_paneles.png`.

Y crea una página HTML donde se vean los paneles.

### Ejercicio 3

Crea ahora un componente para crear los siguientes botones (en el original, una tabla de imágenes de referencia):

| Función \ Importancia | Primaria | Secundaria | Terciaria |
|---|---|---|---|
| Normal | `primary.png` | `secondary.png` | `tertiary.png` |
| Alternativa | `alt-primary.png` | `alt-secondary.png` | `alt-tertiary.png` |
| Peligrosa | `rojo-primary.png` | `rojo-secondary.png` | `rojo-tertiary.png` |

## Para Muebles Pérez

- Código en inglés, interfaz en español: la clase, el selector y los ficheros se nombran en inglés (`Button`, `button.ts`, selector `mp-button`), y el texto visible al usuario, en español. Los ejemplos de la página usan nombres en español (`Boton`, `funcion`, `pulsado`) y no se copian tal cual.
- Un componente genérico va en `shared/ui/components/<name>/` con sus tres ficheros; uno que conoce el dominio va en `features/<feature>/components`; las páginas, en `features/<feature>/pages`.
- Atributos con `input()` limitados a uniones de valores (p. ej. `'normal' | 'alternative' | 'danger'`) y traducidos a modificadores BEM (`c-button--variant-danger`); en SASS los colores salen de tokens `--mp-sys-*`, nunca de hexadecimales, y no se tocan clases `.mdc-*`.
- Eventos con `output()` con un nombre distinto de `click`; datos cambiantes en `signal()`; importes con el pipe `currency` (importado en `imports`) sobre un `BigDecimal` serializado, nunca con cálculos en la plantilla.
