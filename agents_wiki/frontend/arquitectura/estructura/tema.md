# Estructura del frontend: valores del tema

Los valores concretos del tema de Muebles Pérez: la paleta, para qué se usa cada color, la
tipografía y las escalas de medidas. Cómo se nombran y se estructuran los estilos está en
`diseno.md` y `styles.md`; aquí solo los valores. Las escalas viven en
`s01_utilities/_variables.scss` y se generan como tokens `--mp-sys-*` en
`s03_base/_system-tokens.scss` (ver `styles.md`). La maqueta de referencia del panel está
en `docs/panel-provincias.html`.

## Paleta

Ocho gamas de color, cada una con 9 tonos del 1 (más oscuro) al 9 (más claro):
`gray`, `white`, `sage`, `cream`, `red`, `amber`, `green`, `blue`.

Colores semánticos, con el nombre de para qué se usan:

| Semántico | Gama |
|---|---|
| `primary` | `sage` |
| `alternative` | `cream` |
| `danger` | `red` |
| `success` | `green` |
| `warning` | `amber` |
| `info` | `blue` |

Los errores usan la gama de `danger`. `success`, `warning` e `info` son una ampliación
propia sobre lo que pide el profesor (ver ADR).

## Usos

- Fondo de página: `white-3`.
- Tarjetas y cabecera: fondo `white-8` (no blanco puro), con borde de 1px en
  `gray-7` y sombra en la posición 2. En la cabecera, el fondo va al 80 % y con desenfoque detrás.
  La tabla (`mp-table`) no lleva fondo, borde ni sombra propios: va pegada al panel que la
  contiene y hereda los suyos.
- Paneles (`mp-panel`): mismo tratamiento que las tarjetas (fondo `white-8`, borde de 1px en
  `gray-7`, sombra en la posición 2, radio en la posición 4, 6px). El texto del pie, en `gray-4` y 14px
  (posición 2). El contenido del panel va sin relleno, para que la tabla quede pegada a él.
- Pie de página de la tienda: banda con fondo `primary-1` y texto `alternative-9`.
- Campos de formulario: fondo transparente, borde de 1px en `gray-5` (no `gray-7`: el
  borde de un campo es más oscuro que el de una tarjeta).
- Menú desplegable (`mat-menu`): fondo `white-8`, con borde de 1px en `gray-7` y sombra en la posición 3.
- Cabecera de la tabla: fondo `alternative-9`, texto en mayúsculas, 12px (posición 1), negrita y
  `gray-4`, con separación entre letras en la posición 1 (0.12em).
- Filas de grupo de la tabla (`mp-table` con `groups`, como la comunidad autónoma): fondo
  `primary-9` (token `--table-group-background-color`), para separarlas de sus filas. La línea
  inferior de las filas es `gray-8`; solo la de la última fila de un grupo, justo antes del
  siguiente, es `gray-7`.
- Texto principal: `gray-1`. Texto secundario: `gray-4`. Placeholder: `gray-5`.
- Botones, dos ejes. La importancia decide la forma: primaria (rellena), secundaria (fondo
  transparente y borde de 1px) y terciaria (sin borde ni fondo). La función decide el color:
  normal, alternativa y peligrosa.
- Importancia primaria: función normal, fondo `primary-3` (no `primary-5`, demasiado claro para
  texto blanco), texto blanco, hover `primary-2`; función alternativa, fondo `alternative-8`, sin
  borde, texto `gray-1`, hover `alternative-7`; función peligrosa, fondo `danger-3`, texto blanco,
  hover `danger-2`.
- Importancia secundaria y terciaria: el texto y el borde (solo en la secundaria) llevan el color
  de la función (normal `primary-3`, alternativa `gray-1` con borde `alternative-6`, peligrosa
  `danger-3`), y el hover rellena el fondo con el tono 9 de la gama de la función (`primary-9`,
  `alternative-9`, `danger-9`).
