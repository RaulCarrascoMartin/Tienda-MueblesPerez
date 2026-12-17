---
description: Lo que se aplaza del issue #23, cambiar los tipos de territorio escritos a mano por los generados desde el contrato.
sources:
  - resource: tareas.md
---

# Lo que queda pendiente tras el issue #23

Nada de aquí se aplica con `/do-planificar-aplicar`: es para hacerlo más adelante, en otro issue.

## Intención
El issue #23 pide, en su punto 4, cambiar los tipos de `features/territory/provisional/territory.model.ts` por los generados. El usuario decidió aplazarlo, porque esos tipos hacen falta tal cual para la entrega. Esto es lo que no se debe perder.

## Contexto
- `frontend/src/app/features/territory/provisional/territory.model.ts` declara a mano `AutonomousCommunity`, `Province` y `Municipality`. Coinciden campo a campo con los esquemas de `backend/src/main/resources/openapi.yaml` (líneas 504, 556 y 574). Su comentario ya dice que se sustituirán por los de `api/generated/`.
- Lo importan:
  - `territory-provisional-data.ts`;
  - `pages/territory-list/territory-list.ts`;
  - `pages/territory-list/territory-list.spec.ts`.
- Con el #23 hecho, los mismos tipos se generan en `src/app/api/generated/` y se importan desde allí (ver [tareas.md](tareas.md)).

## Lo que hay que hacer
- Cambiar los imports de los tres ficheros para que traigan los tipos de `src/app/api/generated`.
- Borrar `territory.model.ts`.
- Comprobar que `npm run build` y `npm test -- --watch=false` siguen pasando.

Conviene hacerlo junto con la conexión a la API real (issue #24), cuando dejen de usarse los datos de `provisional/`.
