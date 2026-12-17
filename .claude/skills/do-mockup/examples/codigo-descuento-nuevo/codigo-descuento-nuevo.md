# Pantalla: Nuevo código de descuento

- **Parte:** panel · **Ruta de la referencia:** `/panel/descuentos/nuevo`
- **Para qué sirve:** crear un código de descuento · **Quién la usa:** un trabajador
- **Ficheros:** `codigo-descuento-nuevo.html`, `codigo-descuento-nuevo.png` y `codigo-descuento-nuevo-movil.png`. Si no coinciden con este documento, manda este documento.
- **Antes de programar, lee:** `tema.md`, `diseno.md` y `styles.md`, en `agents_wiki/frontend/arquitectura/estructura/`.

## Funcionalidad
- Campos **Código** y **Porcentaje**, los dos obligatorios.
- Acciones **Crear el código** y **Cancelar**.
- Más del 10 %: aviso, pero deja crear el código. Más del 20 %: error y no deja.
- El código no se edita después de crearlo y no caduca.

## Distribución
- Cabecera fija y menú lateral con «Descuentos» activo.
- A la derecha, el título y, debajo, un panel de dos columnas de 1080 px de ancho como máximo:
  - **Izquierda (el resto del ancho):** el formulario, en una columna: código, porcentaje, aviso y botones. Hueco entre partes: `padding-6`.
  - **Derecha (384 px):** la guía «Antes de crearlo», separada por una línea.
- El contenido lleva un margen de `padding-8` arriba y `padding-10` a los lados. Cada columna, `padding-8` por dentro.
- Los anchos de 1080, 384 y 208 px y el alto de 48 px de los botones y los campos no tienen token de sistema todavía: añádelos antes a las escalas de `_variables.scss`.

## Partes
| Parte | Con qué se hace | Colores | Texto y medidas |
|---|---|---|---|
| Títulos de sección del menú lateral | etiqueta pequeña en mayúsculas | texto `alternative-3` | `font-size-1`, peso 700, `letter-spacing-2` |
| Título «Nuevo código de descuento» | `h1` | texto `gray-1` | `font-serif`, `font-size-8`, peso 500 |
| Panel | contenedor propio de dos columnas | fondo `white-8`, borde `gray-7` | borde `border-width-1`, radio `border-radius-4`, sin sombra |
| Campo «Código» | `mp-edit-field` | borde `gray-5`, al enfocar `primary-3`, con error `danger-3` | todo el ancho de la columna, se ve en mayúsculas |
| Campo «Porcentaje» | `mp-edit-field` con «%» al final | igual; el «%» en `gray-4` | 208 px de ancho |
| Error de un campo | `mat-error`, con icono | `danger-3` | `font-size-2` |
| Aviso de descuento alto | aviso de estado, con icono | fondo `warning-9`, borde `warning-5`, texto `warning-2` | `font-size-3`, radio `border-radius-4` |
| «Crear el código» | botón principal, `<button button>` | fondo `primary-3`, al pasar el ratón `primary-2`, texto `white-9` | `font-size-3`, peso 600, 48 px de alto |
| «Cancelar» | botón secundario, `<button button>` | fondo `alternative-8`, al pasar el ratón `alternative-7`, texto `gray-1` | igual |
| Guía «Antes de crearlo» | `aside` con `h2` y lista | fondo `alternative-9`, línea de separación `gray-7`, iconos `alternative-3`, explicación `gray-4` | `h2` en `font-serif`, `font-size-6`, peso 600; lo demás `font-size-3` |

En el mockup la etiqueta va encima del campo. `mp-edit-field` la pone con `mat-label`, dentro del borde: usa el componente tal como está.

Textos de la guía:
1. **Hasta el 20 %** — Por encima del 10 % verás un aviso.
2. **No se puede editar** — Para cambiarlo, dalo de baja y crea otro.
3. **No caduca** — Vale hasta que se da de baja.

## Componentes
- **Ya existen:** `main-layout`, `header` y `side-menu` (`frontend/src/app/shared/common/`) y `mp-edit-field` (`frontend/src/app/shared/ui/components/edit-field/`).
- **Hay que ampliar:** `mp-edit-field`, que hoy no enseña errores ni un texto al final («%»). `side-menu`, que hoy solo tiene «Territorio», y `header`, que hoy enseña el usuario solo como icono.
- **Hay que crear:** el botón `<button button>` y el aviso de estado (icono y texto, con los colores de «Estados» de `tema.md`), si todavía no existen. Servirán para otras pantallas.

## Estados
- **Al entrar:** campos vacíos, sin aviso ni errores. El 15 % de las fotos es un ejemplo para enseñar el aviso.
- **Más del 10 %:** «**Descuento alto.** Supera el 10 %. Puedes crearlo, pero comprueba que es correcto.»
- **Errores:** «Escribe un código.», «Escribe un porcentaje.», «Escribe un número mayor que 0.» y «No puede pasar del 20 %.»
- **Creando:** el botón principal se desactiva y dice «Creando…».
- **Error al guardar:** aviso de error encima del panel, con colores `danger-9`, `danger-4` y `danger-2`, y sin perder lo escrito. No está dibujado en el mockup.

## Comportamiento
- El aviso y el error del porcentaje cambian mientras se escribe. El porcentaje vacío y el código se comprueban al pulsar «Crear el código».
- Si hay errores, el foco va al primer campo que falla.
- Al crear, vuelve a la lista de descuentos con un mensaje de éxito. Al cancelar, vuelve a la lista sin guardar. El mockup lo explica con un mensaje, porque la lista no existe todavía.

## Móvil
- **Por debajo de `desktop` (992 px):** el menú lateral se pliega y se abre con un botón en la cabecera. La guía pasa debajo del formulario.
- **Por debajo de `tablet` (600 px):** la cabecera enseña solo la marca (con `letter-spacing-1`) y el icono del usuario, los márgenes bajan a `padding-4` a los lados y los dos botones se reparten el ancho.

## Decisiones
| Decisión | Por qué | Descartado |
|---|---|---|
| Formulario con la guía al lado | Las reglas se entienden antes de crear algo que no se puede editar | Los dos campos en una fila y sin guía; una fila por campo con una barra de porcentajes |
| Título «Nuevo código de descuento» | Es más corto y dice lo mismo | «Detalle del código de descuento (creación)», el de la referencia |
| Menú agrupado por secciones | Son las mismas opciones, más fáciles de encontrar | La lista seguida de la referencia |
| Cabecera solo con el nombre | Es lo que pide la referencia | Buscador, notificaciones y ayuda |
| En móvil, la guía debajo | Lo primero es rellenar el formulario | Ponerla encima |

## Pendiente
- Si el porcentaje admite decimales. El mockup los acepta.
- La longitud máxima del código y qué caracteres admite. El mockup corta en 20.
- El mensaje cuando el código ya existe.