- Botones deshabilitados: fondo `gray-8` y texto `gray-6`, sin cambio al pasar el ratón.
- Enlaces: `primary-3`, hover `primary-2`.
- Menú lateral, elemento activo: fondo `primary-8`, texto `primary-1` en negrita, hover `primary-7`.
- Menú lateral, opción deshabilitada: texto `gray-6`, sin fondo ni cambio al pasar el ratón.
- Menú lateral, opciones que se pueden pulsar: hover `alternative-8`, un tono más oscuro que el
  fondo `white-3` del menú.
- Hover de las filas de tabla que se pueden pulsar: `alternative-9`. Las filas que no se pueden
  pulsar no cambian al pasar el ratón.
- Regla general: el hover es un tono más oscuro de la misma gama; si el componente no
  tiene gama propia, usa `alternative-9`. Excepciones: las opciones del menú lateral usan
  `alternative-8` (un tono más oscuro que el fondo `white-3` del menú), y las categorías de
  la cabecera de la tienda marcan el hover con una línea inferior `alternative-6`, y la
  activa con una `primary-3`.
- Cabecera, avatar del usuario: fondo `alternative-8`, borde de 1px en `alternative-6`, radio en la
  posición 4 (6px), texto en negrita y `gray-2`. Botón de usuario: hover `alternative-9` y
  radio en la posición 4 (6px).
- Zona de contenido del panel (`main-layout`): relleno de 28px (posición 7 de
  `$paddings`) arriba y 40px (posición 10, la más alta de la escala) a los lados y abajo.
- El menú lateral (`mat-sidenav`) va sin esquinas redondeadas.
- Hover de los enlaces del menú lateral: fondo del propio enlace (`alternative-8`, radio en la
  posición 4), no la capa de hover de Material (a opacidad 0): así el texto queda delante.
  Los enlaces miden 40px de alto (posición 11 de `$widths`), no los 48px por defecto de
  `mat-list-item`.

## Estados

Siempre con icono y texto, nunca solo con color.

**De una pantalla o un listado** (`mp-state-message`): fondo neutro, el del panel donde están.
El error lleva el icono en `danger-4`, el título en `danger-2`, el mensaje en `gray-4` y una
línea superior en `gray-8`. Cargando, vacío y sin resultados llevan el texto en `gray-4`, con
el spinner en `primary-3` o el icono en `gray-6`.

**Avisos pequeños** (como el de un campo), para cuando se construyan: de momento no existen en
el código. El texto va en el tono 2 de su gama.

| Estado | Fondo | Borde | Texto |
|---|---|---|---|
| Error | `danger-9` | `danger-4` | `danger-2` |
| Éxito | `success-9` | `success-4` | `success-2` |
| Aviso | `warning-9` | `warning-5` | `warning-2` |
| Información | `info-9` | `info-4` | `info-2` |

## Tipografía

- `Cormorant Infant` (gama `serif`): solo en títulos de 24px o más (`h1`, `h2`, `h3`), en los
  nombres de grupo de una tabla y en el logo, en peso 600, mayúsculas y 24px o más. Nunca en
  precios, botones ni formularios. `h1` en peso 500; `h2` y `h3` en peso 600. Los nombres de
  grupo de una tabla (`mp-table` con `groups`) van en 24px (posición 6) y peso 500: no son
  títulos `h2` ni `h3`, sino la cabecera de un grupo dentro de la tabla. El logo de la
  cabecera del panel va en 24px y
  con separación entre letras en la posición 2 (0.16em).
- `Mulish` (gama `sans-serif`): el resto del texto y de la interfaz (cuerpo, botones,
  formularios).
- Escala de tamaños, de la posición 1 a la 10: `12px, 14px, 16px, 18px, 20px, 24px, 30px,
  36px, 48px, 64px`. El cuerpo usa la posición 3 (16px); `h3`, la 6 (24px); `h2`, la 8
  (36px); `h1`, la 9 (48px). Son los tamaños por
  defecto: un componente puede poner a su título otra posición de la 6 a la 10. El título de
  una pantalla del panel usa siempre la 8 (36px), y el que va sobre una banda en la tienda,
  la 10 (64px; en móvil, la 9).

