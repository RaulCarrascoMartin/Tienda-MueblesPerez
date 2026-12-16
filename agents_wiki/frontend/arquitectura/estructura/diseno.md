# Estructura del frontend: diseño

Cómo se nombran y se escriben los estilos de los componentes. Las carpetas del SASS están en `styles.md`; los valores concretos del tema (paleta, usos, tipografía y escalas), en `tema.md`; el porqué y los ejemplos del curso, en `../estilos/`.

## Clases (BEM)
- Prefijos: `c-` para componentes, `l-` para layouts y `g--` para globales. Todo en inglés: `c-product-card__price`, `c-product-card--featured`.
- Una sola clase de bloque o de elemento por etiqueta, más los modificadores que hagan falta.
- Cada bloque va en un único SASS, con `&__` y `&--`.
- Nombra el componente, no su contenido. Dos elementos casi iguales son uno solo con un modificador.
- Un `input()` con una unión de valores (`'normal' | 'alternative' | 'danger'`) se convierte en un modificador (`c-button--variant-danger`).
- Los componentes de atributo sobre `<a>` o `<button>` usan `ViewEncapsulation.None`, solo con sus propias clases `c-`. Impórtalos siempre en `imports`: si faltan, no da error y el elemento se pinta sin estilos.

## Tokens
- Los tokens de sistema son `--mp-sys-*` (el curso usa `--mlt-sys-*`). Se generan con bucles en `s03_base/_system-tokens.scss` a partir de `s01_utilities/_variables.scss`.
- En un componente nunca van colores ni medidas sueltos: siempre `var(--mp-sys-*)`.
- Un color que tiene rol se nombra por su rol, nunca por su gama: `--mp-sys-color-primary-8`, no `--mp-sys-color-sage-8`. Así, si cambia la gama del rol, no hay que tocar los componentes. `gray` y `white` no tienen rol y se nombran tal cual.
- Cada componente declara sus tokens de diseño `--<component>-*`, que apuntan a `--mp-sys-*`, y su estado privado `--<component>-privateState-*`.
- Los modificadores solo cambian el estado privado, nunca los tokens ni las propiedades CSS.

## Globales (`g--`)
- Se generan con SASS (`@for`, `@each` y el mapa `$breakpoints`), nunca a mano. Las clases responsivas van después de las base.
- Llevan `!important` y se ponen en el HTML: `g--font-size-4`.

## Layouts (`l-`)
- Tienen dos niveles: el bloque y sus áreas (`l-split`, `l-split__area-left`).
- Solo cambian la posición y el tamaño. Los colores y las fuentes van en los componentes.
- Los huecos (`gap`) usan tokens `--mp-sys-*`.
- Un componente puede ser un área de un layout si se le añade la clase `__area`.

## Pantallas
- La cabecera es fija en todas las pantallas y translúcida, con desenfoque detrás (`backdrop-filter`).
- El menú lateral solo está en las pantallas que lo usan. Donde está, es fijo e igual en todas.
- Cada pantalla tiene un solo `h1`, con su título.
- El diseño de cada pantalla, si se ha hecho con `/do-mockup`, está en `docs/output/<pantalla>/`. Si el HTML o las fotos no coinciden con el md, manda el md.

## Diálogos
- Un diálogo es un componente de contenido dentro de `mp-dialog`, más un servicio con `open()`. Los componentes inyectan ese servicio, nunca `MatDialog`.
- Las opciones van en inglés (`title`, `width?`, `maxWidth?`). `maxWidth` va en `vw`, nunca en `%`.
- La confirmación devuelve `Promise<boolean>` y solo `true` permite la acción destructiva (borrar un producto, cancelar un pedido). Los botones dicen «Cancelar» y «Aceptar».
- El marco usa la clase `c-dialog`. De Material solo se cambia el contenedor, con `mat.dialog-overrides`.
