# Pantalla: Catálogo de una categoría

- **Parte:** tienda · **Ruta de la referencia:** `/catalogo/mesas`
- **Para qué sirve:** ver los muebles de una categoría y encontrar uno · **Quién la usa:** un cliente, con o sin sesión
- **Ficheros:** `catalogo-categoria.html`, `catalogo-categoria.png`, `catalogo-categoria-filtros.png` (con el panel de filtros abierto) y `catalogo-categoria-movil.png`. Si no coinciden con este documento, manda este documento.
- **Antes de programar, lee:** `tema.md`, `diseno.md` y `styles.md`, en `agents_wiki/frontend/arquitectura/estructura/`.

## Funcionalidad
- Cabecera con las categorías, el carrito con su número de muebles y el menú del cliente: «Mis pedidos», «Mis datos» y «Salir».
- Lista de muebles de la categoría: foto, nombre, categorías y precio. Todo el mueble enlaza a su ficha.
- Búsqueda por nombre y filtro por precio, desde y hasta.

## Distribución
- **Cabecera** de dos filas: el logo centrado con el carrito y el cliente a la derecha, y debajo las categorías centradas.
- **Banda** de color de lado a lado con el título de la categoría.
- **Barra** con el botón «Filtros y búsqueda» a la izquierda y cuántos muebles hay a la derecha.
- **Muebles** en cuadrícula, con huecos de `padding-8` entre filas y `padding-6` entre columnas:
  - Filtros cerrados: 4 columnas.
  - Filtros abiertos: el panel de filtros a la izquierda (272 px) y 3 columnas.
  - De cada 6 muebles, el 1.º y el 4.º son grandes: 2 columnas y 2 filas. Con 3 columnas, el 4.º va a la derecha. La cuadrícula usa `grid-auto-flow: dense`.
- **Pie** de lado a lado.
- No lleva menú lateral. El contenido mide 1360 px como máximo, con `padding-10` a los lados.
- Los anchos de 1360 y 272 px y el alto de 48 px de los botones y los campos no tienen token de sistema todavía: añádelos antes a las escalas de `_variables.scss`.

## Partes
| Parte | Con qué se hace | Colores | Texto y medidas |
|---|---|---|---|
| Cabecera | `header` propio de la tienda | fondo `white-8` translúcido, línea `gray-7` | fija: «Pantallas» de `diseno.md` y «Usos» de `tema.md` |
| Logo | enlace al catálogo | `gray-1` | `font-serif`, `font-size-7`, peso 600, mayúsculas, `letter-spacing-2` |
| Categorías | `nav` con enlaces | texto `gray-3`; la activa, `primary-1` con línea `primary-3`; al pasar el ratón, línea `alternative-6` | `font-size-3`, peso 600 (la activa, 700), línea `border-width-2` |
| Número del carrito | insignia | fondo `primary-3`, texto `white-9` | `font-size-1`, peso 700 |
| Menú del cliente | `mat-menu` | fondo `white-8`, borde `gray-7`, al pasar el ratón `alternative-9` | radio `border-radius-4` |
| Banda | contenedor | fondo `alternative-8` | `padding-10` arriba y abajo |
| Título | `h1` | `gray-1` | `font-serif`, `font-size-10`, peso 500 |
| «Filtros y búsqueda» | botón secundario, `<button button>`, con icono | fondo `alternative-8`; abierto, fondo `primary-8` y texto `primary-1` | `font-size-3`, peso 600, 48 px de alto |
| Panel de filtros | contenedor, fijo al bajar | fondo `white-8`, borde `gray-7` | `padding-5`, radio `border-radius-4` |
| Búsqueda y precios | `mp-edit-field`, con icono de lupa y «€» | borde `gray-5`, al enfocar `primary-3`, texto de ayuda `gray-5` | `font-size-3` |
| Foto del mueble | `img` recortada (`object-fit: cover`) | — | proporción 4:3, radio `border-radius-4` |
| Nombre | `h2` | `gray-1`, al pasar el ratón `primary-2` y subrayado | `font-serif`, `font-size-6`, peso 600; en los grandes, `font-size-8` |
| Categorías del mueble | texto | `gray-4` | `font-size-2` |
| Precio | texto | `gray-1` | `font-size-4`, peso 700, nunca con `font-serif` |
| Pie | `footer` propio de la tienda | fondo `primary-1`, texto `alternative-9` | `padding-8` arriba y abajo |

