# Sistema de diseño: Layout

Resumen del tema 18 del curso DIW (DAW): cómo se usan flex y grid en el sistema de diseño con bloques de layout de BEM (prefijo `l-`).

Fuente: https://logongas.es/doku.php?id=clase:daw:diw:sistema-diseno-layout

## Bloque de layout con flex

El padre es el bloque `l-flex` y cada hijo es un área `l-flex__area`. Un bloque de layout con flex sería así:

Ejemplo: [1.1 Bloque de layout con flex](examples/layoutExample.md#11-bloque-de-layout-con-flex)

Un área puede contener a su vez otro bloque de layout:

Ejemplo: [1.2 Bloque de layout con flex anidado](examples/layoutExample.md#12-bloque-de-layout-con-flex-anidado)

## Bloques de layout con grid

### Bloque de layout por columnas

Ejemplo de layout con BEM por columnas.

Ejemplo: [2.1 Bloque de layout por columnas](examples/layoutExample.md#21-bloque-de-layout-por-columnas)

### span

Para que un área ocupe dos columnas se usa el modificador `l-columns__area--span2` (ver `span` en el tema CSS: Flex y Grid).

Ejemplo: [2.2 span](examples/layoutExample.md#22-span)

## Reglas de layout

Para hacer una clase de layout hay que seguir estas reglas:

- Siempre con dos elementos: el `div` principal, al que llamaremos "padre", y los `div` hijos, que llamaremos "áreas" (para seguir la nomenclatura de grid).
- El CSS solo debe tener cosas para modificar la posición (y a veces el tamaño) de las áreas, pero no cambiar sus colores, fuentes, etc.
- Puede ser optativo poner en las áreas la clase del elemento si no tiene utilidad.
- Las clases CSS de los elementos que son área se llamarán `__area` o `__area-YYYY`.

Ejemplo: [3.1 Reglas de layout con extremo](examples/layoutExample.md#31-reglas-de-layout-con-extremo)

- En un área se podría poner un componente, ya que sus propiedades CSS no van a chocar.

Ejemplo: [3.2 Reglas de layout con un componente](examples/layoutExample.md#32-reglas-de-layout-con-un-componente)

## Mejorando el layout con SASS

Los bloques de layout con el selector padre `&`:

Ejemplo: [4.1 Mejorando el layout con SASS](examples/layoutExample.md#41-mejorando-el-layout-con-sass)

Y en `l-columns` los modificadores de 1 a 12 columnas se generan con un bucle en vez de escribirlos uno a uno:

Ejemplo: [4.2 Mejorando el layout con SASS en columnas](examples/layoutExample.md#42-mejorando-el-layout-con-sass-en-columnas)

## Ejercicios

### Ejercicio 1

Enunciado: crea los componentes que necesites para que funcione lo siguiente:

Ejemplo: [5.1 Ejercicio 1](examples/layoutExample.md#51-ejercicio-1)

## Para Muebles Pérez

- Los layouts son bloques `l-*` de dos niveles (padre y `__area`) que solo cambian posición y tamaño; los colores y las fuentes van en los componentes, no en el layout.
- Los nombres de clase, bloques y áreas van en inglés (por ejemplo `l-split`, `l-split__area-left`); los textos de la interfaz, en español.
- Escribe los layouts en SASS con `&` y `@for`, y usa los tokens `--mp-sys-*` para espacios y huecos (`gap`); no pongas valores sueltos.
- Un componente puede ser área de un layout añadiéndole la clase `__area`, pero no se toca ninguna clase `.mdc-*` de Material: se posiciona desde el contenedor `l-*`.
