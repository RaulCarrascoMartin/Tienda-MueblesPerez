# Sistema de diseño: BEM

Resumen del tema 15 del curso DIW (logongas.es): arquitectura CSS, la metodología BEM (bloque, elemento, modificador), prefijos, BEM con SASS, sus peligros y los ejercicios.

## Arquitectura CSS

En proyectos grandes los compañeros pueden no entender nuestras líneas de código; para eso existen las arquitecturas CSS. El tema recomienda leer antes el artículo "¿Por qué nos olvidamos de la Arquitectura CSS?" (paradigmadigital.com).

Objetivos:

- **Predecible:** escribir reglas claras.
- **Reutilizable:** no escribir código redundante.
- **Mantenible:** que sea fácil de leer y adaptarnos a los estándares.
- **Escalable:** que pueda crecer fácilmente sin afectar al rendimiento.

Buenas prácticas:

- Establecer reglas para que el equipo se entienda.
- Explicar la estructura base o dar los fundamentos del proyecto a un nuevo integrante.
- Evitar hojas de estilo muy extensas.
- Tener una buena documentación explicando ciertos aspectos del código.

## BEM

Como arquitectura CSS se sigue BEM (getbem.com). El tema enlaza, como lectura adicional, estas fuentes:

- Metodología BEM: BEM 101, una introducción a la metodología BEM (Tuts+), BEM: A New Front-End Methodology (Smashing Magazine), BEM by Example, BEM Methodology (bem.info), la presentación "CSS and Beers is Awesome", dos vídeos de Codemotion sobre buenas prácticas y CSS mantenible y escalable, Normandy (boilerplate CSS) y Tailwind versus BEM.
- BEM avanzado: Battling BEM CSS (10 problemas comunes), BEMIT (BEM + ITCSS), More Transparent UI Code with Namespaces, ABEM y Thoughtful CSS Architecture.
- Otras metodologías o arquitecturas: CSS Guidelines, SMACSS, CSS Architecture (Philip Walton) e ITCSS; también una comparativa de OOCSS, BEM, SMACSS, ITCSS y Atomic Design (Platzi).

## Bloques y elementos

Lo primero es identificar los bloques de la página: son como componentes u objetos de la página. Un bloque puede tener dentro otros bloques (el bloque "head" contiene muchos). Como los bloques pueden ser complejos, cada uno puede tener "elementos" si lo necesita (el componente "Tab" tiene 4 pestañas). Por último están los modificadores.

BEM significa:

- **B**loque
- **E**lemento
- **M**odificador

Las clases CSS serán de tipo bloque, de tipo elemento o de tipo modificador. Ejemplo: un panel cuyo HTML sería una cosa así:

Ejemplo: [1.1 Bloques y elementos: panel sin clases](examples/bemExample.md#11-bloques-y-elementos-panel-sin-clases)

Todo ese HTML forma el bloque "Panel", compuesto por dos elementos, "Titulo" y "Contenido". Las clases CSS son:

- Bloque: panel
- Elemento: `panel__titulo`
- Elemento: `panel__contenido`

Ejemplo: [1.2 Bloques y elementos: panel con clases BEM](examples/bemExample.md#12-bloques-y-elementos-panel-con-clases-bem)

El nombre de la clase de un bloque es el nombre del bloque con el prefijo "c-". El nombre de un elemento es el nombre del elemento prefijado con el nombre del bloque y `__`. Los `__` son necesarios: no se puede poner otra cosa.

El tag `<p>` no forma parte del panel: es otro bloque que se puede meter dentro del panel, pero no forma parte del bloque "panel".

Otro ejemplo, un botón: solo hay un bloque llamado "c-boton" y no hay elementos.

Ejemplo: [1.3 Bloques y elementos: botón](examples/bemExample.md#13-bloques-y-elementos-botón)

## Modificadores

Para que el panel pueda tener varios colores se usa un modificador:

Ejemplo: [2.1 Modificadores: panel con modificador](examples/bemExample.md#21-modificadores-panel-con-modificador)

A todas las clases se les ha añadido otra que se llama igual acabada en `--warning`: esa clase es el modificador. El modificador realmente se llama "warning", pero para saber que es un modificador y a qué bloque o elemento pertenece se separa con `--` (dos guiones) del nombre del bloque o elemento.

Reglas:

- En cada tag solo puede haber una clase de bloque o de elemento.
- Las clases de elemento siempre estarán en un tag que está dentro de otro tag de tipo bloque.
- Un elemento o un bloque puede tener más clases CSS siempre que sean de tipo modificador y sean modificadores del bloque o elemento al que pertenecen.

Esquema general del tema:

Ejemplo: [2.2 Modificadores: esquema general](examples/bemExample.md#22-modificadores-esquema-general)

## Prefijos y modificadores globales

Prefijos posibles de los bloques:

- **c-**: bloques que son componentes visuales, como paneles, botones, árboles, etc.
- **l-**: bloques de layout. Un layout solo se dedica a indicar cómo se colocan otros bloques dentro de él; sirve para organizar los divs dentro de la página. Un componente visual también dice cómo se organizan sus elementos, pero no se dedica en exclusiva a colocar cosas.

Entre los modificadores existe el **modificador global**, que empieza por **g--** (la letra g y dos guiones). Se puede usar con cualquier componente y se suele usar para márgenes, paddings, etc., de forma que no hay que repetir el mismo modificador en cada componente.

Ejemplo más complejo:

Ejemplo: [3.1 Prefijos y modificadores globales: ejemplo complejo](examples/bemExample.md#31-prefijos-y-modificadores-globales-ejemplo-complejo)

Bloques de tipo componente y sus elementos:

- c-body
- c-logo
- c-menu
  - `c-menu__item`
- c-form
- c-input
- c-boton
- c-social

Layouts:

- l-page
- l-horizontal

Modificadores de cada componente o elemento:

- `c-menu__item`
  - `c-menu__item--active`
  - `c-menu__item--disable`
- c-boton
  - c-boton--funcion-normal
  - c-boton--importancia-primaria

Modificadores globales:

- g--margin-4
- g--margin-bottom-6

## Mejorando BEM con SASS

El CSS del panel con su modificador `warning` sería así:

Ejemplo: [4.1 Mejorando BEM con SASS: CSS del panel](examples/bemExample.md#41-mejorando-bem-con-sass-css-del-panel)

Hay que repetir `c-panel` en cada clase. Con el selector padre `&` de SASS todo el bloque queda junto y el nombre del bloque se escribe una sola vez:

Ejemplo: [4.2 Mejorando BEM con SASS: SASS del panel](examples/bemExample.md#42-mejorando-bem-con-sass-sass-del-panel)

Consejo: un fichero SASS por bloque y dentro de él un único `.c-xxx { }` con todos sus elementos y modificadores anidados.

## Los peligros de BEM

### Nombrar el contenido

Cuando no sabes cómo llamar a algo, acabas poniéndole el nombre de lo que pone dentro y el componente queda atado a ese contenido. Ejemplo: el panel de control de una tienda, que muestra un número grande con un texto debajo. Lo fácil es llamarlo por lo que dice:

Ejemplo: [5.1 Los peligros de BEM: nombrar el contenido (c-ventas)](examples/bemExample.md#51-los-peligros-de-bem-nombrar-el-contenido-c-ventas)

Funciona hasta que cambia el contenido: ahora hay que mostrar los clientes nuevos con el mismo aspecto.

- Si reutilizas `c-ventas`, los nombres mienten: ni son ventas, ni son euros, ni es un mes.
- Si creas `c-clientes`, duplicas el mismo CSS con otro nombre.

Lo que hay en la pantalla no son unas ventas: es un dato, un valor grande con su etiqueta. Ese es el nombre del componente:

Ejemplo: [5.2 Los peligros de BEM: nombrar el componente (c-dato)](examples/bemExample.md#52-los-peligros-de-bem-nombrar-el-componente-c-dato)

Consejo: antes de dar por bueno un nombre, cambia mentalmente el texto por otro. Si la clase deja de tener sentido, está nombrando el contenido y no el componente.

### Dos elementos que son el mismo

Otro error es crear dos elementos para cosas que solo se diferencian en un detalle. Ejemplo: una ficha con el nombre y los apellidos de una persona, iguales salvo por el color:

Ejemplo: [5.3 Los peligros de BEM: dos elementos, HTML](examples/bemExample.md#53-los-peligros-de-bem-dos-elementos-html)

Ejemplo: [5.4 Los peligros de BEM: dos elementos, SASS](examples/bemExample.md#54-los-peligros-de-bem-dos-elementos-sass)

La fuente y el tamaño están repetidos: si cambia el tamaño hay que tocarlo en dos sitios y es fácil que acaben siendo distintos. En realidad es un solo elemento con un modificador que cambia únicamente el color, y todo lo demás se comparte:

Ejemplo: [5.5 Los peligros de BEM: un elemento con modificador, HTML](examples/bemExample.md#55-los-peligros-de-bem-un-elemento-con-modificador-html)

Ejemplo: [5.6 Los peligros de BEM: un elemento con modificador, SASS](examples/bemExample.md#56-los-peligros-de-bem-un-elemento-con-modificador-sass)

Consejo: si dos elementos comparten casi todo su CSS, son el mismo elemento con un modificador.

## Ejercicios

### Ejercicio 1.A

Crea un componente que tenga lo siguiente (la página muestra una imagen de referencia del artículo).

La imagen es `monitor.webp`: https://logongas.es/lib/exe/fetch.php?cache=&media=clase:daw:diw:monitor.webp

Los caracteres de la estrella y el camión son:

- ⭐
- 🚚

Solución oculta de la página (uso del componente):

Ejemplo: [6.1 Ejercicio 1.A: uso del componente](examples/bemExample.md#61-ejercicio-1a-uso-del-componente)

`articulo.ts`:

Ejemplo: [6.2 Ejercicio 1.A: articulo.ts](examples/bemExample.md#62-ejercicio-1a-articulots)

`articulo.html`:

Ejemplo: [6.3 Ejercicio 1.A: articulo.html](examples/bemExample.md#63-ejercicio-1a-articulohtml)

`articulo.scss`:

Ejemplo: [6.4 Ejercicio 1.A: articulo.scss](examples/bemExample.md#64-ejercicio-1a-articuloscss)

### Ejercicio 1.B

Modifica ahora el componente para que:

- Si los gastos de envío
  - Son 0€ se muestre "Entrega gratis." de color verde.
  - Si no, que no se muestre nada.
- Si la fecha de entrega es
  - Mañana, que muestre "Recíbelo mañana" en color verde.
  - Si no, mostrará "Recíbelo a partir del jueves 13 de noviembre" en color negro. (Obviamente hay que poner la fecha de entrega en letras.)
- Si no hay precio anterior, que no lo muestre.
- Si no hay otras opciones disponibles, que no muestre el texto.

La página incluye una imagen con el resultado esperado.

## Para Muebles Pérez

- Las clases BEM van en inglés (`c-product-card__price`, `c-product-card--featured`); los textos visibles de la interfaz, en español.
- Usa los prefijos `c-` (componente), `l-` (layout) y `g--` (global); una sola clase de bloque o elemento por etiqueta, con los modificadores que haga falta.
- Escribe cada bloque en un único SASS con `&__` y `&--`, y toma colores, espacios y tipografía de los tokens `--mp-sys-*`, nunca de valores sueltos como `#0056b8`.
- No escribas selectores sobre las clases `.mdc-*` de Angular Material: personaliza mediante el tema y los tokens. Nombra el componente, no su contenido, y fusiona elementos casi iguales en uno con modificador.