## Radios, anchos de borde y separación entre letras

- `$border-radius`, de la posición 1 a la 7: `0px, 2px, 4px, 6px, 8px, 12px, 16px`. Se usa
  la posición 4 (6px) en botones, campos, tarjetas, el menú desplegable y los elementos del
  menú lateral. La posición 3 (4px) está en `corner-extra-small` de Material, sin ningún
  componente que la use todavía.
- `$layout-widths`, de la posición 1 a la 5: `256px, 380px, 96px, 128px, 560px`. La posición 1
  (256px) es el ancho del menú lateral del panel; la 2 (380px), el ancho máximo del buscador de
  los listados; la 3 (96px), el campo del código en una fila; la 4 (128px), el código en un
  alta; la 5 (560px), el ancho máximo de un formulario de alta y de un diálogo. Es una
  ampliación propia (ver ADR).
- `$border-widths`, de la posición 1 a la 3: `1px, 2px, 3px`. La posición 1 (1px) en los
  bordes de tarjetas, paneles, campos y filas de la tabla; la 2 (2px) en el anillo y el hueco del foco de
  teclado; la 3 (3px) en su contorno. Es una ampliación propia (ver ADR).
- `$letter-spacings`, de la posición 1 a la 2: `0.12em, 0.16em`. La posición 1 (0.12em) en
  la cabecera de la tabla, en mayúsculas; la 2 (0.16em) en el logo y en la etiqueta pequeña
  en mayúsculas (`c-overline`). En móvil el logo usa la 1. Es una ampliación propia (ver ADR).

## Foco de teclado

En `a`, `button` e `input`, al enfocar con teclado (`:focus-visible`), de dentro hacia
fuera: un anillo de 2px en `primary-3` pegado al elemento, y un contorno de 3px en `primary-8`
separado del elemento por ese mismo hueco de 2px.

Excepción: los `input` dentro de un `mat-form-field` no llevan este anillo, porque el campo ya
marca su foco con el borde de 2px en `primary-3`.

## Etiqueta pequeña en mayúsculas

Clase `c-overline`: fuente `Mulish` (gama `sans-serif`, fijada de forma explícita para que
no herede `Cormorant Infant` dentro de un encabezado), tamaño en la posición 1 (12px),
negrita (700), mayúsculas, separación entre letras en la posición 2 (0.16em) y color
`alternative-3`. El modificador `c-overline--variant-secondary` la pone en `gray-4`.

- `c-overline`: etiquetas como «PANEL», junto al nombre de la marca en la cabecera.
- `c-overline--variant-secondary`: títulos de sección del menú lateral.

Nunca se aplica al elemento `small`: cambiaría todas las notas y avisos de la app, que no
deben salir en mayúsculas.

## Sombras

`$shadows` (en `s01_utilities/_variables.scss`), de la posición 0 a la 3: ninguna, `0 1px 2px`, `0 2px 6px` y `0 8px 16px`. Las tarjetas, la cabecera y los paneles usan la 2 (la tabla hereda la del panel); el menú desplegable y los diálogos, la 3. Los bordes se mantienen.

## Pendiente de aplicar

Reglas ya decididas, sin aplicar todavía porque no existe el componente que las necesita.
No se crean clases por adelantado para ellas: se documentan aquí y se aplican cuando el
componente exista.

- Cursiva de Cormorant en peso 500, solo en una palabra destacada por título.
- `font-feature-settings: 'lnum'` en las cifras que son números de pasos.
- Movimiento: `transition` solo en `color`, `background-color` y `border-color`, de 150 ms; sin animaciones que no comuniquen un cambio de estado.
- Arrastrar y soltar: `@angular/cdk/drag-drop`, cuando exista una pantalla que lo necesite.
