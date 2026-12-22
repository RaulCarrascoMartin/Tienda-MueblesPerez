# Pantalla: Diálogos de comunidades, provincias y municipios

- **Parte:** panel
- **Para qué sirve:** dar de alta, editar y borrar sin salir del listado · **Quién la usa:** un trabajador
- **Ficheros:** `dialogos-ine.html`, `dialogos-ine.png`, `dialogos-ine-movil.png`, `dialogos-ine-creacion.png` y `dialogos-ine-borrar.png`. Si no coinciden con este documento, manda este documento.
- **Antes de programar, lee:** `tema.md`, `diseno.md` y `styles.md`, en `agents_wiki/frontend/arquitectura/estructura/`.
- **Sustituye** las pantallas propias de alta y edición que describen `detalle-comunidad.md` y `detalle-municipio.md` y sus confirmaciones de borrado.

## Funcionalidad
| Diálogo | Se abre desde | Contenido | Botones |
|---|---|---|---|
| Nueva comunidad | «Nueva comunidad», en su listado | código, nombre | «Dar de alta la comunidad», «Cancelar» |
| Editar comunidad | una fila de su listado | código, nombre | «Guardar», «Borrar la comunidad», ✕ |
| Nuevo municipio | «Nuevo municipio», en el detalle de provincia | provincia (solo lectura), código, nombre | «Dar de alta el municipio», «Cancelar» |
| Editar municipio | una fila de municipios | provincia (solo lectura), código, nombre | «Guardar», «Borrar el municipio», ✕ |
| Borrar comunidad o municipio | «Borrar…» en la edición | código, provincia (municipio), nombre y nota | «Cancelar», «Borrar» |

- Todos los campos son obligatorios.
- El alta y la edición de provincia son pantallas, no diálogos; su borrado es un diálogo (#42): ver `detalle-provincia.md`.

## Distribución
- Diálogo centrado de 560 px como máximo y 92vw, sobre la pantalla de fondo oscurecida entera. Si no cabe de alto, hace scroll dentro.
- Título arriba; datos de solo lectura; campos; botones abajo a la izquierda, el principal primero.
- En las altas, código (128 px) y nombre en una fila.
- El borrado de un municipio abre encima la confirmación genérica (`ConfirmDialogService`), con el título «¿Borrar ‹nombre›?», el código, la provincia y la nota en el mensaje, y los botones a la derecha.
- Los anchos de 128 y 560 px y el alto de 48 px de los campos no tienen token: añádelos antes a `_variables.scss`.

## Partes
| Parte | Con qué se hace | Colores | Texto y medidas |
|---|---|---|---|
| Marco | `mp-dialog` (clase `c-dialog`) | fondo `white-8`, borde `gray-7`; velo `gray-1` al 38 % | radio `border-radius-4`, relleno `padding-6`, hueco `padding-4` |
| Título | `h2` | texto `gray-1` | `font-serif`, `font-size-6` |
| Datos de solo lectura | etiqueta y valor en los extremos | etiqueta `gray-4` | `font-size-3` |
| Campos | `mp-edit-field`; la comunidad, desplegable de Material | borde `gray-5`; con error `danger-3` | `font-size-3`, 48 px de alto |
| «Guardar», «Dar de alta…» | botón principal | fondo `primary-3`, hover `primary-2`, texto `white-9` | `font-size-3`, peso 600 |
| «Borrar» de la confirmación | botón principal peligroso | los de `tema.md` | igual |
| «Cancelar» | botón secundario normal | los de `tema.md` | igual |
| «Borrar…» (icono `delete`) | botón secundario peligroso | los de `tema.md` | igual |
| ✕ (icono `close`) | botón de icono con nombre «Cerrar» | texto `gray-3`, hover `alternative-9` | `width-11` |
| Error al borrar | icono y texto | línea `gray-8`, icono `danger-4`, título `danger-2`, mensaje `gray-4` | mensaje `font-size-2` |

## Componentes
- **Ya existen:** `main-layout`, `header`, `side-menu`, `page-header`, `card`, `edit-field` y `table`, en `frontend/src/app/shared/`.
- **Hay que crearlos si faltan:** `mp-dialog` con su servicio (ver «Diálogos» en `diseno.md`), botón, aviso de error y campo desplegable.

## Estados
- **Errores de campo:** «Escribe el código.», «Escribe el nombre.» y «Elige una comunidad autónoma.».
- **No se puede borrar la comunidad:** «Tiene provincias. Cambia antes sus provincias de comunidad o bórralas.»
- **No se puede borrar el municipio:** «Hay direcciones que lo usan.»
- **Error del servidor:** en el mismo diálogo, con los mensajes de `errorMessages()`.

## Comportamiento
- Al abrir, el foco va al primer campo; en el borrado, a «Cancelar».
- «Guardar» valida y lleva el foco al primer campo que falla.
- Al guardar o borrar, el diálogo se cierra, se actualiza la lista de fondo y sale un mensaje.
- ✕, «Cancelar» y Escape cierran sin guardar; «Cancelar» en el borrado vuelve a la edición. Un clic fuera no cierra.
- Los diálogos no tienen ruta propia.
- El selector «Vista previa (solo maqueta)» no se programa.

## Móvil
- **Por debajo de `tablet` (600 px):** el diálogo ocupa 92vw y los botones van uno debajo del otro a todo el ancho.

## Decisiones
| Decisión | Por qué | Descartado |
|---|---|---|
| Diálogo modal | Las pantallas propias quedaban casi vacías | Pantalla aparte |
| Versión compacta | La eligió el usuario; mantiene la tarjeta ya aprobada | Cabecera y pie separados; dos columnas |
| Alta y edición de provincia sin diálogo | Con sus municipios la pantalla no queda vacía | Pasarlos también a diálogo |
| «Cancelar» y «Borrar» al borrar | Lo pide `diseno.md` | «Aceptar»; «Borrar…» y «Volver» |
| Municipio: la confirmación es el diálogo genérico y el error al borrar sale en el diálogo de edición (#34) | La confirmación devuelve `Promise<boolean>`, como pide `diseno.md`, y se reutiliza `mp-confirm-dialog` | Cambiar el contenido del mismo diálogo |

## Pendiente
Nada.
