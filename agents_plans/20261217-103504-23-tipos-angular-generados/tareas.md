---
description: Generar con openapi-generator los modelos de Angular desde openapi.yaml en src/app/api/generated/, sin subirlos a git y antes de build, start y test.
sources:
  - resource: pendiente.md
  - resource: /agents_wiki/frontend/arquitectura/estructura/api_core.md
  - resource: /agents_wiki/general/tecnologia/tecnologia.md
  - resource: /backend/pom.xml
---

# Generar los tipos de Angular desde el contrato de la API

Montar en el frontend la generación de los modelos de la API desde `backend/src/main/resources/openapi.yaml`, como ya dice la wiki, para que los tipos de Angular salgan siempre del contrato.

## Intención
El issue #23 parte de que la wiki dice que los modelos de Angular se generan desde `openapi.yaml` en `src/app/api/generated/` (`agents_wiki/frontend/arquitectura/estructura/api_core.md` y `agents_wiki/frontend/arquitectura/arquitectura.md`), pero no está montado. No hay generador en el frontend, no existe `src/app/api/` y los tipos de territorio están escritos a mano. Se quiere que exista la generación, que se ejecute sola y que no pueda desincronizarse con el contrato.

Cambiar los tipos escritos a mano por los generados (punto 4 de la issue) queda aplazado: esos tipos hacen falta tal cual para la entrega. Está apuntado en [pendiente.md](pendiente.md).

## Contexto
- **Contrato:** `backend/src/main/resources/openapi.yaml`, OpenAPI 3.0.3, `info.version` 1.2.0.
  - Tiene 8 esquemas: `Problem`, `Page`, `AutonomousCommunity`, `AutonomousCommunityUpdate`, `Province`, `ProvinceUpdate`, `Municipality` y `MunicipalityUpdate` (líneas 455-590).
  - Todos los campos son `string`, salvo `Page.totalElements` (`int64`) y los `uri` de `Problem`.
  - No usa `oneOf`, `allOf`, `nullable`, `enum` ni `$ref` externos.
  - `Page.content.items` es un esquema libre (`{}`).
- **Backend:** `openapi-generator-maven-plugin` 7.28.0 (`backend/pom.xml`, propiedad `openapi-generator.version`, línea 33; plugin en las líneas 108-140), con el generador `spring` y el sufijo `Dto`. Lo generado sale en `target/`, que `.gitignore` ignora, así que no se sube.
- **Frontend (`frontend/`):**
  - Usa Angular ^22.3, TypeScript ~6.0 y Vitest (builder `@angular/build:unit-test`). `packageManager` es npm@11.20.0 y `.nvmrc` fija Node 22.22.3.
  - Sus scripts son `ng`, `start`, `build`, `watch` y `test`. No hay `pre*`, generador ni dependencia de OpenAPI.
  - En `angular.json` no hay pasos previos al build.
  - `tsconfig.app.json` incluye `src/**/*.ts`, así que lo generado entra en la compilación.
  - `tsconfig.json` tiene `isolatedModules`, `noPropertyAccessFromIndexSignature` y `noImplicitOverride`. Lo generado tiene que compilar con ellos: con `isolatedModules`, los tipos se reexportan con `export type`.
  - No hay ESLint (solo Prettier) ni CI (`.github/` no existe).
  - Ni `frontend/.gitignore` ni el de la raíz mencionan `generated`.
- **Tipos escritos a mano:** `frontend/src/app/features/territory/provisional/territory.model.ts` (`AutonomousCommunity`, `Province`, `Municipality`) coincide campo a campo con el contrato. Lo importan:
  - `territory-provisional-data.ts`;
  - `pages/territory-list/territory-list.ts`;
  - `pages/territory-list/territory-list.spec.ts`.

  En este issue no se tocan.
- **Wiki:**
  - `agents_wiki/general/tecnologia/tecnologia.md` ya fija `openapi-generator` para el backend y para el cliente de Angular.
  - `api_core.md` dice que solo se genera `generated/` (los tipos de los DTO) y que los servicios `<controller>-api.ts` se escriben a mano.
  - `AGENTS.md` dice «El código generado de la API no se edita: cambia `openapi.yaml` y ejecuta `mvn compile`», que solo habla del backend.

## Tareas
- [✅] Añadir `@openapitools/openapi-generator-cli` a las `devDependencies` de `frontend/package.json`, con la versión exacta, sin `^` ni `~`, y actualizar `package-lock.json` con `npm install`.
  - Crear `frontend/openapitools.json` con el generador fijado en `7.28.0`, el mismo que `openapi-generator.version` del backend.
  - Hecho cuando `npx openapi-generator-cli version` en `frontend/` dice `7.28.0`.
- [✅] Crear el script `generate:api` en `frontend/package.json`. Lee `../backend/src/main/resources/openapi.yaml` y genera **solo los modelos** en `frontend/src/app/api/generated/`:
  - con el generador `typescript-angular`, sin servicios, sin `api.module` y sin ficheros de configuración;
  - con los tipos llamados como en el contrato (`AutonomousCommunity`, `Province`, `ProvinceUpdate`…), sin sufijo;
  - con los ficheros en kebab-case (`autonomous-community.ts`, `province-update.ts`…);
  - con un índice, de modo que los tipos se importan desde `src/app/api/generated` (por ejemplo, `import { Province } from '../../api/generated'`).

  Si hace falta, la configuración del generador va en `openapitools.json`, en vez de una línea de órdenes larga. Las opciones exactas se comprueban al aplicarlo.

  Hecho cuando, al borrar la carpeta y ejecutar `npm run generate:api`, sale un fichero kebab-case por esquema más el índice, y nada más.
