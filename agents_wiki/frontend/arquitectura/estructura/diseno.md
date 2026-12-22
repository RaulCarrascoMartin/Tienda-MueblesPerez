# Estructura del frontend: diseño

Cómo se nombran y se escriben los estilos de los componentes. Las carpetas del SASS están en `styles.md`; los valores concretos del tema (paleta, usos, tipografía y escalas), en `tema.md`; el porqué y los ejemplos del curso, en `../estilos/`.

## Clases (BEM)
- Prefijos: `c-` para componentes, `l-` para layouts y `g--` para globales. Todo en inglés: `c-product-card__price`, `c-product-card--featured`.
- Una sola clase de bloque o de elemento por etiqueta, más los modificadores que hagan falta.
- Los elementos van dentro de su bloque, con `__` (`c-product-card__price`). Un elemento no tiene elementos: nunca `bloque__elemento__subelemento`; el subelemento es otro elemento del mismo bloque.
- Un modificador acompaña a la clase del bloque o del elemento al que modifica (`c-product-card__price c-product-card__price--featured`), nunca solo. Se separa con `--`.
- Cada bloque va en un único SASS, con `&__` y `&--`.
- Nombra el componente, no su contenido. Dos elementos casi iguales son uno solo con un modificador.
- Un `input()` con una unión de valores (`'normal' | 'alternative' | 'danger'`) se convierte en un modificador con el patrón `--<eje>-<valor>` (`c-button--variant-danger`). Un componente puede tener un `input()` por eje y llevar un modificador de cada uno (`c-button--importance-secondary c-button--variant-danger`).
- Los componentes de atributo sobre `<a>` o `<button>` usan `ViewEncapsulation.None`, solo con sus propias clases `c-`. Impórtalos siempre en `imports`: si faltan, no da error y el elemento se pinta sin estilos.

## Componentes Angular
- `input()` y `output()` van `readonly`. El input se lee con paréntesis: `color()`.
- Un atributo sin corchetes pasa texto literal; con corchetes, una expresión. Los números y los booleanos van siempre con corchetes: `[disabled]="true"`, no `disabled="true"`.
- Un enlace usa `[attr.href]="href() || null"` para que no salga `href=""`.
- Un `output()` no se llama `click`: choca con el evento nativo.
- Los datos que cambian van en `signal()` (`set`, `update`).
- Los pipes (`currency`, `date`) se añaden a `imports` del componente.
- El texto de un componente entra con `<ng-content>`.
- Un componente de atributo usa el selector `button[x], a[x]` y `host: { '[class]': 'clases()' }` con un `computed()` que devuelve las clases `c-`.

## Tokens
- Los tokens de sistema son `--mp-sys-*` (el curso usa `--mlt-sys-*`). Se generan con bucles en `s03_base/_system-tokens.scss` a partir de `s01_utilities/_variables.scss`.
- En un componente nunca van colores ni medidas sueltos: siempre un token de diseño `--<component>-*` que apunta a `var(--mp-sys-*)`.
- Un color que tiene rol se nombra por su rol, nunca por su gama: `--mp-sys-color-primary-8`, no `--mp-sys-color-sage-8`. Así, si cambia la gama del rol, no hay que tocar los componentes. `gray` y `white` no tienen rol y se nombran tal cual.
- Cada componente declara sus tokens de diseño `--<component>-*`, que apuntan a `--mp-sys-*`, y su estado privado `--<component>-privateState-*`.
- Los modificadores solo cambian el estado privado, nunca los tokens ni las propiedades CSS.
- Si no existe token de sistema para un valor (el peso de la fuente, la altura de línea), el token de diseño lleva el valor directamente (`--button-font-weight: 600`).
- Un token de diseño tiene un único valor. Cada variante tiene su propio token (`--button-color-normal`, `--button-color-danger`), no un token que cambia de valor.
- Las propiedades CSS del componente solo leen el estado privado y los tokens de diseño del propio componente; el `var(--mp-sys-*)` se escribe una sola vez, al declarar el token.
- `:hover` es un modificador más y solo cambia el estado privado. El modificador de función deja preparado `--x-privateState-color-hover` y el `:hover` lo copia en `--x-privateState-color`.
- Para personalizar un componente se redefinen sus tokens de diseño, nunca su estado privado.
- Los nombres de las variables CSS distinguen mayúsculas: `--x-privateState-color`, no `--x-privatestate-color`.

