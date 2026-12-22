# Pantalla: Detalle de provincia

> **Cambio (2026-12-22, #43):** «Guardar» pide confirmación en un diálogo antes de guardar los cambios de una provincia.
>
> **Cambio (2026-12-21, #42):** el borrado se confirma en un diálogo sobre el detalle, sin ruta propia. Este documento ya lo recoge; el HTML y las fotos enseñan la versión anterior.
>
> **Cambio (2026-12-18, #31):** el alta de provincia es una pantalla con ruta propia, como la edición. Los municipios se crean y editan en diálogos: para eso manda [dialogos-ine.md](../dialogos-ine/dialogos-ine.md).

- **Parte:** panel · **Rutas:** `/provincias/nueva` y `/provincias/:code`
- **Para qué sirve:** dar de alta, editar y borrar una provincia y ver sus municipios · **Quién la usa:** un trabajador
- **Ficheros:** `detalle-provincia.html`, `detalle-provincia.png`, `detalle-provincia-movil.png`, `detalle-provincia-creacion.png` y `detalle-provincia-borrar.png`. Si no coinciden con este documento, manda este documento.
- **Antes de programar, lee:** `tema.md`, `diseno.md` y `styles.md`, en `agents_wiki/frontend/arquitectura/estructura/`.

## Funcionalidad
- **Edición:** código, nombre y comunidad autónoma, con «Guardar»; «Borrar la provincia»; lista de municipios (código y nombre) con buscador y «Nuevo municipio».
- **Creación:** código, nombre y comunidad autónoma («Elige una»), con «Dar de alta la provincia» y «Cancelar».
- **Borrado:** código, provincia y comunidad autónoma, la nota «Solo se puede borrar si no tiene municipios.», «Cancelar» y «Borrar».
- Los tres campos son obligatorios. Los municipios tienen buscador y no tienen paginación.

## Distribución
- Cabecera fija y menú lateral con «Provincias» activo, sin icono.
- **Edición:** título con el nombre de la provincia y «Borrar la provincia» a la derecha. Debajo, a todo el ancho, un panel con los datos en una fila (código 96 px, nombre, comunidad y «Guardar») y otro con los municipios. Hueco `padding-6`.
- **Borrado:** en un diálogo sobre el detalle, con el título «¿Borrar <nombre>?», los datos, la nota y los botones abajo a la derecha. Ancho y marco, como los demás diálogos ([dialogos-ine.md](../dialogos-ine/dialogos-ine.md)).
- **Creación:** título «Nueva provincia» y un panel de 560 px como máximo; código (128 px) y nombre en una fila y la comunidad debajo.
- Los anchos de 96, 128 y 560 px no tienen token: añádelos antes a `$layout-widths`, en `_variables.scss`; nunca van sueltos.
- Los campos no llevan alto fijo: lo pone Material, como en el buscador.

## Partes
| Parte | Con qué se hace | Colores | Texto y medidas |
|---|---|---|---|
| Título | `mp-page-header`, `h1` | texto `gray-1` | `font-serif`, `font-size-8`, peso 500 |
| Paneles | `mp-panel` | los de `tema.md` | radio `border-radius-4`, sombra en la posición 2, contenido sin relleno |
| Campos | `mp-edit-field`; la comunidad, desplegable de Material | borde `gray-5`; con error `danger-3` | `font-size-3` |
| Código en edición | etiqueta y texto | etiqueta `gray-4` | valor `font-size-5`, peso 700 |
| «Guardar», «Dar de alta…», «Nuevo municipio» (icono `add`) | botón principal | fondo `primary-3`, hover `primary-2`, texto `white-9` | `font-size-3`, peso 600 |
| «Borrar la provincia» (cabecera, icono `delete`) | botón secundario peligroso | los de `tema.md` | igual |
| «Cancelar» del alta | botón secundario normal | los de `tema.md` | igual |
| «Cancelar» y «Borrar» del borrado | botón secundario y botón principal peligroso | los de `tema.md` | igual |
| Buscador de municipios | `mp-search-field` | como en el listado de provincias | como en el listado de provincias |
| Municipios | `h2` y tabla | cabecera `alternative-9`; hover de fila `alternative-9`; código `gray-4` | `h2` en `font-serif`, `font-size-6`; filas `padding-2` por `padding-6` |
| Error al borrar | icono y texto dentro del diálogo, encima de los botones | fondo neutro, línea `gray-8`, icono `danger-4`, título `danger-2`, mensaje `gray-4` | mensaje `font-size-2` |

## Componentes
- **Ya existen:** `main-layout`, `header` y `side-menu` (`shared/common/`); `page-header`, `panel`, `button`, `resource`, `state-message`, `search-field`, `edit-field` y `table` (`shared/ui/components/`).
- **Hay que ampliar o crear:** el botón `<button button>` y el aviso de error del listado de provincias; errores en `mp-edit-field`; un campo desplegable.

## Estados
- **Errores de campo:** «Escribe el código.», «Escribe el nombre.» y «Elige una comunidad autónoma.».
- **No se puede borrar:** el diálogo sigue abierto con «**No se puede borrar la provincia**. Tiene municipios. Borra antes sus municipios.»
- **Error del servidor:** mismo aviso, con los mensajes de `errorMessages()`.
- **Cargando, sin municipios y búsqueda sin resultados:** como en el listado de provincias, con `mp-resource` y `mp-state-message` (no dibujados).

## Comportamiento
- «Guardar» valida y lleva el foco al primer campo que falla. Si todo es válido, abre la confirmación genérica «¿Guardar los cambios?»: «Aceptar» guarda y se queda en la pantalla; «Cancelar», ✕ y Escape vuelven a la edición sin perder los cambios.
- Pulsar un municipio abre su detalle; «Nuevo municipio», su alta. Si esas pantallas no existen todavía, van deshabilitados con `title`.
- Tras dar de alta o borrar, vuelve al listado de provincias con un mensaje. «Cancelar» vuelve sin guardar; En el borrado, el foco va a «Cancelar»; «Cancelar», ✕ y Escape vuelven a la edición sin perder los cambios sin guardar, y no funcionan mientras se está borrando.
- El selector «Vista previa (solo maqueta)» no se programa.

## Móvil
- **Por debajo de `desktop` (992 px):** menú lateral plegado; el código y cada campo ocupan su fila.
- **Por debajo de `tablet` (600 px):** la cabecera enseña la marca y el usuario, sin «Panel»; relleno `padding-4`; botones a todo el ancho.

## Decisiones
| Decisión | Por qué | Descartado |
|---|---|---|
| Datos en una fila y municipios a todo el ancho | La lista es lo más largo y queda como protagonista | Formulario estrecho arriba (la referencia); dos columnas |
| Confirmar el borrado en un diálogo (#42) | Lo pidió el usuario: como al crear un municipio, sin salir del detalle | En la propia pantalla, en el sitio del formulario |
| Título con el nombre de la provincia | Dice qué se está editando | «Detalle de la provincia (edición)» |
| Buscador de municipios | Hay provincias con muchos (Valencia tiene 266) | Sin buscador; paginación |
