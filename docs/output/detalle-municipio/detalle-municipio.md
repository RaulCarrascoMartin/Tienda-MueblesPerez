# Pantalla: Detalle de municipio

> **Cambio (2026-12-18):** el alta, la edición y el borrado son diálogos sobre el detalle de provincia, sin rutas propias. Las pantallas que describe este documento ya no se programan. Manda [dialogos-ine.md](../dialogos-ine/dialogos-ine.md).

- **Parte:** panel · **Rutas:** `/panel/provincias/:code/municipios/nuevo`, `/panel/provincias/:code/municipios/:townCode` y `.../:townCode/borrar`
- **Para qué sirve:** dar de alta, editar y borrar un municipio de una provincia · **Quién la usa:** un trabajador
- **Ficheros:** `detalle-municipio.html`, `detalle-municipio.png`, `detalle-municipio-movil.png`, `detalle-municipio-creacion.png` y `detalle-municipio-borrar.png`. Si no coinciden con este documento, manda este documento.
- **Antes de programar, lee:** `tema.md`, `diseno.md` y `styles.md`, en `agents_wiki/frontend/arquitectura/estructura/`.

## Funcionalidad
- **Edición:** código y provincia (solo lectura) y nombre, con «Guardar» y «Borrar el municipio».
- **Creación:** provincia (solo lectura), código y nombre, con «Dar de alta el municipio» y «Cancelar».
- **Borrado:** código, municipio y provincia, la nota «Solo se puede borrar si ninguna dirección lo usa.», «Borrar el municipio» y «Volver».
- Código y nombre son obligatorios.

## Distribución
- Cabecera fija y menú lateral con «Provincias» activo, sin icono.
- Título («Editar municipio», «Nuevo municipio») y debajo una sola tarjeta de 560 px como máximo.
- **Edición:** código, provincia («46 · Valencia/València»), nombre y los dos botones juntos.
- **Creación:** la provincia arriba; código (128 px) y nombre en una fila.
- **Borrado:** la tarjeta de edición se sustituye por la de confirmación, con el título «¿Borrar ‹nombre›?».
- Los anchos de 128 y 560 px y el alto de 48 px de los campos no tienen token: añádelos antes a `_variables.scss`.

## Partes
| Parte | Con qué se hace | Colores | Texto y medidas |
|---|---|---|---|
| Título | `mp-page-header`, `h1` | texto `gray-1` | `font-serif`, `font-size-8`, peso 500 |
| Tarjeta | `card` | fondo `white-8`, borde `gray-7` | radio `border-radius-4`, relleno `padding-6`, hueco `padding-4` |
| Campos | `mp-edit-field` | borde `gray-5`; con error `danger-3` | `font-size-3`, 48 px de alto |
| «Guardar», «Dar de alta…», «Borrar el municipio» (confirmar) | botón principal | fondo `primary-3`, hover `primary-2`, texto `white-9` | `font-size-3`, peso 600 |
| «Borrar el municipio» (edición, icono `delete`), «Cancelar», «Volver» | botón secundario | fondo `alternative-8`, hover `alternative-7`, texto `gray-1` | igual |
| Error al borrar | icono y texto dentro de la tarjeta | fondo neutro, línea `gray-8`, icono `danger-4`, título `danger-2`, mensaje `gray-4` | mensaje `font-size-2` |

## Componentes
- **Ya existen:** `main-layout`, `header`, `side-menu`, `page-header`, `card` y `edit-field`, en `frontend/src/app/shared/`.
- **Hay que ampliar o crear:** los mismos botón y aviso de error que en el detalle de provincia.

## Estados
- **Errores de campo:** «Escribe el código.» y «Escribe el nombre.».
- **No se puede borrar:** «**No se puede borrar el municipio**. Hay direcciones que lo usan.»
- **Error del servidor:** mismo aviso, con los mensajes de `errorMessages()`.

## Comportamiento
- «Guardar» valida y lleva el foco al primer campo que falla.
- Tras dar de alta o borrar, vuelve al detalle de la provincia con un mensaje. «Cancelar» vuelve sin guardar; «Volver» regresa a la edición.
- El selector «Vista previa (solo maqueta)» no se programa.

## Móvil
- **Por debajo de `desktop` (992 px):** menú lateral plegado.
- **Por debajo de `tablet` (600 px):** relleno `padding-4` y los botones, uno debajo del otro a todo el ancho.

## Decisiones
| Decisión | Por qué | Descartado |
|---|---|---|
| Tarjeta estrecha | Se ve igual que el detalle de comunidad | Datos en una fila; datos fijos en una tarjeta aparte |
| Confirmar en la propia pantalla | Igual que en provincia y comunidad | Vista aparte; diálogo |

## Pendiente
Nada.
