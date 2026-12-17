---
description: Componentes comunes para los listados (botón, estados, recurso, panel, buscador y grupos en la tabla), con sus tests.
---

# Fase 2 · Componentes comunes

Deja en `frontend/src/app/shared/ui/components/` lo que necesitan la pantalla de provincias y los próximos listados. La pantalla de territorio sigue igual: lo que se quita de `mp-table` se quita en la fase 3. Cada componente lleva `.ts`, `.html` (si lo necesita), `.scss` y `.spec.ts`, con BEM y tokens `--mp-sys-*`. Los colores y las medidas están en la tabla «Partes» del md del diseño.

- [✅] Crear el botón `<button button>` en `button/`.
  - Componente de atributo con `ViewEncapsulation.None` y clase `c-button`; input `variant` con `'primary' | 'secondary'`, que pasa a modificador.
  - Aspecto normal, al pasar el ratón y deshabilitado. Deshabilitado no cambia al pasar el ratón y sigue enseñando su `title`.
  - Admite un `mat-icon` delante del texto.
  - Test: la clase de cada variante y que un botón deshabilitado no emite el clic.
- [✅] Crear `mp-state-message` en `state-message/`.
  - Variantes `loading`, `error` y `empty`. `loading` usa `mat-progress-spinner` en `primary-3`; las otras, un icono.
  - Título opcional, uno o varios mensajes (uno debajo de otro) y hueco para un botón. El texto buscado se tiene que poder ver en negrita en «sin resultados».
  - `error`: fondo neutro, línea superior `gray-8`, icono `danger-4`, título `danger-2` y mensaje `gray-4`.
  - Accesible: `role="status"` en `loading` y `empty`, `role="alert"` en `error`, e iconos con `aria-hidden`.
  - El spinner se personaliza en `styles/s02_vendor/material/_progress-spinner.scss` con `mat.progress-spinner-overrides`, añadido a su `_index.scss`.
  - `data-testid` por estado: `state-loading`, `state-error` y `state-empty`. La página puede poner otro en «sin resultados».
  - Test: lo que pinta cada variante, varios mensajes y el botón del hueco.
- [✅] Crear `mp-resource` en `resource/`, con el token `ERROR_MESSAGES`.
  - El token es un `InjectionToken<(error: unknown) => string[]>` declarado en un fichero de `shared/ui`, sin importar nada de `api/`.
  - `app.config.ts` lo provee con `errorMessages` de `api/api.ts`.
  - El input `resource` acepta un recurso o una lista. El tipo es una interfaz propia con `isLoading`, `error`, `hasValue` y `reload`, que un `httpResource` ya cumple.
  - Tiene inputs para el texto de carga y para el título del error.
  - Cargando mientras falte alguno; error si falla alguno y ninguno está cargando; contenido cuando todos tienen valor. El contenido no se crea antes, para que nadie lea el valor de un recurso con error.
  - Con error, pinta los mensajes de todos los que fallan, sin repetir los iguales, y el botón secundario «Reintentar» (`data-testid="retry-button"`), que llama a `reload()` de todos.
  - Test con una función falsa en `ERROR_MESSAGES`: uno y varios recursos, cargando, error en uno, el mismo mensaje en los dos (sale una vez), mensajes distintos (salen todos), reintentar y contenido.
- [✅] Crear `mp-panel` en `panel/`.
  - Tres huecos: zona de arriba (separada por una línea), contenido y pie (con línea superior). El pie y su línea no salen si no hay nada que poner.
  - Fondo `white-8`, borde de 1px en `gray-7` y radio en la posición 4, sin sombra. Pie en `gray-4` y `font-size-2`.
  - Test: cada hueco en su sitio y el pie ausente si está vacío.
- [✅] Crear `mp-search-field` en `search-field/`.
  - `mat-form-field` con `matInput`, icono `search`, texto de ayuda y el valor con `model()`.
  - Input `ariaLabel` **obligatorio** (`input.required`), que pone el `aria-label` del campo.
  - Método público `focus()`, para devolverle el foco al borrar la búsqueda.
  - Borde `gray-5`, `padding-3` arriba y abajo y `padding-4` a la derecha, con `mat.form-field-overrides` dentro del componente, para no cambiar los campos del login.
  - Ancho máximo de 380px: añadirlo como posición 2 de `$layout-widths` en `styles/s01_utilities/_variables.scss` y usar `--mp-sys-layout-width-2`.
  - `data-testid="search-field"` en el campo.
  - Test: escribir cambia el valor, sale el `aria-label` y `focus()` enfoca el campo.
- [✅] Ampliar `mp-table` para que acepte `groups` además de `data`.
  - Cada grupo lleva su nombre, el texto de su recuento y sus filas. Se usa uno de los dos inputs; `data` deja de ser obligatorio.
  - La fila de grupo es un `<th>` que ocupa todas las columnas, con el `scope` correcto: nombre a la izquierda (`font-serif`, `font-size-6`, peso 500, `gray-1`) y recuento a la derecha (`font-size-2`, peso 600, `gray-4`).
  - Medidas del md: `padding-2` arriba y abajo y `padding-6` a los lados en filas y cabecera; `padding-4` arriba y `padding-2` abajo en los grupos.
  - Un input con el título de la tabla para lectores de pantalla (`caption` oculto a la vista).
  - `mp-column` gana un input de variante: normal, código (`gray-4`, columna estrecha) y nombre (peso 600).
  - `data-testid`: `table-row` en las filas y `table-group` en los grupos.
  - La selección y la tarjeta siguen como están hasta la fase 3.
  - Tests de los dos modos. Con `data`: cabeceras y filas. Con `groups`: un grupo por comunidad, su nombre y su recuento, las filas debajo del suyo y en orden, y el `colspan` del grupo.
- [✅] Comprobar que todo funciona: desde `frontend/`, `npm run build` y `npm test -- --watch=false` terminan sin errores, y con `npm start` la pantalla de territorio y el login se siguen viendo y funcionando.
