# Pantalla: Listado de provincias

> **Cambio (2026-12-19):** «Nueva provincia» abre su pantalla de alta (así está desde la #31) y «Comunidades autónomas» lleva al listado de comunidades, en `/provincias/comunidades` (issue #33). Manda [listado-comunidades.md](../listado-comunidades/listado-comunidades.md).

- **Parte:** panel
- **Para qué sirve:** consultar las 52 provincias agrupadas por comunidad autónoma · **Quién la usa:** un trabajador
- **Ficheros:** `listado-provincias-agrupadas.html` y `listado-provincias-agrupadas.png`. Si no coinciden con este documento, manda este documento.
- **Antes de programar, lee:** `tema.md`, `diseno.md` y `styles.md`, en `agents_wiki/frontend/arquitectura/estructura/`.

## Funcionalidad
- Título «Provincias».
- Botones «Nueva provincia» y «Comunidades autónomas»: siempre visibles, deshabilitados en esta pantalla porque sus pantallas todavía no existen; al pasar el ratón explican cuándo se activarán.
- Listado de las 52 provincias agrupadas por comunidad autónoma: en cada grupo, el nombre de la comunidad y su número de provincias; en cada fila, el código y el nombre de la provincia.
- Buscador «Buscar provincia o código…»: filtra por nombre o código, sin distinguir tildes ni mayúsculas; oculta las comunidades sin resultados y actualiza su número y el recuento total.
- Estados: cargando, error (con el mensaje o mensajes de `errorMessages()`), sin resultados (con «Borrar búsqueda») y vacío.

## Distribución
- La cabecera es la ya programada (issue #19), con su menú de usuario tal y como está hecho hoy: esta pantalla no le añade nada (sin buscador global, campana ni ayuda, porque no existen todavía).
- Menú lateral con «Provincias» activo en «Administración», sin icono (el menú lateral no lleva iconos, decisión ya tomada en la #19).
- A la derecha del título, los dos botones de acción.
- Debajo, un único panel (fondo `white-8`, borde `gray-7`, radio `border-radius-4`) con, de arriba abajo: el buscador (separado por una línea), la tabla agrupada o el estado correspondiente, y una línea al pie con el recuento total.
- El contenido usa el margen ya fijado por `main-layout` (`padding-7` arriba, `padding-10` a los lados y abajo). El panel ocupa todo el ancho disponible; no hay límite de columnas ni paginación.

## Partes
| Parte | Con qué se hace | Colores | Texto y medidas |
|---|---|---|---|
| Botón «Nueva provincia» | botón principal, `<button button>`, con `disabled` y `title` | activo: fondo `primary-3`, hover `primary-2`, texto `white-9`; deshabilitado: fondo `gray-8`, texto `gray-6` | `font-size-3`, peso 600, radio `border-radius-4` |
| Botón «Comunidades autónomas» | botón secundario, `<button button>`, con `disabled` y `title` | activo: fondo `alternative-8`, hover `alternative-7`, texto `gray-1`; deshabilitado: fondo `gray-8`, texto `gray-6` | igual que el anterior |
| Buscador | campo con icono `search` | borde `gray-5` | `padding-3` arriba y abajo, `padding-4` a la derecha (sin una altura fija: la da el propio relleno) |
| Cabecera de la tabla | fila `thead` | fondo `alternative-9`, texto `gray-4` | mayúsculas, `font-size-1`, `letter-spacing-1`; `padding-2` arriba y abajo, `padding-6` a los lados |
| Nombre de la comunidad | texto del `th` de agrupación | texto `gray-1` | `font-serif`, `font-size-6`, peso 500 |
| Número de provincias del grupo | texto junto al nombre de la comunidad | texto `gray-4` | `font-size-2`, peso 600 |
| Fila de provincia | `tr` con código y nombre | sin color de fondo propio | `padding-2` arriba y abajo, `padding-6` a los lados; sin hover (ver Pendiente) |
| Estado de error | icono + título + mensaje + botón «Reintentar» | fondo `white-8` (el mismo que el panel), línea superior `gray-8`; icono `danger-4`; título `danger-2`; mensaje `gray-4` | título `font-size-3` peso 700; mensaje `font-size-2`; botón secundario |
| Estado de carga | spinner + texto | spinner (`mat-progress-spinner`): `primary-3`, sin aro de fondo; texto `gray-4` | — |
| Estado vacío / sin resultados | icono + texto (+ botón «Borrar búsqueda» si hay una búsqueda activa) | icono `gray-6`, texto `gray-4` | botón secundario |
| Recuento total | línea al pie del panel | texto `gray-4` | `font-size-2` |

## Componentes
- **Ya existen:** `header` (`mp-header`) y `side-menu` (`mp-side-menu`), en `frontend/src/app/shared/common/`; `page-header` (`mp-page-header`), en `frontend/src/app/shared/ui/components/page-header/`.
- **Hay que ampliar:** `side-menu`, que hoy solo tiene el enlace «Territorio» bajo «Administración» y pasa a decir «Provincias»; `mp-table` (`frontend/src/app/shared/ui/components/table/`), que hoy es una tabla plana de una columna por campo y no agrupa filas bajo una cabecera de grupo.
- **Hay que crear:** el botón `<button button>` con variante principal y secundaria y su estado deshabilitado con `title`; el aviso de estado de error (icono, título y mensaje); los estados de carga, vacío y sin resultados. Los cuatro sirven para otras pantallas con listados.

## Estados
- **Cargando:** spinner centrado con «Cargando provincias…».
- **Con datos:** la tabla agrupada, con el recuento al pie («52 provincias en 19 comunidades autónomas»).
- **Sin resultados** (una búsqueda sin coincidencias): icono, «No hay provincias que coincidan con «**‹búsqueda›**».» y el botón «Borrar búsqueda».
- **Vacío** (no hay ninguna provincia en la base de datos): icono y «Todavía no hay provincias registradas.», sin botón.
- **Error:** icono de error, el título «No se han podido cargar las provincias» y, debajo, el mensaje o mensajes que devuelva `errorMessages(error)` de `src/app/api/api.ts` (si devuelve más de uno, se muestran todos, uno debajo del otro); el botón «Reintentar» vuelve a pedir el listado.

El selector «Vista previa (solo maqueta)» de la esquina superior derecha del HTML solo sirve para enseñar estos cuatro estados al revisar la maqueta: no se programa en Angular.

## Comportamiento
- El buscador filtra con cada pulsación: compara el código, el nombre de la provincia y el de la comunidad sin tildes ni mayúsculas (normalización NFD). Oculta los grupos sin coincidencias y actualiza su número y el recuento total.
- «Borrar búsqueda» vacía el campo, quita el filtro y devuelve el foco al buscador.
- «Reintentar» vuelve a pedir el listado.
- Los botones «Nueva provincia» y «Comunidades autónomas» no hacen nada: están deshabilitados y muestran, al pasar el ratón, cuándo se activarán.
- Las filas no responden al pasar el ratón ni navegan a ningún sitio: el detalle de provincia no existe todavía (ver Pendiente).

## Móvil
Pendiente: se hará junto con el menú lateral en móvil.

## Decisiones
| Decisión | Por qué | Descartado |
|---|---|---|
| Un único listado agrupado, fiel a la maqueta de referencia (`docs/panel-provincias.html`) | Es la distribución que ya conocía el equipo y la más fácil de reconocer | Tarjetas plegables por comunidad; directorio en columnas con atajo alfabético |
| Sin paginación | Está fuera de esta issue | La paginación de la maqueta de referencia, que partía la página sin partir comunidades |
| Menú lateral sin icono en «Provincias» | El equipo decidió que el menú lateral no lleva iconos, ya programado desde la #19 | Un icono junto al enlace, como en la primera propuesta |
| Filas y cabeceras de comunidad compactas (`padding-2` en filas; `padding-4`/`padding-2` en cabeceras de grupo) | Sin paginación la página es muy larga; compactarlas la acorta en torno a una cuarta parte | El `padding` más alto de la maqueta de referencia |
| Estado de error de pantallas y listados: fondo neutro, icono `danger-4`, título `danger-2` (regla nueva, no solo de esta pantalla) | Se ve claramente que es un error por el icono y el título en `danger`, sin un bloque rojo a pantalla completa; los avisos pequeños (como el de un campo o un descuento alto) siguen con fondo `danger-9` según `tema.md`, porque ahí el bloque es chico y no compite con el resto de la pantalla | Repetir el fondo `danger-9` también en estos avisos de pantalla completa; una variante con franja `danger-4` a la izquierda y fondo `danger-9` acotado al bloque |
| Móvil pendiente | Se hará junto con el menú lateral en móvil | Adaptar ya la pantalla a 390 px |

## Pendiente
- Versión móvil: pendiente, se hará junto con el menú lateral en móvil.
- Hover y `chevron_right` en las filas, cuando exista el detalle de provincia.
