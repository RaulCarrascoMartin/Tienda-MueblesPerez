# Sistema de diseño: Estructura de carpetas

Resumen del tema 19 del curso DIW (logongas.es): la arquitectura definitiva de `src/` y de la carpeta `styles` con SASS, con y sin Angular, y cómo encaja Angular Material.

Fuente: https://logongas.es/doku.php?id=clase:daw:diw:sistema-diseno-estructura-carpetas

## Idea general

Se unifica todo en la arquitectura que se usa en clase. Primero se ve un proyecto sin Angular y luego uno con Angular: la carpeta `styles` con el SASS es exactamente la misma en los dos, y con Angular Material y sin él. Todo va siempre en `src`.

## Proyecto sin Angular

En un proyecto de HTML, CSS y JavaScript sin Angular la estructura queda así:

Ejemplo: [1.1 Árbol sin Angular](examples/carpetas_estilosExample.md#11-árbol-sin-angular)

- Todo el SASS va en `src/styles` y lo carga `src/styles.scss`. La estructura es una adaptación de Sass Guidelines (https://sass-guidelin.es/es/#arquitectura), el patrón 7-1.
- Las carpetas llevan delante una `s` y un número. El número fija el orden. La `s` hace falta porque SASS usa el nombre de la carpeta como prefijo al hacer `@use`, y un nombre que empieza por número no es válido.
- Las seis carpetas se crean siempre, aunque alguna quede solo con su `_index.scss` vacío: así todos los proyectos tienen la misma estructura, con Angular o sin él y con Material o sin él.

## Las carpetas de styles

### s01_utilities

Las herramientas de SASS. Nada de esta carpeta genera CSS por sí solo.

- `_variables.scss`: variables de **SASS** del sistema: las listas y mapas `$colores`, `$font-sizes`, `$margins`, `$paddings`, `$breakpoints`... de los temas de Tokens y Globales.
- `_functions.scss`: funciones de SASS.
- `_mixins.scss`: mixins de SASS.
- `_index.scss`: los imports de cada fichero de esta carpeta.

Ejemplo: [2.1 Imports de s01_utilities](examples/carpetas_estilosExample.md#21-imports-de-s01_utilities)

### s02_vendor

El CSS de librerías de terceros y su configuración, cada librería en su subcarpeta.

- `_index.scss`: los imports de las librerías que generan CSS. Si no hay ninguna, queda vacío.

### s03_base

- `_system-tokens.scss`: el `:root` con los tokens de sistema (`--mlt-sys-*`), generados con bucles desde las variables de `_variables.scss`.
- `_reset.scss`: el reset que usemos.
- `_typography.scss`: para importar tipos de letra.
- `_index.scss`: los imports de cada fichero de esta carpeta.

Ejemplo: [2.2 Imports de s03_base](examples/carpetas_estilosExample.md#22-imports-de-s03_base)

### s04_components

- `_cada_uno_de_los_componentes.scss`: habrá un fichero por cada Bloque que sea de tipo Componente (`c-`) pero que **NO sea de Angular**. Por ejemplo `_c-boton.scss` o `_c-panel.scss`. Más información en los temas del curso sobre BEM, Tokens y SASS (`sistema-diseno-bem`, `sistema-diseno-tokens`, `sass`).
- `_index.scss`: los imports de cada fichero de esta carpeta.

Ejemplo: [2.3 Imports de s04_components](examples/carpetas_estilosExample.md#23-imports-de-s04_components)

### s05_layouts

- `_cada_uno_de_los_layouts.scss`: habrá un fichero por cada Bloque que sea de tipo Layout (`l-`) pero que **NO sea de Angular**. Por ejemplo `_l-flex.scss` o `_l-columns.scss`. Más información en el tema `sistema-diseno-layout`.
- `_index.scss`: los imports de cada fichero de esta carpeta.

Ejemplo: [2.4 Imports de s05_layouts](examples/carpetas_estilosExample.md#24-imports-de-s05_layouts)

### s06_global

- `_cada_uno_de_los_modificadores_globales.scss`: habrá un fichero por cada tipo de modificador que haya. Por ejemplo `_g-caja.scss`, `_g-color.scss`, `_g-espaciado.scss` o `_g-tipografia.scss`. Las versiones responsivas (`@tablet`, `@desktop`, `@fulldesktop`) van en el mismo fichero que la clase base, siempre **después** de las clases base (si van antes, gana la base y no hacen nada), generadas con el mapa `$breakpoints` de `s01_utilities/_variables.scss`. Más información en los temas `sistema-diseno-bem`, `sistema-diseno-globales` y `sass`.
- `_index.scss`: los imports de cada fichero de esta carpeta.

Ejemplo: [2.5 Imports de s06_global](examples/carpetas_estilosExample.md#25-imports-de-s06_global)

## styles.scss y uso de las utilidades

`src/styles.scss` carga las carpetas con `@use` en este orden, que es el del CSS final. `s01_utilities` no se carga porque no genera CSS.

Ejemplo: [3.1 Fichero styles.scss](examples/carpetas_estilosExample.md#31-fichero-stylesscss)

Dentro de cada fichero `.scss` que use algo de las utilidades (variables, funciones o mixins de SASS) se añade la referencia a las utilidades con la siguiente línea:

Ejemplo: [3.2 Uso de las utilidades](examples/carpetas_estilosExample.md#32-uso-de-las-utilidades)

Al crear el CSS/SASS hay que seguir las directrices de BEM (`sistema-diseno-bem`), Tokens (`sistema-diseno-tokens`) y Globales (`sistema-diseno-globales`).

## Compilar el SASS

- Instalar SASS en el proyecto:

Ejemplo: [4.1 Instalar SASS](examples/carpetas_estilosExample.md#41-instalar-sass)

- Compilar `src/styles.scss` en `src/styles.css`. Con `--watch` se vuelve a compilar cada vez que guardas un `.scss`. Los ficheros de `styles` no generan un CSS propio porque empiezan por `_` (ver SASS: Ficheros parciales):

Ejemplo: [4.2 Compilar con watch](examples/carpetas_estilosExample.md#42-compilar-con-watch)

- Enlazar en cada página solo el CSS generado. Las páginas van en `src`, junto al CSS:

Ejemplo: [4.3 Enlace al CSS generado](examples/carpetas_estilosExample.md#43-enlace-al-css-generado)

El navegador no entiende SASS: enlazar `styles.scss` no aplica ningún estilo. Y `src/styles.css` no se edita a mano, porque la siguiente compilación lo sobrescribe y se pierde lo que hayas cambiado.

## Proyecto con Angular

La parte de SASS es **exactamente la misma** que en el proyecto sin Angular: `src/styles.scss` y la carpeta `src/styles` con sus seis carpetas. Solo cambian dos cosas:

- **Aparece la carpeta `src/app`** con los componentes de Angular.
- **El CSS lo genera Angular automáticamente**: `ng serve` y `ng build` compilan `src/styles.scss` y lo meten en la página. No hay que instalar SASS, ni ejecutar `npx sass`, ni enlazar el CSS, y no existe `src/styles.css`.

Ejemplo: [5.1 Árbol con Angular](examples/carpetas_estilosExample.md#51-árbol-con-angular)

Qué va en cada carpeta de `app` y cómo se nombran los ficheros está en el tema `angular-estructura-carpetas`. Lo importante aquí: los componentes y layouts reutilizables van en `shared/ui` y lo específico de cada funcionalidad (sus páginas y los componentes que solo usa ella) en `features`.

Antes de empezar:

- Indicar a Angular que el proyecto es en español (tema `angular-material`, apartado "Establecer el idioma y moneda").
- Usar Angular Material (tema `angular-material`, apartado "Añadir Angular Material").

## Angular Material

Con Angular Material, en `s02_vendor` se añade su subcarpeta `material`, que es **la que decide el aspecto de la app**: no se hacen componentes, se personalizan los de Material.

Ejemplo: [6.1 Árbol de s02_vendor con Material](examples/carpetas_estilosExample.md#61-árbol-de-s02_vendor-con-material)

- `material/_sistema.scss`: el mapa `$sistema-material`, que cambia los colores, la tipografía, las esquinas y las sombras de Material por nuestros tokens `var(--mlt-sys-...)`. Lo aplica `styles.scss` con `mat.theme-overrides`.
- `material/_<componente>.scss`: uno por cada componente de Material que se usa, con su `mat.<componente>-overrides`. Cómo se hace, en el tema `angular-material-tokens` (Personalizando Material, Tokens).
- Los ficheros que genera `ng generate @angular/material:theme-color` (ver "Paletas de colores" en `angular-material-tokens`) también van en `material/`: a la pregunta de la carpeta se contesta `src/styles/s02_vendor/material/`. No se cargan: solo sirven para consultar los System Tokens.
- `_index.scss`: los imports de los ficheros de `material/`.

Ejemplo: [6.2 Imports de s02_vendor con Material](examples/carpetas_estilosExample.md#62-imports-de-s02_vendor-con-material)

- Las fuentes del texto y de los iconos las pone `ng add @angular/material` en `index.html`, no `s03_base/_typography.scss`.
- Bootstrap no va aquí: además del CSS trae JavaScript y ya está en `node_modules`, así que en Angular se añade en `angular.json` (ver "Usar Bootstrap en Angular" en `angular-material`).

`styles.scss` carga nuestras carpetas y aplica el tema de Material (ver "Temas" en `angular-material-tokens`). Justo después del tema, `mat.theme-overrides` con el mapa de `_sistema.scss` cambia los System Tokens de Material por los nuestros. Aquí `s01_utilities` sí se carga, como `u`, porque el tema usa sus variables:

Ejemplo: [6.3 Fichero styles.scss con Material](examples/carpetas_estilosExample.md#63-fichero-stylesscss-con-material)

- `mat.theme` obliga a darle una paleta, pero `mat.theme-overrides` reescribe después todos los colores con nuestros tokens, así que **esa paleta no se ve en ningún sitio**. Los colores se cambian en `s01_utilities/_variables.scss`.
- `ng add @angular/material` escribe su código al **principio** de `styles.scss`. Si ya estaban nuestros `@use`, se quedan detrás de las reglas `html` y `body` y el `ng build` falla con `@use rules must be written before any other rules`. Hay que subirlos arriba del todo.

## El SCSS de los componentes

Cada componente de Angular tiene su propio `.scss`, como `boton.scss`. Se escribe igual que un fichero de `s04_components`: con BEM, tokens y globales.

Si usa algo de `s01_utilities` (variables, funciones o mixins de SASS), se importa con `@use` como en `src/styles`, pero la ruta es más larga: desde la carpeta `boton` hay que subir cinco carpetas (`boton`, `componentes`, `ui`, `shared` y `app`) para llegar a `src`.

Ejemplo: [7.1 Uso de utilidades en el SCSS de un componente](examples/carpetas_estilosExample.md#71-uso-de-utilidades-en-el-scss-de-un-componente)

Un componente se hace **de una de las dos formas**, no de las dos:

- **Solo CSS**: el fichero `src/styles/s04_components/_c-boton.scss` con la clase `c-boton`. Se usa en el HTML con `<button class="c-boton">`.
- **Componente de Angular**: la carpeta `src/app/shared/ui/componentes/boton` con su `.ts`, `.html` y `.scss`. Se usa con `<button boton>`.

Lo mismo con los layouts: o el fichero `src/styles/s05_layouts/_l-flex.scss` o la carpeta `src/app/shared/ui/layout/flex`.

Más información en los temas `angular-creacion-componentes`, `angular-atributos-componentes`, `sistema-diseno-bem`, `sistema-diseno-tokens`, `sistema-diseno-globales`, `sass` y `sistema-diseno-layout`.

## Para Muebles Pérez

- El SASS vive en `src/styles/` con las carpetas `s01_utilities` a `s06_global`, cada una con `_index.scss` y `@forward`; los `@use` de `styles.scss` van siempre al principio. Coincide con `agents_wiki/frontend/arquitectura/estructura/styles.md`.
- Código en inglés, interfaz en español: la wiki del proyecto usa nombres en inglés (`_c-button.scss`, `_g-box.scss`, `_g-spacing.scss`, `shared/ui/components/`) donde el curso usa español (`_c-boton.scss`, `_g-caja.scss`, `_g-espaciado.scss`, `shared/ui/componentes/`, `paginas/`, `dialogos/`, `utilidades`, `familia-sans`). Se siguen los de la wiki.
- Los tokens propios son `--mp-sys-*` en lugar del `--mlt-sys-*` del curso, también en `var(--mp-sys-...)` dentro de `_sistema.scss`. Material se adapta solo desde `s02_vendor/material` con `mat.theme-overrides`, sin tocar las clases `.mdc-*` (ni `.mat-mdc-*`).
- Un componente o layout es CSS puro (`c-`, `l-`) o componente de Angular, nunca ambos; lo reutilizable en `shared/ui`, lo específico en `features/<funcionalidad>`. No se edita ningún `.css` generado (en Angular ni siquiera existe `styles.css`).
