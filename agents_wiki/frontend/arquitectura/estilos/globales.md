# Sistema de diseño: Globales (tema 17 DIW)

Resumen del tema 17 del curso DIW: los modificadores globales `g--` (utility clases), su generación con SASS, su versión responsiva y los ejercicios.

## Qué son los globales

Los modificadores globales (prefijo `g--`) son clases que se pueden usar con cualquier componente y que solo cambian una cosa usando los tokens de sistema. Ya existen las variables para dejar de usar números en las clases CSS; para personalizar un componente se usan las *utility clases*.

Ejemplo de un botón:

Ejemplo: [1.1 Qué son los globales: botón con atributo](examples/globalesExample.md#11-qué-son-los-globales-botón-con-atributo)

Si un botón en concreto debe tener un tamaño mayor, hay que añadir `style`:

Ejemplo: [1.2 Qué son los globales: botón con style](examples/globalesExample.md#12-qué-son-los-globales-botón-con-style)

El problema de usar esto es doble:

- Es tedioso de escribir.
- NO permite valores responsivos.

Para evitarlo se crearon las utility clases:

Ejemplo: [1.3 Qué son los globales: botón con utility clases](examples/globalesExample.md#13-qué-son-los-globales-botón-con-utility-clases)

Estas clases tienen el código CSS que se había puesto en `style`:

Ejemplo: [1.4 Qué son los globales: CSS de las utility clases](examples/globalesExample.md#14-qué-son-los-globales-css-de-las-utility-clases)

A estas clases pequeñas que solo hacen una única cosa se las llama utility clases y, combinándolas, se tiene mucha versatilidad. Sin embargo, su uso debe hacerse sin excesos.

- Tailwind CSS es un framework que solo usa utility clases.
- Bootstrap, orientado a componentes, también ha incorporado utility clases en su Utility API (por ejemplo, Spacing).

El uso de utility clases lleva a tener lo siguiente:

Ejemplo: [1.5 Qué son los globales: utility clases resultantes](examples/globalesExample.md#15-qué-son-los-globales-utility-clases-resultantes)

Faltarían aún muchas más clases CSS.

## Mejorando los globales con SASS

Las clases `g--` son todas iguales cambiando el número, así que se generan con bucles en vez de escribirlas a mano. Así no hay erratas al copiar y pegar números.

Ejemplo: [2.1 Mejorando los globales con SASS: bucles](examples/globalesExample.md#21-mejorando-los-globales-con-sass-bucles)

- `@for $i from 1 through`: los tamaños de fuente empiezan en 1.
- `@for $i from 0 through list.length($margins) - 1`: los márgenes empiezan en 0 (el token `--mlt-sys-margin-0`), así que se llega hasta la longitud menos uno.
- `@each $lado in (top, bottom, left, right)`: genera las cuatro clases de cada lado con el mismo código.

Los paddings se generan igual que los márgenes.

## Globales responsivos

Las clases base `g--font-size-N` son las del apartado anterior. Para cada breakpoint se crea la misma clase con un sufijo, dentro de su media query:

Ejemplo: [3.1 Globales responsivos: CSS por breakpoint](examples/globalesExample.md#31-globales-responsivos-css-por-breakpoint)

Ejemplo: [3.2 Globales responsivos: uso en HTML](examples/globalesExample.md#32-globales-responsivos-uso-en-html)

Por defecto el tamaño de la fuente será `--mlt-sys-font-size-4` (16px), pero a partir de 992px será `--mlt-sys-font-size-8` (24px).

Importante: las clases responsivas también llevan `!important` y van **después** de las clases base. Como la base ya tiene `!important`, si no lo llevan o van antes, gana siempre la base y la clase `@fulldesktop` no hace nada.

Se crean todos los modificadores globales (o modificadores de bloques) para las distintas resoluciones añadiendo el sufijo `@tablet`, `@desktop` o `@fulldesktop`, e indicando en el HTML qué tamaño usar según la resolución de la pantalla. Bootstrap también permite clases responsivas en su Utility API con `responsive: true`.

### Mejorando los globales responsivos con SASS

Las clases `@tablet`, `@desktop` y `@fulldesktop` son las mismas en cada media query, así que se generan con un mapa de breakpoints:

Ejemplo: [3.3 Mejorando los globales responsivos con SASS: mapa de breakpoints](examples/globalesExample.md#33-mejorando-los-globales-responsivos-con-sass-mapa-de-breakpoints)

- Las clases base `g--font-size-N` ya se generan en «Mejorando los globales con SASS»; aquí solo las de cada breakpoint, que tienen que ir después.
- `$breakpoints`: cada breakpoint con su ancho mínimo. Para añadir uno nuevo basta con añadirlo al mapa.
- `\@`: la `@` se escapa en el nombre de la clase, igual que en el CSS.

## Resumen técnicas responsivas

Junto con los globales responsivos, las formas de hacer las cosas responsivas vistas en el tema CSS: Responsivo son estas 4:

| | Interno | Externo |
|---|---|---|
| **Fluido** | El propio componente decide cómo se hace responsivo y lo hace de forma fluida al tamaño del dispositivo. | El que usa el componente decide cómo se hace responsivo y lo hace de forma fluida al tamaño del dispositivo. |
| **Escalonado** | El propio componente decide cómo se hace responsivo y lo hace solo para diversos tamaños de pantalla. | El que usa el componente decide cómo se hace responsivo y lo hace solo para diversos tamaños de pantalla. |

El tipo **Externo/Escalonado** es el más normal y es el que usan frameworks como Tailwind o Bootstrap.

- Interno/Fluido: unidades `vw` o `clamp()` en el propio componente, o las tablas con scroll.

Ejemplo: [4.1 Resumen técnicas responsivas: Interno y Fluido](examples/globalesExample.md#41-resumen-técnicas-responsivas-interno-y-fluido)

- Interno/Escalonado: se usa en un menú responsivo con hamburguesa.

Ejemplo: [4.2 Resumen técnicas responsivas: Interno y Escalonado](examples/globalesExample.md#42-resumen-técnicas-responsivas-interno-y-escalonado)

- Externo/Fluido: se usa muy poco. Por ejemplo, con modificadores globales de ancho como los del ejercicio 5:

Ejemplo: [4.3 Resumen técnicas responsivas: Externo y Fluido](examples/globalesExample.md#43-resumen-técnicas-responsivas-externo-y-fluido)

- Externo/Escalonado: es el que se usa con `@tablet` o `@desktop`, etc.

Ejemplo: [4.4 Resumen técnicas responsivas: Externo y Escalonado](examples/globalesExample.md#44-resumen-técnicas-responsivas-externo-y-escalonado)

## Ejercicios

### Ejercicio 1

Usando los mapas `$colores` y `$colores-semanticos` de los tokens de sistema (tema Sistema de diseño: Tokens), genera las clases globales de color de texto, fondo y borde para todos los colores, los semánticos y sus tonos:

Ejemplo: [5.1 Ejercicios: Ejercicio 1](examples/globalesExample.md#51-ejercicios-ejercicio-1)

### Ejercicio 2

Genera todas las clases globales de padding igual que las de margin del apartado «Mejorando los globales con SASS»: `g--padding-N`, `g--padding-horizontal-N`, `g--padding-vertical-N` y `g--padding-top-N`, `-bottom-`, `-left-` y `-right-`, de 0 a 10.

### Ejercicio 3

Genera las clases globales de las fuentes a partir del mapa `$fuentes` de Sistema de diseño: Tokens, «Mejorando los tokens con SASS»:

Ejemplo: [5.2 Ejercicios: Ejercicio 3](examples/globalesExample.md#52-ejercicios-ejercicio-3)

### Ejercicio 4

Crea las siguientes clases css:

Ejemplo: [5.3 Ejercicios: Ejercicio 4](examples/globalesExample.md#53-ejercicios-ejercicio-4)

Y modifícalas con el sufijo `@tablet`, `@desktop` y `@fulldesktop` y repite el ejercicio 6 del tema CSS: Responsivo pero en vez de usar la clase `.color-fondo-responsivo` uses las clases que acabas de crear.

### Ejercicio 5

Crea modificadores globales para las siguientes propiedades CSS:

- `width`
- `min-width`
- `max-width`

Los posibles valores de cada uno de ellos serán: 100px, 150px , 200px, 250px, 300px, 350px, 400px, 450px, 500px, 550px, 600px

Crea también otro modificador global para `overflow: auto;`

Crea una clase BEM para tablas HTML de forma que:

- La tabla tendrá alrededor un borde y un sombreado
- Las cabeceras de la tabla serán de otro color.

Con todo los anterior, haz una página HTML con una tabla en la que:

- Haya columnas que tengan un ancho mínimo y otro máximo
- Haya columnas que tengan un ancho fijo
- Haya una columna que tengan un ancho mínimo
- Que si la tabla no cabe, aparezcan las barras de scroll.

### Ejercicio 6

Modifica el ejercicio anterior de forma que ahora los modificadores globales se puedan usar de forma responsiva con

- @tablet
- @desktop
- @fulldesktop

Modifica el ejemplo de la tabla HTML de forma que las columnas ahora tengan siempre tamaños fijos (es decir no usar min o max), pero que cambien según la resolución de la pantalla.

### Ejercicio 7

Haz que las clases de BEM y los modificadores globales que has ido usando durante el curso se puedan usar de forma responsiva con:

- @tablet
- @desktop
- @fulldesktop

## Para Muebles Pérez

- Código, clases SASS y tokens en inglés (`g--font-size-4`, `$breakpoints`); textos de la interfaz en español.
- Los tokens del curso aparecen como `--mlt-sys-*`; en este proyecto se usan siempre `--mp-sys-*` (p. ej. `.g--font-size-4` usa `var(--mp-sys-font-size-4)`).
- Genera los globales `g--` con SASS (`@for`/`@each` y un mapa `$breakpoints`), nunca a mano; las clases responsivas se emiten después de las base.
- Los globales llevan `!important` y se aplican desde el HTML; no se tocan ni se sobrescriben las clases `.mdc-*` de Material.