- [✅] Añadir `prebuild`, `prestart` y `pretest` en `frontend/package.json`, que ejecuten `npm run generate:api`. Hecho cuando `npm run build`, `npm start` y `npm test` regeneran la carpeta sin hacer nada más, aunque no exista.
- [✅] Ignorar lo generado: añadir `/src/app/api/generated/` a `frontend/.gitignore`. Si el generador deja `.openapi-generator/` u otros restos fuera de esa carpeta, ignorarlos también o evitar que se creen. Hecho cuando, después de generar, `git status` no muestra nada generado.
- [✅] Comprobar que todo funciona, desde `frontend/`:
  1. Borrar `src/app/api/generated/` y ejecutar `npm ci`.
  2. Ejecutar `npm run build` y `npm test -- --watch=false`: tienen que pasar los dos, con los tipos regenerados y compilando con el `tsconfig` estricto.
  3. Comprobar con `git status` que lo generado no aparece.
  4. Comprobar que `territory.model.ts` y sus tres importadores no han cambiado.

## Decisiones
- **Proyecto nuevo**, no continúa el plan del #22, que deja el #23 fuera de su alcance.
- **Herramienta: `openapi-generator`**, con el generador `typescript-angular` y solo los modelos. Es la que fija `tecnologia.md` y la que usa el backend. Necesita Java, que el proyecto ya exige.
- **Versión: 7.28.0**, la misma que el backend, para que los dos lados lean el contrato igual. El paquete npm va con la versión exacta.
- **Lo generado no se sube a git** y se genera al compilar, igual que el backend con `target/`. Así nunca se desincroniza con el contrato. **Candidata a ADR.**
- **Se genera solo antes de `build`, `start` y `test`** (`prebuild`, `prestart` y `pretest`) y a mano con `npm run generate:api`. Las órdenes de `AGENTS.md` siguen sirviendo igual.
- **Los tipos se llaman como en el contrato**, sin sufijo `Dto`, porque son los nombres que ya usa el frontend.
- **Los ficheros van en kebab-case, con un índice**, como el resto de Angular.
- **`territory.model.ts` no se toca:** sus tipos son temporales para la entrega. El cambio queda en [pendiente.md](pendiente.md).
- **Al cerrar el issue** no se edita el texto de la issue #23. El resumen o el commit de cierre dicen que el punto 4 se aplaza y dónde está apuntado.
- **Plan solo de este issue.**

## Documentación
- `AGENTS.md`: en «Órdenes», añadir `npm run generate:api`, que genera los modelos de la API y que `build`, `start` y `test` lanzan solos. En la línea «El código generado de la API no se edita…», añadir que en el frontend se regenera con `npm run generate:api`.
- `agents_wiki/frontend/arquitectura/estructura/api_core.md`: con qué se genera `generated/` (`npm run generate:api`, `openapi-generator` 7.28.0, solo modelos, nombres del contrato, ficheros kebab-case e índice). Que se regenera solo antes de `build`, `start` y `test`, que no se sube a git y que se importa desde `api/generated`.
- `agents_wiki/frontend/tecnologia/tecnologia.md`: `@openapitools/openapi-generator-cli` fijado en 7.28.0 en `openapitools.json`, y que compilar o probar el frontend necesita Java, porque el generador lo usa.
- `agents_wiki/general/decisiones/ADR.md`: entrada nueva:

  ```markdown
  ## [AAAA-MM-DD] Los modelos de Angular se generan al compilar y no se suben
  **Contexto:** la wiki decía que los tipos de Angular se generan desde `openapi.yaml`, pero no había generador y los tipos se escribían a mano.
  **Decisión:** `openapi-generator` 7.28.0 (el mismo que el backend), con el generador `typescript-angular`, genera solo los modelos en `frontend/src/app/api/generated/` con `npm run generate:api`. `prebuild`, `prestart` y `pretest` lo lanzan solo. La carpeta está en `.gitignore`.
  **Alternativas descartadas:** `openapi-typescript`, porque no es la herramienta que fija la wiki y saca todos los tipos en un fichero; subir lo generado a git, porque se puede desincronizar con el contrato; generar solo a mano, porque es fácil olvidarse.
  **Consecuencias:** compilar o probar el frontend necesita Java. Los tipos nunca se editan a mano.
  ```

## Descartado
- **`openapi-typescript`:** va contra `tecnologia.md` (sería una excepción a la wiki) y saca los tipos en un solo fichero (`components['schemas']['Province']`).
- **Subir lo generado a git:** se puede desincronizar con el contrato y es distinto de lo que hace el backend.
- **Generar solo a mano:** es fácil olvidarse de regenerar.
- **El sufijo `Dto`**, como en el backend: obligaría a renombrar los usos en las pantallas y los tests.
- **Los ficheros en camelCase**, como los saca el generador por defecto: no siguen el estilo de Angular.
- **Una entrada en `docs/pendiente.md` o un issue nuevo** para lo aplazado: va en el `pendiente.md` de este plan.
- **Editar el texto de la issue #23** para quitar el punto 4: basta con contarlo al cerrar.

## Fuera de alcance
- **Cambiar `features/territory/provisional/territory.model.ts`** por los tipos generados: está en [pendiente.md](pendiente.md).
- **Conectar las pantallas con la API real** y escribir los servicios `<controller>-api.ts` (issue #24).
- **Montar CI o un Dockerfile del frontend.**
