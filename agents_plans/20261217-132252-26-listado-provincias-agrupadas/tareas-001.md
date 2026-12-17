---
description: Servicios de lectura de provincias y de comunidades autónomas con httpResource, y sus tests.
---

# Fase 1 · Servicios de lectura

Deja en `frontend/src/app/api/` los dos servicios que piden los datos reales. Ninguna pantalla los usa todavía.

- [✅] Crear `api/provinces/provinces-api.ts` con la clase `ProvincesApi` y `getProvinces()`.
  - `@Injectable({ providedIn: 'root' })`; devuelve un `httpResource<Province[]>` a `apiUrl('provinces')`.
  - El tipo `Province` sale de `api/generated/model/models`.
  - Sin parámetros: el filtro `communityCode` de la API no se usa.
- [✅] Crear `api/autonomous-communities/autonomous-communities-api.ts` con la clase `AutonomousCommunitiesApi` y `getAutonomousCommunities()`, igual que el anterior, a `apiUrl('autonomous-communities')` y con el tipo `AutonomousCommunity`.
- [✅] Crear `provinces-api.spec.ts` y `autonomous-communities-api.spec.ts`, cada uno en la carpeta de su servicio.
  - Con `provideHttpClient()`, `provideHttpClientTesting()` y `HttpTestingController`.
  - Comprueban que se hace un `GET` a la URL correcta, que el recurso acaba con los datos recibidos y que, con una respuesta de error, acaba en error.
- [✅] Comprobar que todo funciona, desde `frontend/`: `npm run build` y `npm test -- --watch=false` terminan sin errores.
