# Pantalla: Listado de comunidades autónomas

> **Cambio (2026-12-18):** «Nueva comunidad» y cada fila abren un diálogo, no otra pantalla. Manda [dialogos-ine.md](../dialogos-ine/dialogos-ine.md).

- **Parte:** panel · **Ruta:** `/panel/provincias/comunidades`
- **Para qué sirve:** consultar las comunidades autónomas · **Quién la usa:** un trabajador
- **Ficheros:** `listado-comunidades.html`, `listado-comunidades.png` y `listado-comunidades-movil.png`. Si no coinciden con este documento, manda este documento.
- **Antes de programar, lee:** `tema.md`, `diseno.md` y `styles.md`, en `agents_wiki/frontend/arquitectura/estructura/`.

## Funcionalidad
- Título «Comunidades autónomas» y botón «Nueva comunidad».
- Las 19 comunidades, ordenadas por código, con código y nombre, y el recuento al pie.
- Sin buscador ni paginación.

## Distribución
- Cabecera fija y menú lateral con «Provincias» activo, sin icono.
- El botón, a la derecha del título. Debajo, un panel a todo el ancho con la tabla y la línea del recuento.

## Partes
| Parte | Con qué se hace | Colores | Texto y medidas |
|---|---|---|---|
| Título | `mp-page-header`, `h1` | texto `gray-1` | `font-serif`, `font-size-8`, peso 500 |
| «Nueva comunidad» (icono `add`) | botón principal | fondo `primary-3`, hover `primary-2`, texto `white-9` | `font-size-3`, peso 600 |
| Panel | tarjeta | fondo `white-8`, borde `gray-7` | radio `border-radius-4`, sin sombra |
| Cabecera de la tabla | `thead` | fondo `alternative-9`, texto `gray-4` | mayúsculas, `font-size-1`, `letter-spacing-1` |
| Filas | código y nombre | código `gray-4`; hover `alternative-9` | `padding-2` por `padding-6`; nombre en peso 600 |
| Recuento | pie del panel | texto `gray-4` | `font-size-2` |

## Componentes
- **Ya existen:** `main-layout`, `header`, `side-menu`, `page-header` y `table`, en `frontend/src/app/shared/`.
- **Hay que crear:** el botón y los avisos de carga, error y vacío, los mismos del listado de provincias.

## Estados
- **Cargando:** «Cargando comunidades…».
- **Error:** fondo neutro, icono `danger-4`, «No se han podido cargar las comunidades» en `danger-2`, el mensaje de `errorMessages()` y «Reintentar».
- **Vacío:** «Todavía no hay comunidades registradas.».

## Comportamiento
- Pulsar una fila abre el detalle de la comunidad; «Nueva comunidad», su alta. Si no existen todavía, van deshabilitados con `title`.
- El selector «Vista previa (solo maqueta)» no se programa.

## Móvil
- **Por debajo de `desktop` (992 px):** menú lateral plegado.
- **Por debajo de `tablet` (600 px):** el botón a todo el ancho y relleno `padding-4`.

## Decisiones
| Decisión | Por qué | Descartado |
|---|---|---|
| Una sola tabla | Igual que el listado de provincias y con la misma tabla | Dos columnas; una tarjeta por comunidad |
| Sin buscador | La referencia no lo tiene y son 19 | El buscador del listado de provincias |

## Pendiente
Nada.
