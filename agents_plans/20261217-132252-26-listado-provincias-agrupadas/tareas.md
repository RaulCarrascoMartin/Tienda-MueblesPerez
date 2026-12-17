---
description: Pantalla de provincias agrupadas por comunidad autónoma, con datos reales de la API, en lugar de la pantalla provisional de territorio (issue #26).
sources:
  - resource: /docs/output/listado-provincias-agrupadas/listado-provincias-agrupadas.md
  - resource: /agents_wiki/frontend/arquitectura/estructura/shared.md
  - resource: /agents_wiki/frontend/arquitectura/estructura/api_core.md
  - resource: /agents_wiki/frontend/arquitectura/estructura/features.md
---

# Listado de provincias agrupadas

Sustituir la pantalla provisional «Territorio» por «Provincias»: las 52 provincias agrupadas por comunidad autónoma, con los datos de la API y el diseño aprobado.

## Intención
La única pantalla del panel es hoy `features/territory/`, con datos inventados en `provisional/` y tres tablas enlazadas. El issue #24 dejó lista la conexión con la API (`api.ts`, los tipos generados y el proxy), pero ninguna pantalla la usa. Ya hay un diseño aprobado para el listado de provincias. Se quiere programarlo con datos reales, borrar lo provisional y dejar hechos los componentes comunes que necesitarán los próximos listados.

## Contexto
- **Diseño:** manda `docs/output/listado-provincias-agrupadas/listado-provincias-agrupadas.md` sobre el HTML y la foto. Lo que el md no dice (orden, iconos, textos de ayuda de los botones) sale del HTML. Las decisiones de este plan mandan sobre el diseño donde difieran (spinner).
- **API:** `GET /provinces` devuelve `Province[]` (`code`, `name`, `communityCode`) y `GET /autonomous-communities`, `AutonomousCommunity[]` (`code`, `name`). Las dos son públicas, sin paginación, y están programadas en el backend, con 52 provincias y 19 comunidades en las migraciones. Salen ordenadas por nombre y no hay ninguna respuesta ya agrupada: se agrupa en Angular.
- **Código de partida:**
  - No hay ningún servicio `*-api.ts`, ningún `httpResource` ni tests que simulen peticiones: los de la fase 1 son los primeros.
  - `frontend/src/app/shared/ui/components/` tiene `card`, `edit-field`, `page-header` y `table`. `mp-table` solo la usa `territory-list`.
  - `errorMessages()` está en `frontend/src/app/api/api.ts`, y `shared/ui/` no puede importar de `api/` (`features.md`).
  - El login navega a `/`, y es la redirección de `app.routes.ts` la que lleva a `territorio`. Por eso en el login solo cambia el test.
- **Fallo del issue #22 que se resuelve aquí:** `agents_plans/20261216-131038-22-skill-contrato-api/pendiente.md` apunta que «la pantalla de territorio pide municipios sin provincia y el contrato la exige». Desaparece al borrar `territory-list` en la fase 3; la pantalla nueva no pide municipios. También deja resuelto que los datos salieran de `provisional/`.
- **La wiki y el código no coinciden:** `raiz.md` describe las áreas `/tienda` y `/panel` con guards, que todavía no existen. Este plan no las crea: la ruta es `/provincias`, como ha pedido el usuario.
- **Nombres de carpeta en `api/`:** el ejemplo de `api_core.md` usa `product/`, pero la regla es el nombre del controller sin `Controller`. Los controllers son `ProvincesController` y `AutonomousCommunitiesController`, así que las carpetas van en plural.

## Fases
1. [Servicios de lectura](tareas-001.md): deja los servicios de provincias y de comunidades, con sus tests.
2. [Componentes comunes](tareas-002.md): deja el botón, los estados, el panel, el buscador, `mp-resource` y los grupos en `mp-table`. La pantalla de territorio no cambia.
3. [Pantalla, ruta y limpieza](tareas-003.md): deja la pantalla de provincias en `/provincias` y borra todo lo de territorio en Angular.

Lo que queda para otros issues está en [pendiente.md](pendiente.md).

## Decisiones
- **Agrupar en `mp-table`.** La página prepara los grupos y la tabla los pinta: las páginas no tienen estilos propios. La tabla acepta `data` (lista normal) o `groups`, porque los próximos listados serán casi todos normales.
- **Un solo componente de estado, `mp-state-message`**, con variantes `loading`, `error` y `empty`, y sustituye a `mp-loading` en la wiki. Los estados son casi iguales, y `diseno.md` pide en ese caso un componente con modificador. Lo usa `mp-resource` para cargando y error, y la página para vacío y sin resultados.
- **`mp-resource` acepta un recurso o una lista.** Muestra cargando hasta que llegan todos, error si falla alguno y el contenido cuando están todos. «Reintentar» los pide todos. Los mensajes iguales salen una sola vez.
- **Token `ERROR_MESSAGES` (candidata a ADR).** `shared/ui` declara un `InjectionToken` con el tipo `(error: unknown) => string[]`, y `app.config.ts` lo provee una vez con `errorMessages`. Hay una sola copia, las páginas no pasan nada y `ui/` sigue sin importar de `api/`.
- **`mp-panel` nuevo** con zona de arriba, contenido y pie, con el aspecto que `tema.md` ya tenía decidido para los paneles. `mp-table` pierde su tarjeta y su borde.
- **`mp-search-field` nuevo**, con `aria-label` obligatorio. No se amplía `mp-edit-field`, que es del login.
- **Spinner de Material** (`mat-progress-spinner` en `primary-3`, sin aro de fondo), en vez del aro del diseño.
- **Botón `<button button>`** con CSS propio, como dice `shared.md`.
- **Se quita la selección de filas de `mp-table`:** nadie la usará cuando se borre territorio.
- **Página en `features/province/`**, porque la opción del menú es «Provincias».
- **Orden:** comunidades por nombre y provincias por código, siempre con las reglas del español (`localeCompare` con `'es'`), para que las tildes no manden nombres al final.
- **Recuento:** siempre la frase completa, con singular y plural («8 provincias en 1 comunidad autónoma»).
- **Visibilidad:** el buscador se ve en todos los estados; el pie, solo cuando hay filas.
- **Ancho máximo del buscador:** 380px, como posición 2 de `$layout-widths`, porque no se permiten medidas sueltas.
- **Variantes de `mp-column`**, como en el HTML: una para el código (`gray-4`, columna estrecha) y otra para el nombre (peso 600).
- **`getProvinces()` sin filtro por comunidad:** la API lo admite, pero nadie lo usaría.
- **`data-testid`** en el buscador, los botones, las filas, los grupos y cada estado, para los futuros tests `e2e` (`tests.md`).

## Documentación
- **Fase 2 · `agents_wiki/frontend/arquitectura/estructura/shared.md`:**
  - Filas nuevas en la tabla: `mp-panel`, `mp-search-field` y `mp-state-message`. Esta última sustituye a la de `mp-loading` y dice spinner (`mat-progress-spinner`), no barra.
  - `mp-resource`: por dentro usa `mp-state-message`; recibe uno o varios `httpResource`.
  - `mp-table`: lista normal o filas agrupadas.
  - El token `ERROR_MESSAGES`: qué es, dónde se provee y que los tests de `mp-resource` dan una función falsa.
- **Fase 2 · `agents_wiki/frontend/arquitectura/estructura/tema.md`:**
  - En «Estados», la regla nueva: los estados de error de una pantalla o listado van con fondo neutro, icono `danger-4` y título `danger-2`; los avisos pequeños siguen con fondo `danger-9`.
  - El panel pasa de «Pendiente de aplicar» a «Usos».
  - Botones deshabilitados: fondo `gray-8` y texto `gray-6`.
  - `$layout-widths`, posición 2: 380px, el ancho máximo del buscador.
- **Fase 2 · `agents_wiki/frontend/arquitectura/estructura/raiz.md`:** en `app.config.ts`, el proveedor de `ERROR_MESSAGES`.
- **Fase 2 · `agents_wiki/general/decisiones/ADR.md`:**
  - En «Escala nueva: anchos de la estructura del panel», añadir los 380px del buscador junto a los 256px del menú (contexto, decisión y consecuencias).
  - Entrada nueva, con la fecha en que se aplique:

    ```markdown
    ## [AAAA-MM-DD] `shared/ui` recibe lo que necesita de la API con un token
    **Contexto:** `mp-resource` enseña los mensajes de error, pero `errorMessages()` está en `api/`, y `shared/ui/` no puede importar de ahí.
    **Decisión:** `shared/ui` declara el `InjectionToken` `ERROR_MESSAGES` con el tipo de la función, y `app.config.ts` lo provee una vez con `errorMessages`.
    **Alternativas descartadas:** copiar la función dentro de `mp-resource`, porque habría que cambiar las dos a la vez; que la pase cada página, porque se repite en todas; llevar `mp-resource` a `shared/common`, porque es genérico.
    **Consecuencias:** un componente de `ui/` que necesite algo de la app lo pide con un token; sus tests dan uno falso.
    ```
- **Fase 2 · `docs/output/listado-provincias-agrupadas/listado-provincias-agrupadas.md`:** en «Estado de carga», `mat-progress-spinner` en `primary-3`, sin aro de fondo.
- **Fase 3 · `agents_wiki/frontend/arquitectura/estructura/shared.md`:** `mp-table` ya no lleva `mat-card` por dentro.
- **`AGENTS.md`:** nada.

## Discrepancias con los planes anteriores
Nada: es un proyecto nuevo. El `pendiente.md` del issue #22 no se toca, aunque uno de sus fallos quede resuelto.

## Descartado
- **Agrupar en la página** con una tabla por comunidad: repite la cabecera 19 veces y no es el diseño aprobado.
- **Una tabla propia de provincias:** `mp-table` se quedaría sin uso.
- **Un componente por estado:** ficheros y estilos casi repetidos.
- **Que la página junte las dos peticiones**, o dos `mp-resource` anidados: código repetido en cada página, o dos cargas seguidas.
- **Ampliar `mp-card`** para el panel: mezcla la tarjeta plegable con el panel de listados.
- **Spinner propio en CSS:** el usuario prefiere el de Material.
- **`features/territory/province`:** hoy solo hay una opción del menú.
- **Todo en una o dos fases:** cada revisión sería demasiado grande.

## Fuera de alcance
- Versión móvil: se hará con el menú lateral en móvil.
- Paginación.
- Las pantallas de «Nueva provincia» y «Comunidades autónomas»: sus botones quedan deshabilitados.
- La seguridad del backend y las áreas `/tienda` y `/panel`.
- Montar `tests/` con Playwright: aquí solo se dejan los `data-testid`.
- Lo apuntado en [pendiente.md](pendiente.md).