Los muebles no llevan borde ni fondo: la foto va directamente sobre el fondo de la página. Los dibujos del mockup ocupan el sitio de las fotos reales: no los copies.

## Componentes
- **Ya existen:** `mp-edit-field` (`frontend/src/app/shared/ui/components/edit-field/`).
- **Hay que ampliar:** `mp-edit-field`, que hoy no admite icono, texto de ayuda ni un texto al final («€»).
- **Hay que crear:**
  - La cabecera y el pie de la tienda, para todas sus pantallas. Van dentro de `main-layout`, que comparten las dos áreas (`raiz.md`) y que hoy solo enseña lo del panel.
  - La tarjeta de un mueble, con un modificador para la grande. Servirá en otras listas de la tienda.
  - El panel de filtros y, si todavía no existe, el botón `<button button>`.

## Estados
- **Al entrar:** filtros cerrados y vacíos.
- **Con filtros puestos:** el botón enseña cuántos hay, también con el panel cerrado. La búsqueda cuenta como uno y el precio como otro. En el panel sale «Borrar filtros».
- **Sin resultados:** «No hay mesas con esos filtros.» y el botón «Borrar filtros», en vez de la cuadrícula.
- **Menos de 6 muebles:** todos pequeños. Lo mismo con los que sobran del último grupo de 6.
- **Cargando y error:** los de `mp-resource`, en el sitio de la cuadrícula. No están dibujados en el mockup.
- **Sin sesión:** no está dibujado. Ver «Pendiente».

## Comportamiento
- «Filtros y búsqueda» abre y cierra el panel, y al abrirlo el foco va a la búsqueda. Cerrar el panel no borra los filtros.
- La lista y el número de muebles cambian mientras se escribe. La búsqueda no distingue mayúsculas ni tildes.
- El menú del cliente se cierra con Escape o al pulsar fuera.
- El número de muebles usa el nombre de la categoría: «6 mesas», «1 mesa».

## Móvil
- **Por debajo de `desktop` (992 px):** las categorías se pliegan detrás de un botón de menú, y el carrito y el cliente enseñan solo el icono. Los muebles van en 2 columnas, y los grandes ocupan una fila entera. El panel de filtros se abre encima de los muebles y no se queda fijo.
- **Por debajo de `tablet` (600 px):** el logo baja a `font-size-6` y `letter-spacing-1`, el título a `font-size-9` y el nombre de los grandes a `font-size-7`. Los márgenes bajan a `padding-4` y el pie va en una columna.

## Decisiones
| Decisión | Por qué | Descartado |
|---|---|---|
| Cabecera de dos filas con el logo centrado | Da personalidad a la tienda y la distingue del panel | Todo en una fila |
| Muebles de dos tamaños, como en una revista | La foto es lo que vende | Tarjetas iguales con borde; fotos grandes de 2 en 2 |
| Filtros en un panel que se abre con un botón | Al entrar solo se ven muebles, y los filtros están a un clic | Filtros siempre a la vista, arriba o a la izquierda |
| 4 columnas, o 3 con los filtros abiertos | El mueble casi no cambia de tamaño al abrir el panel | Mantener 4 y encoger las fotos |
| Grandes el 1.º y el 4.º de cada 6 | No deja huecos ni con 3 ni con 4 columnas | Solo el primero en grande |
| «Mis pedidos», «Mis datos» y «Salir» en un menú | Despeja la cabecera | Todos a la vista, como en la referencia |

## Pendiente
- Qué enseña la cabecera cuando el cliente no ha entrado.
- Si la lista lleva paginación, y cómo se hace. Para no dejar huecos, conviene que cada página tenga un múltiplo de 6.