## Globales (`g--`)
- Se generan con SASS (`@for`, `@each` y el mapa `$breakpoints`), nunca a mano. Las clases responsivas van después de las base.
- Llevan `!important` y se ponen en el HTML. El nombre es `g--<propiedad>-N` (`g--font-size-4`). Las responsivas también llevan `!important`.
- Los breakpoints son `tablet` 600px, `desktop` 992px y `fulldesktop` 1440px, con los sufijos `@tablet`, `@desktop` y `@fulldesktop` (`g--font-size-4@desktop`).
- Las globales de color (`g--color-*`, `g--background-color-*` y `g--border-color-*`) no tienen versión responsiva: son miles de reglas y harían pasar el presupuesto del bundle inicial.

## Layouts (`l-`)
- Tienen dos niveles: el bloque y sus áreas (`l-split`, `l-split__area-left`).
- Solo cambian la posición y el tamaño. Los colores y las fuentes van en los componentes.
- Los huecos (`gap`) usan tokens `--mp-sys-*`.
- Un componente puede ser un área de un layout si se le añade la clase `__area`.
- Elige el layout por el problema: `l-flex` coloca en una dimensión (fila o columna) con flexbox; `l-grid` coloca en dos dimensiones con grid.
- Catálogo: `l-flex` (modificadores de dirección, `wrap`, alineación y reparto, y áreas `__area--grow<N>`), `l-grid` (modificadores `--1` a `--12` columnas, generados con `@for`, y áreas `__area--span<N>`) y `l-centered` (centra una sola área). Un elemento a cada extremo de la fila (`l-extremo` en el curso) se hace con `l-flex--justify-content-space-between`.
- Los layouts se pueden anidar: un área de un layout puede ser otro layout.
- El nombre de un área es `__area` o `__area-<nombre>` (`l-split__area-left`).

## Responsivo
- Mobile first: los estilos base son los del móvil y las `@media` solo usan `min-width`, con los `$breakpoints` (`tablet`, `desktop`, `fulldesktop`).
- El `index.html` lleva `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- Una tabla que no cabe se envuelve en un contenedor con `overflow-x: auto` (o la global `g--overflow-auto`), no se reorganiza.
- Las globales responsivas con sufijo `@tablet`, `@desktop` y `@fulldesktop` se generan en `s06_global` con `$breakpoints`.
- Cuando el cambio lo decide el código y no el CSS (como el menú lateral), se usa `BreakpointObserver` de `@angular/cdk/layout`.

## Pantallas
- La cabecera es fija en todas las pantallas y translúcida, con desenfoque detrás (`backdrop-filter`).
- El menú lateral solo está en las pantallas que lo usan. Donde está, es fijo e igual en todas.
- Cada pantalla tiene un solo `h1`, con su título.
- El diseño de cada pantalla, si se ha hecho con `/do-mockup`, está en `docs/output/<pantalla>/`. Si el HTML o las fotos no coinciden con el md, manda el md.

## Diálogos
- Un diálogo es un componente de contenido dentro de `mp-dialog`, más un servicio con `open()`. Los componentes inyectan ese servicio, nunca `MatDialog`.
- Las opciones van en inglés (`title`, `width?`, `maxWidth?`). `maxWidth` va en `vw`, nunca en `%`.
- La confirmación devuelve `Promise<boolean>` y solo `true` permite la acción destructiva (borrar un producto, cancelar un pedido). Los botones son «Cancelar» y el que ejecuta la acción, y son el botón propio `<button button>`, no `matButton`. Si la acción es destructiva, el segundo dice lo que hace («Borrar» por defecto, u otro texto como «Salir sin guardar», que en `mp-confirm-dialog` se da con `action`); si no lo es, dice «Aceptar». «Cancelar» lleva `importance="secondary"` y el otro `importance="primary"`, con `variant="danger"` cuando la acción es destructiva.
- Un clic fuera nunca cierra un diálogo: lo fija `mp-dialog` para todos, sin `disableClose` en los servicios ni `MAT_DIALOG_DEFAULT_OPTIONS` en `app.config.ts` (metería los diálogos de Material en el bundle inicial). Se cierran con la ×, con sus botones o con Escape. Un diálogo puede impedirlo mientras hay una operación en marcha (como un borrado): pone `[busy]` a `true` en `mp-dialog`, que bloquea la × y Escape, y deshabilita sus propios botones.
- El marco usa la clase `c-dialog`. De Material solo se cambia el contenedor, con `mat.dialog-overrides`.
- El primer argumento de `open()` es la configuración (`title`, `width?`, `maxWidth?`). Por defecto, `width` es `var(--mp-sys-layout-width-5)` (560px) y `maxWidth` es `92vw`.
- Todos los diálogos llevan `ariaLabel` con el título y `autoFocus: 'dialog'`. La confirmación usa además `role: 'alertdialog'`.
- El servicio de un diálogo informativo devuelve `MatDialogRef<Componente>`; el de confirmación, `Promise<boolean>`.
