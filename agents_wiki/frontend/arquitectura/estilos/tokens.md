# Sistema de diseño: Tokens

Resumen del tema 16 del curso DIW (logongas, CC BY-SA 4.0): cómo hacer un componente con tokens de sistema, tokens de diseño y estado privado, y cómo generar los tokens con SASS.

## Idea general

En el tema de BEM los componentes tenían los valores puestos directamente. Aquí se hace bien un componente con tokens, que es lo que hace Angular Material pero hecho por nosotros:

- Tokens de sistema: variables CSS globales que usan todos los componentes. Empiezan por `--mlt-sys-` (como `--mat-sys-` en Angular Material).
- Tokens de diseño: variables CSS públicas de cada componente, por ejemplo `--boton-color-peligrosa` (como `--mat-button-filled-container-color` en Angular Material). Su valor por defecto es un token de sistema.

Además, cada componente tiene un estado privado: variables que no son tokens sino CSS que necesita el componente para funcionar y que no le interesan al diseñador.

## Números mágicos

El estilo del botón del tema anterior (`boton.scss`):

Ejemplo: [1.1 Números mágicos](examples/tokensExample.md#11-números-mágicos)

Tiene muchos números mágicos, es decir, números puestos directamente. Para evitarlos se usan variables CSS: los tokens.

## Tokens de sistema

Son variables CSS globales con todos los valores que se pueden usar: colores, fuentes, tamaños, márgenes, etc. Así se limitan las opciones a una serie de valores. El prefijo `mlt` es de Mislata, igual que `mat` es de Angular Material; `sys` indica que se usan en todo el sistema porque afectan a todos los componentes:

- `--mlt-sys-color-alternativo-5`: en el framework de clase en Mislata.
- `--mat-sys-secondary`: en Angular Material.

Los colores son los de Tailwind 4 del tono 900 al 100, y se pasan a tokens en dos grupos:

- Colores (`--mlt-sys-color-azul-*`, `-rojo-*`, `-gris-*`...): con el nombre de cómo son. Son los que tienen el valor.
- Colores semánticos (`--mlt-sys-color-principal-*`, `-alternativo-*` y `-peligroso-*`): con el nombre de para qué se usan. No tienen valor propio: cada tono apunta al mismo tono de una gama de colores.

Ejemplo: [2.1 Tokens de sistema](examples/tokensExample.md#21-tokens-de-sistema)

Valores de las gamas (tonos 1 a 9):

- gris: #171717, #262626, #404040, #525252, #737373, #A1A1A1, #D4D4D4, #E5E5E5, #F5F5F5
- blanco: #EBEBEB, #EDEDED, #F0F0F0, #F2F2F2, #F5F5F5, #F7F7F7, #FAFAFA, #FCFCFC, #FFFFFF
- rojo: #82181A, #9F0712, #C10007, #E7000B, #FB2C36, #FF6467, #FFA2A2, #FFC9C9, #FFE2E2
- naranja: #7E2A0C, #9F2D00, #CA3500, #F54900, #FF6900, #FF8904, #FFB86A, #FFD6A7, #FFEDD4
- verde: #0D542B, #016630, #008236, #00A63E, #00C950, #05DF72, #7BF1A8, #B9F8CF, #DCFCE7
- azul: #1C398E, #193CB8, #1447E6, #155DFC, #2B7FFF, #51A2FF, #8EC5FF, #BEDBFF, #DBEAFE
- amarillo: #733E0A, #894B00, #A65F00, #D08700, #F0B100, #FDC700, #FFDF20, #FFF085, #FEF9C2

Esas variables se usan siempre en vez de poner números directamente. Y para los colores, los componentes usan los semánticos: el botón es `principal`, no `azul`. Así, si mañana el principal es verde, se cambian las 9 líneas de `principal` para que apunten a `verde` y cambian todos los componentes. El botón, ya con el nombre BEM del bloque (`c-boton`):

Ejemplo: [2.2 Botón con tokens de sistema](examples/tokensExample.md#22-botón-con-tokens-de-sistema)

## Tokens de diseño

En vez de usar los tokens de sistema directamente en las propiedades, el botón crea sus propias variables públicas y las propiedades usan esas. Así, todo lo que se puede cambiar está junto al principio:

Ejemplo: [3.1 Tokens de diseño del botón](examples/tokensExample.md#31-tokens-de-diseño-del-botón)

Esas variables `--boton-*` son los tokens de diseño: las decisiones del diseñador sobre el componente (de qué color es, qué fuente, qué tamaño, cuánto se redondea...). Cada token tiene un único valor, que por defecto es un token de sistema.

Para cambiar el botón no se toca su CSS: se redefinen sus tokens. Por ejemplo, para que los botones de un aviso de borrado sean rojos:

Ejemplo: [3.2 Redefinir un token de diseño](examples/tokensExample.md#32-redefinir-un-token-de-diseño)

Este botón no necesita nada más porque solo se dibuja de una forma: cada propiedad usa directamente su token. Eso cambia en cuanto el botón tiene modificadores.

## Añadiendo la función y la importancia

El botón tiene dos grupos de modificadores: la función (`c-boton--funcion-normal`, `-alternativa` y `-peligrosa`), que elige el color, y la importancia (`c-boton--importancia-primaria`, `-secundaria` y `-terciaria`), que decide si el color va en el fondo, en el borde o en el texto. El botón ya no se dibuja de una sola forma, así que además de más tokens de diseño aparece el estado privado.

Ejemplo: [4.1 Función e importancia](examples/tokensExample.md#41-función-e-importancia)

`--boton-color` se parte en un token por función (`--boton-color-normal`, `-alternativa` y `-peligrosa`): un token tiene un único valor, así que si hay tres colores hay tres tokens. Y `--boton-color-texto` pasa a ser `--boton-color-texto-primaria`, porque solo la primaria pinta el texto de blanco.

Dentro del botón hay ahora dos tipos de variables:

- Tokens de diseño (`--boton-*`): las decisiones del diseñador. Cada token tiene un único valor, que por defecto es un token de sistema.
- Estado privado (`--boton-privateState-*`): guarda cómo está el botón ahora mismo (qué color le toca y qué color va en el fondo, el borde y el texto). No son tokens sino algo informático: el CSS que hace falta para implementar el botón y que al diseñador no le interesa.

Para saber si una variable es un token o es estado: si su valor depende del modificador que lleve el botón, es estado. `--boton-color-peligrosa` vale siempre rojo; `--boton-privateState-color` vale el color que le toque según su función. No todo el estado lo usa una propiedad: `--boton-privateState-color` lo usan el fondo, el borde y el texto para no repetir el color en cada uno, y sigue siendo estado porque su valor depende del modificador.

Por eso los modificadores solo cambian el estado, nunca los tokens:

- Función: elige qué token de color se usa. `c-boton--funcion-peligrosa` pone en `--boton-privateState-color` el token `--boton-color-peligrosa`.
- Importancia: decide dónde va ese color: en la primaria el fondo y el borde, en la secundaria el borde y el texto, y en la terciaria solo el texto. La secundaria y la terciaria tienen el fondo `transparent`, así que quedan bien sobre cualquier fondo. En la terciaria el borde también es `transparent`: está para que el botón no cambie de tamaño, pero no se ve. Eso es un truco de CSS, no una decisión de diseño.

`transparent` no es un token: es una palabra clave de CSS y no hay nada que el diseñador pueda elegir.

|                      | Token de diseño                           | Estado privado                    |
|----------------------|-------------------------------------------|-----------------------------------|
| Qué guarda           | Una decisión del diseñador                | Cómo está el botón ahora          |
| Nombre               | `--boton-*`                               | `--boton-privateState-*`          |
| Su valor             | Uno solo, por defecto un token de sistema | Depende de los modificadores      |
| Quién lo cambia      | El diseñador o quien personaliza el botón | Solo los modificadores del botón  |
| Ejemplo              | `--boton-color-peligrosa`                 | `--boton-privateState-background-color` |

Avisos del curso:

- Para que los botones peligrosos sean de otro rojo se cambia el token `--boton-color-peligrosa`, nunca el estado. Si en un botón secundario redefines `--boton-privateState-background-color`, pintas de rojo el fondo que debía ser transparente y el borde y el texto se quedan como estaban.
- Los nombres de las variables CSS distinguen mayúsculas de minúsculas: `--boton-privatestate-text-color` es otra variable y el botón no funcionaría.

## Añadiendo el tamaño

Botones de tres tamaños, con los modificadores `c-boton--size-s`, `c-boton--size-m` y `c-boton--size-l`. El tamaño cambia el `font-size` y el `padding`, así que hay más tokens de diseño, más estado privado y un modificador nuevo (se muestran solo las partes que cambian respecto al bloque anterior):

Ejemplo: [5.1 Tamaño](examples/tokensExample.md#51-tamaño)

Lo que ha cambiado:

- Tokens de diseño: `--boton-font-size` y `--boton-padding` pasan a ser un token por tamaño (`--boton-font-size-s`, `-m`, `-l` y lo mismo con el padding).
- Estado privado: `--boton-privateState-font-size` y `--boton-privateState-padding` guardan el tamaño que le toca al botón ahora. Por defecto es el `m`.
- Propiedades CSS: `font-size` y `padding` ya no usan el token directamente sino el estado.
- Modificador `--size-*`: como los de función e importancia, solo cambia el estado.

El tamaño no toca las variables de la función ni de la importancia, por eso se combina con ellas: un botón puede ser peligroso, secundario y pequeño a la vez. Cada nuevo modificador es un grupo más de estado privado.

Aviso del curso: si en `.c-boton--size-l` pones directamente `font-size: var(--boton-font-size-l)`, funciona, pero el botón ya no sigue la regla de que las propiedades CSS solo usan el estado y los tokens. Los modificadores siempre cambian el estado, nunca las propiedades CSS.

## Padding vertical y horizontal

El padding vertical y el horizontal no tienen por qué ser iguales, así que cada tamaño necesita dos paddings: más tokens de diseño y más estado privado, pero ningún modificador nuevo.

Ejemplo: [6.1 Padding vertical y horizontal](examples/tokensExample.md#61-padding-vertical-y-horizontal)

Lo que ha cambiado:

- Tokens de diseño: cada `--boton-padding-*` se parte en dos, `--boton-padding-vertical-*` y `--boton-padding-horizontal-*`. Con tres tamaños son seis tokens.
- Estado privado: `--boton-privateState-padding` se parte en `--boton-privateState-padding-vertical` y `--boton-privateState-padding-horizontal`.
- Propiedades CSS: `padding` recibe los dos valores: el primero es el vertical y el segundo el horizontal.
- Modificadores `--size-*`: siguen siendo los mismos, solo que ahora ponen dos variables de padding en vez de una.

El HTML no cambia: el componente crece por dentro sin que se entere quien lo usa.

## Oscurecer al pasar el ratón

Al pasar el ratón el color se oscurece: se elige de la paleta, el tono 4 de la misma gama en vez del 5. No hacen falta tokens de sistema nuevos, porque los tonos oscuros ya están en el sistema. En el botón:

- Tokens de diseño `--boton-color-normal-hover`, `--boton-color-alternativa-hover` y `--boton-color-peligrosa-hover`: el color de cada función con el ratón encima. Uno por función, y por defecto el tono 4 de su color semántico.
- Estado privado `--boton-privateState-color-hover`: el color con el ratón encima que le toca al botón según su función. Lo pone el modificador de función, junto a `--boton-privateState-color`.
- `:hover`: funciona como un modificador más que pone el navegador: solo cambia el estado. Pone en `--boton-privateState-color` el color de hover, y el fondo, el borde y el texto cambian solos porque ya lo usan.

Ejemplo: [7.1 Oscurecer al pasar el ratón](examples/tokensExample.md#71-oscurecer-al-pasar-el-ratón)

La importancia no cambia: el fondo, el borde y el texto siguen usando `--boton-privateState-color`. El texto blanco de la primaria no se oscurece porque usa el token `--boton-color-texto-primaria`; en la secundaria y la terciaria sí se oscurecen el texto y el borde.

Aviso del curso: en el `:hover` no se puede poner directamente `--boton-privateState-color: var(--boton-color-normal-hover)`: con el ratón encima todos los botones pasarían al color normal, también los peligrosos. El `:hover` no sabe qué función tiene el botón; por eso el modificador de función deja preparado en el estado privado el color de hover que le toca.

## Comparación con Angular Material

Nuestro sistema es una versión sencilla de lo que hace Angular Material:

| | Angular Material | Nuestro sistema |
|---|---|---|
| Token de sistema | `--mat-sys-primary` | `--mlt-sys-color-principal-5` |
| Token de diseño | `--mat-button-filled-container-color` | `--boton-color-normal` |
| El token de diseño toma el valor de un token de sistema | `var(--mat-button-filled-container-color, var(--mat-sys-primary))` | `--boton-color-normal: var(--mlt-sys-color-principal-5)` |
| Cambiar un componente | mixin `mat.button-overrides(...)` | redefinir sus tokens de diseño `--boton-*` (nunca el `privateState`) |
| Cambiar todo el sistema | el tema (`mat.theme`) | cambiar las variables de SASS que generan las `--mlt-sys-*` |
| Variantes del componente | `matButton="filled"`, `"outlined"`, `"text"` | modificadores `--importancia-primaria`, `-secundaria`, `-terciaria` |

## Mejorando los tokens con SASS

### Tokens de sistema

Escribir a mano todos los tokens de sistema es largo y es fácil equivocarse. Con SASS se guardan los valores en listas y mapas y los tokens se generan con bucles. Así, para cambiar el sistema solo hay que cambiar las variables de SASS. Los semánticos se generan con un segundo bucle que hace que cada uno apunte a su gama. Para que el principal sea verde basta con cambiar `azul` por `verde` en `$colores-semanticos`.

Ejemplo: [8.1 Tokens de sistema con SASS](examples/tokensExample.md#81-tokens-de-sistema-con-sass)

Se transforma en el mismo `:root` de la sección "Tokens de sistema" (colores, semánticos, fuentes, tamaños de fuente, paddings, radios y anchos). Los márgenes, que no usa el botón, se generan igual que los paddings.

### Tokens de diseño

El botón con sus modificadores, con el selector padre `&`:

Ejemplo: [8.2 Tokens de diseño con SASS](examples/tokensExample.md#82-tokens-de-diseño-con-sass)

## Referencias

Sistemas de diseño y artículos que enlaza la página:

- Las capas de un sistema de tokens: Adobe Spectrum (design tokens; cadena `blue-900` → `accent-color-900` → `accent-content-color-default`), Material 3 (tokens de referencia, de sistema y de componente), Rangle (cómo organizar las capas) y DNB Eufemia (semánticos como significados compartidos que se adaptan a cada tema).
- Cómo se nombran los tokens: Atlassian (nombre en tres partes: fundamento, propiedad y modificador; elegir el token por su significado y no por su color) y Atlassian Color (rol, énfasis y estado, como `color.background.brand.bold` o `color.text.inverse`).
- Cuándo crear un token semántico y cuándo uno de componente: HackerNoon (semántico cuando el mismo rol aparece en unos tres sitios, nombrado por el rol, no por la pantalla), Wikimedia Codex (tokens de componente solo en casos excepcionales), Design Systems Collective (el radio de los diálogos), UX Design Bootcamp (el fondo de las tarjetas) y Esri Calcite (combinar semánticos y de componente).
- Tokens de sistemas reales: Atlassian (lista completa), GitHub Primer (funcionales `fgColor-*`, `bgColor-*`, `borderColor-*` y de componente `button-*`, `control-*`; primitivas de tipografía, espaciado y tamaño), Material 3 (roles de color como `primary`, `on-primary`, `surface`, `error-container`; capas de opacidad de los estados) y Shopify Polaris (`bg-surface`, `text-secondary`...).

## Ejercicios

### Ejercicio 1

Los paddings y los márgenes van de 4 en 4, así que no hace falta escribirlos en una lista: se pueden calcular. Dadas las variables:

Ejemplo: [9.1 Ejercicio 1: variables de SASS](examples/tokensExample.md#91-ejercicio-1-variables-de-sass)

Genera con un `@for` los tokens de sistema de paddings y márgenes sin escribir ninguna lista. Empiezan en 0:

Ejemplo: [9.2 Ejercicio 1: tokens esperados](examples/tokensExample.md#92-ejercicio-1-tokens-esperados)

Cambia `$paso` a `5px` y comprueba que cambian todos los paddings y márgenes, y con ellos el botón.

### Ejercicio 2

Al pulsar el botón (`:active`) se tiene que oscurecer más que con el ratón encima: con el tono 3 del color de su función.

- Di qué tokens de sistema, tokens de diseño y estados privados hacen falta, y cuáles de ellos son nuevos.
- Añádelo al botón en SASS sin tocar sus propiedades CSS ni los modificadores que ya tiene.

Comprueba en el navegador que el botón se oscurece un poco al pasar el ratón y más al pulsarlo, en las tres importancias.

### Ejercicio 3

Junta en un único fichero SASS todas las variables de SASS del sistema (colores, tamaños de fuente, márgenes, paddings, fuentes, border-radius y anchos) y genera con él todo el `:root` de los tokens de sistema del tema.

Haz ahora que el color principal sea el verde cambiando solo `$colores-semanticos` y comprueba que el botón cambia de color sin tocar su CSS.

### Ejercicio 4

Haz en SASS el componente `c-panel` con tokens de diseño y estado privado, igual que el botón, para que se puedan hacer 3 paneles (el enunciado incluye una imagen de ejemplo):

- Los tokens de diseño se llaman `--panel-*` y su valor por defecto es un token de sistema.
- El color lo elige la función, con los modificadores `c-panel--funcion-normal`, `c-panel--funcion-alternativa` y `c-panel--funcion-peligrosa`.
- Los elementos `c-panel__titulo` y `c-panel__contenido` no llevan modificadores: el color les llega por el estado privado del bloque.

Crea una página HTML con los 3 paneles y comprueba que, al cambiar el color principal por el verde del ejercicio 3, el panel normal también cambia sin tocar su CSS.

## Para Muebles Pérez

- Los tokens de sistema son `--mp-sys-*` (no `--mlt-sys-*`) y se generan con bucles SASS en `s03_base/_system-tokens.scss` a partir de las variables de `s01_utilities/_variables.scss`; los colores se cambian solo en `_variables.scss` y nunca se escriben números mágicos en un componente.
- Cada componente declara sus tokens de diseño (`--<component>-*`) apuntando a `--mp-sys-*` y su estado privado (`--<component>-privateState-*`); los modificadores solo cambian el estado, nunca los tokens ni las propiedades CSS. Un componente es solo CSS (`s04_components/_c-<name>.scss`) o un componente Angular, nunca los dos.
- No se tocan las clases `.mdc-*` ni `.mat-mdc-*` de Angular Material: se personaliza con los `mat.<component>-overrides` de `s02_vendor/material/` (que cargan los tokens `--mat-sys-*` y `--mat-<component>-*`) o con clases propias.
- El código (clases, variables, tokens, modificadores) va en inglés (`--mp-sys-color-primary-5`, `.c-button--size-l`, `--button-privateState-color`); los textos de la interfaz, en español.
