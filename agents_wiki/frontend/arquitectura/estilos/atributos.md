# Angular: atributos de componentes (tema 12 DIW)

Cómo convertir un componente `<boton>` en un componente de atributo que se aplica sobre cualquier `<a>` o `<button>`, usando `host` y `ViewEncapsulation.None`.

Fuente: https://logongas.es/doku.php?id=clase:daw:diw:angular-atributos-componentes

## Punto de partida y problemas

El componente `<boton>` creado antes genera todo el HTML:

Ejemplo: [1.1 Punto de partida y problemas](examples/atributosExample.md#11-punto-de-partida-y-problemas)

Tiene dos problemas:

- No se puede elegir si genera un `<a>` o un `<button>`.
- No es tan personalizable, porque no se puede cambiar nada sin modificar el propio componente botón.

## Componente como atributo

Si el componente pasa a ser solo un atributo:

Ejemplo: [2.1 Componente como atributo (uso simple)](examples/atributosExample.md#21-componente-como-atributo-uso-simple)

Se gana toda la potencia del tag `<a>`, y se puede hacer lo siguiente sin modificar el componente `<boton>`:

Ejemplo: [2.2 Componente como atributo (con más atributos)](examples/atributosExample.md#22-componente-como-atributo-con-más-atributos)

Se pueden añadir todos los atributos de un `<a>` sin perder la funcionalidad de un `<boton>`. Ya no hace falta el `output()`: el `(click)` es el del propio `<a>`.

## El fichero boton.ts

Se empieza desde el principio del fichero `boton.ts` (resaltadas en el original las líneas 4, 5 y 7):

Ejemplo: [3.1 El fichero boton.ts](examples/atributosExample.md#31-el-fichero-botonts)

- El `selector` ahora es `button[boton], a[boton]`: el componente se aplica cuando un tag `<a>` o un `<button>` tiene el atributo `boton`.
- Ya no se usa `templateUrl` sino `template`, que indica la plantilla directamente en vez de referenciar un fichero; la plantilla es solo `'<ng-content></ng-content>'` y no hace falta un fichero para eso.
- En `encapsulation` se indica que los estilos ya no son privados al componente sino "públicos". Eso genera un problema que se explica en la sección ViewEncapsulation.

Nota importante: como con cualquier componente, hay que importar `Boton` en el `imports` del componente que lo usa. Pero ahora, si se olvida, **no hay ningún error**: para Angular `<a boton>` es un `<a>` normal con un atributo que no conoce, y se pinta como un enlace sin estilos. Con `<boton>` Angular avisaba de que la etiqueta no existía.

## Etiqueta Host

Lo que debe hacer realmente el componente es establecer el valor del atributo `class`, pero en el tag que ha escrito el usuario, el que está "fuera" en la página HTML. A ese tag se le llama **Host**.

Ejemplos:

- **Host** hace referencia a la etiqueta `<a>`:

Ejemplo: [4.1 Etiqueta Host: ejemplo con a](examples/atributosExample.md#41-etiqueta-host-ejemplo-con-a)

- **Host** hace referencia a la etiqueta `<button>`:

Ejemplo: [4.2 Etiqueta Host: ejemplo con button](examples/atributosExample.md#42-etiqueta-host-ejemplo-con-button)

## La propiedad host

Para que el componente modifique el atributo `class` del host se usa la propiedad `host` de `@Component` (https://angular.dev/guide/components/host-elements#binding-to-the-host-element). Líneas resaltadas en el original: 1, 8-10 y 15.

Ejemplo: [5.1 La propiedad host](examples/atributosExample.md#51-la-propiedad-host)

- `host`: lo que se pone en el host, escrito igual que en un HTML de Angular. `'[class]': 'clases()'` es como si el usuario hubiera escrito `[class]="clases()"` en su `<a>`.
- `computed()`: un signal calculado a partir de otros. Cada vez que cambia `funcion()`, Angular vuelve a calcular `clases()`. Se lee igual que los demás: `clases()`.

Las clases que ya tiene el host no se pierden: Angular añade las nuestras a las que haya escrito el usuario.

Ejemplo: [5.2 Clases del host: antes](examples/atributosExample.md#52-clases-del-host-antes)

queda en el navegador como:

Ejemplo: [5.3 Clases del host: resultado](examples/atributosExample.md#53-clases-del-host-resultado)

## ViewEncapsulation

Falta por explicar el valor de `encapsulation`, que depende del enumerado `ViewEncapsulation` (https://angular.dev/api/core/ViewEncapsulation). Línea resaltada en el original: 7.

Ejemplo: [6.1 ViewEncapsulation](examples/atributosExample.md#61-viewencapsulation)

El enumerado indica la visibilidad de los estilos CSS de un componente:

- `ViewEncapsulation.None`: los estilos del componente son visibles desde cualquier otra parte de la aplicación; es como hacer **los estilos CSS públicos**.
- `ViewEncapsulation.Emulated`: los estilos solo se ven en las etiquetas del propio `template` del componente; es como hacer **los estilos CSS privados**. Angular lo consigue añadiendo a cada etiqueta un atributo propio del componente. Es el valor por defecto.
- `ViewEncapsulation.ShadowDom`: igual que `Emulated` pero usando el API de Shadow DOM del navegador.

Por qué importa ahora y por qué se cambia a `ViewEncapsulation.None`: con `Emulated` (o `ShadowDom`) los estilos solo llegan a los tags de dentro de `template` y, escribiéndolos con el selector `:host(.c-boton--funcion-peligrosa)`, al propio host. Se podría hacer así, pero se hacen los estilos públicos con `None` porque es lo que hace Angular Material con sus botones y porque así las clases del botón son CSS normal, el mismo que se escribe fuera de Angular.

Nota importante: con `None` los estilos del botón llegan a toda la aplicación, así que sus clases tienen que seguir BEM (`clase:daw:diw:sistema-diseno-bem`): `c-boton` y `c-boton--funcion-normal`. Si el botón y el panel tuvieran los dos una clase `funcion--normal`, una pisaría a la otra.

## Estilos del botón

Los estilos del botón quedan así (`boton.scss`):

Ejemplo: [7.1 Estilos del botón](examples/atributosExample.md#71-estilos-del-botón)

## Ejercicios

La fuente de este tema no incluye ejercicios.

## Para Muebles Pérez

- Código en inglés (selector, clases, inputs como `variant`); interfaz en español en las plantillas.
- Los componentes de atributo sobre `<a>`/`<button>` usan `ViewEncapsulation.None` solo con clases BEM con prefijo propio (`c-...`), sin tocar clases `.mdc-*` de Material.
- El SASS de esos componentes usa tokens `--mp-sys-*` en vez de colores literales como los `#0056b8` del ejemplo.
- Importa siempre el componente en `imports`: con selector de atributo, olvidarlo no da error y el elemento se pinta sin estilos.
