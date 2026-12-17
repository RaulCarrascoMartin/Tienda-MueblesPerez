---
description: Página de provincias agrupadas en /provincias, cambio de rutas y menú, y borrado de la pantalla provisional de territorio.
---

# Fase 3 · Pantalla, ruta y limpieza

Deja la pantalla de provincias funcionando con la API en `/provincias` y quita de Angular todo lo de territorio. Las rutas de ficheros son desde `frontend/src/app/`.

- [✅] Crear la página `ProvinceList` en `features/province/pages/province-list/` (`.ts`, `.html` y `.spec.ts`, sin `.scss`) y `features/province/pages/province.routes.ts`, que la carga en `''` con `loadComponent`.
  - Pide los datos con `ProvincesApi` y `AutonomousCommunitiesApi`. El nombre de cada comunidad se busca por `communityCode`.
  - Agrupa con señales calculadas. Comunidades por nombre y provincias por código, con `localeCompare(..., 'es')`. Solo salen las comunidades que tienen provincias.
  - `mp-page-header` con «Provincias» y los dos botones deshabilitados:
    - «Nueva provincia»: principal, icono `add`, `title` «Se activará cuando exista la pantalla para crear una provincia.», `data-testid="new-province-button"`.
    - «Comunidades autónomas»: secundario, icono `map`, `title` «Se activará cuando exista la pantalla de comunidades autónomas.», `data-testid="autonomous-communities-button"`.
  - Un `mp-panel` con el buscador arriba, `mp-resource` con los dos recursos en medio y el recuento al pie. El buscador se ve en todos los estados; el pie, solo si hay filas.
- [✅] Programar el buscador de la página.
  - `mp-search-field` con el texto «Buscar provincia o código…» y `ariaLabel` «Buscar provincia o código».
  - Filtra con cada pulsación por código, nombre de provincia y nombre de comunidad, sin tildes ni mayúsculas (NFD) y sin los espacios de los extremos.
  - Oculta los grupos sin coincidencias y actualiza el número de cada grupo y el recuento.
- [✅] Programar los estados y el recuento de la página.
  - Cargando: «Cargando provincias…». Error: título «No se han podido cargar las provincias», mensajes y «Reintentar» (los pone `mp-resource`).
  - Vacío: icono `location_off` y «Todavía no hay provincias registradas.», sin botón.
  - Sin resultados: icono `search_off`, «No hay provincias que coincidan con «**‹búsqueda›**».» y «Borrar búsqueda», que vacía el campo y le devuelve el foco. `data-testid`: `state-no-results` y `clear-search-button`.
  - Recuento: «52 provincias en 19 comunidades autónomas», con singular y plural en las dos partes y la misma frase al buscar; `aria-live="polite"` y `data-testid="province-count"`.
- [✅] Escribir `province-list.spec.ts`, con las peticiones simuladas.
  - Agrupa y ordena bien: «Ávila» y «Álava» no van al final.
  - Busca por código, por provincia y por comunidad, sin tildes ni mayúsculas, y actualiza los recuentos, también en singular.
  - Sin resultados, y «Borrar búsqueda» con el foco de vuelta en el buscador.
  - Cargando, vacío, error y «Reintentar», que vuelve a hacer las dos peticiones.
  - Los dos botones están deshabilitados y tienen su `title`.
- [✅] Cambiar `/territorio` por `/provincias`.
  - `app.routes.ts`: la ruta (con `PROVINCE_ROUTES`), la redirección por defecto y la de `'**'`.
  - `shared/common/side-menu/side-menu.html`: enlace a `/provincias` y texto «Provincias», sin icono. Actualizar `side-menu.spec.ts`.
  - `shared/common/login/login.spec.ts`: después de entrar, la ruta es `/provincias`. `login.ts` no cambia, porque ya navega a `/`.
- [✅] Borrar `features/territory/` entera: `provisional/`, `territory-list` y `territory.routes.ts`, con sus tests.
  - Cambiar también el texto de ejemplo «Territorio» en `card.spec.ts` y `page-header.spec.ts`.
  - Hecho cuando `territor` no aparece en `frontend/src/` fuera de `api/generated/`.
  - Con esto desaparece el fallo «La pantalla de territorio pide municipios sin provincia» del `pendiente.md` del issue #22.
- [✅] Quitar de `mp-table` lo que se queda sin uso: `selected`, `selectedRow`, el cursor de mano, el color al pasar el ratón y el de fila seleccionada, y la tarjeta con su borde (el borde lo pone `mp-panel`). Actualizar sus tests, manteniendo los de `data` y los de `groups`.
- [✅] Comprobar que todo funciona.
  - Desde `frontend/`, `npm run build` y `npm test -- --watch=false` terminan sin errores.
  - Con la base de datos, el backend y `npm start` levantados como dice `agents_wiki/general/despliegue/desarrollo.md`: entrar por el login lleva a `/provincias`, salen 52 provincias en 19 comunidades y se parece a la foto del diseño.
  - Buscar «avila», «46» y «andalucia»; buscar algo que no existe y borrar la búsqueda.
  - Parar el backend, recargar y ver el error; levantarlo y pulsar «Reintentar».
  - `/territorio` y cualquier ruta desconocida llevan a `/provincias`.
