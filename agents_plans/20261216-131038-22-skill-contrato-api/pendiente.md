---
description: Lo que queda abierto tras terminar el issue #22 (las skills del contrato y de tests): los fallos que encontró la revisión del contrato y lo que falta para los tests api y e2e.
sources:
  - resource: tareas.md
  - resource: /agents_wiki/general/tests/tests.md
---

# Lo que queda abierto tras el issue #22

Nada de aquí se aplica con `/do-planificar-aplicar`: son temas para issues nuevos, que todavía no existen.

## Intención
El issue #22 pedía dos skills: `/do-contrato-api` (plan en `tareas.md`, con sus 4 tareas en ✅) y `/do-tests`, que se planificó en el chat el 17/12/2026 y no tiene fichero de plan. Las dos están hechas. Al probar la primera salieron fallos del proyecto que no son de este issue, y la segunda deja fuera dos tipos de test hasta que se puedan ejecutar. Esto es lo que no se debe perder.

## Contexto
- **Hecho en el #22:** `/do-contrato-api`, su uso desde `/do-crud`, `/do-tests` y su documentación (`AGENTS.md` y `docs/guia_wiki.md`). Además, las dos pantallas de ejemplo de `docs/output/` pasaron a `.claude/skills/do-mockup/examples/`, porque `do-mockup` las usa como modelo.
- **Aparte:** el issue #23 (tipos de Angular generados desde el contrato) está abierto y no es de este issue.
- **`/do-tests`:** escribe solo tests `unit` y `arch`, los ejecuta con `./mvnw package` y, si un test falla por el código, ofrece repararlo con `/do-programar` o lo deja en `docs/fallos_tests.md`. No hace tests `api`, `e2e` ni unitarios de Angular.
- **Lo que no existe:** la carpeta `tests/` con Playwright, donde la wiki pone los tests `api` y `e2e`. Las órdenes `npm run test:api` y `npm run test:e2e` todavía no se pueden ejecutar. `/do-crud` ya lo tiene en cuenta: si no existe `tests/`, deja esos tests fuera y lo avisa.
- **Angular:** `tests.md` no habla de los tests unitarios de Angular, aunque existen `*.spec.ts` en `frontend/src`. La web del curso tampoco los pide.

## Los fallos encontrados
Los encontró `/do-contrato-api revisar todo` el 16/12/2026. Cada uno va en su propio issue, o se juntan los menores en uno (decisión del equipo). Se crean con `/do-git-flow issue-create "título" "descripción" bug`.

| Fallo | Dónde | Comprobado |
|---|---|---|
| Cualquiera puede crear, cambiar y borrar comunidades, provincias y municipios: el contrato lo reserva a trabajadores (401 y 403) y no hay Spring Security | Los tres controladores de `territory/internal/controller/` y `backend/pom.xml` | Sí, leyendo el código |
| La pantalla de territorio pide municipios sin provincia y el contrato la exige: dará 400 con la API real | `frontend/src/app/features/territory/pages/territory-list/territory-list.ts:23` | Sí, leyendo el código |
| `/hola` está en el contrato y ningún controlador lo implementa | `backend/src/main/resources/openapi.yaml:20` | Sí, leyendo el código |
| Borrar un municipio nunca da el 409 del contrato. Hoy no tiene efecto: ninguna tabla depende de los municipios | `TerritoryServiceImpl.java:128` | Sí, leyendo el código |
| Crear dos veces el mismo código a la vez daría un 500 en vez de un 409 | `TerritoryServiceImpl.java:38` y `TerritoryExceptionHandler.java` | No: deducido, sin ejecutar |
| Los errores no rellenan `type` ni `instance`, y podrían salir como `null` | `GlobalExceptionHandler.java` y `TerritoryExceptionHandler.java` | A medias: no se rellenan; lo de `null` es deducido |

El primero es el más importante. Depende del login y del módulo `users`, con preguntas abiertas en `docs/pendiente.md` (Q60 y Q61), así que conviene planificarlo antes de programarlo.

También hay dos desfases en `docs/guia_wiki.md` que se vieron al investigar: no explicaba `/do-crud` y su último apartado dice que faltan en `AGENTS.md` las órdenes del backend, que ya están. Comprobar si siguen así.

## Tests `api` y `e2e`: lo que falta para poder hacerlos
Decidido al planificar `/do-tests` el 17/12/2026: la skill hace solo `unit` y `arch`. Los tests `api` y `e2e` quedan fuera hasta que se puedan ejecutar. Lo que falta, en orden:
1. **Montar `tests/`** en la raíz del repositorio, con `package.json`, `playwright.config.ts` y los dos proyectos de Playwright (`api` y `e2e`). Añade dependencias, así que antes hay que leer `agents_wiki/general/tecnologia/tecnologia.md`.
2. **Poder levantar la aplicación del worktree con la base de datos recién borrada.** La wiki (`tests.md`) lo exige y el tema 6 de la web lo hace con `devops-desktop.sh` (`undeploy`, `delete-db`, `deploy`). Ese script no está en el repositorio: solo hay `scripts/issue_*.sh` y `lib_project.sh`.
3. **Decidir cómo carga el `.env` del worktree y el puerto** (`FRONTEND_PORT`, 4200 por defecto), como pide `tests.md`.
4. **Poner `data-testid` en el frontend** para los tests `e2e`, que nunca seleccionan por clase CSS. Las pantallas actuales no los tienen.
5. **Que haya endpoints reales y la API conectada al frontend** (los datos de territorio salen hoy de `provisional/`), para que `api` y `e2e` prueben algo real. Se solapa con el issue #23 y con los fallos de seguridad de la tabla de arriba.
6. **Cambiar la skill:** cuando exista `tests/`, que `/do-tests` incluya `api` y `e2e` por sí sola, y que `/do-git-flow issue-finish` los ejecute después de `mvn package`, como dice el tema 6.

## Decisiones
- Las de `tareas.md` para `/do-contrato-api`.
- `/do-tests` se llama así, funciona como `/do-programar` (revisor y falsadores, topes y oferta de `/do-comprobar-peticion-usuario`), y hace solo `unit` y `arch`.
- Si un test falla por el código, ofrece repararlo con `/do-programar`; si el usuario no quiere, lo deja en `docs/fallos_tests.md`, escrito para que `/do-programar` lo lea después y pregunte cuáles arreglar.
- Los ejemplos de pantallas diseñadas viven en la skill `do-mockup`, no en `docs/output/`.

## Descartado
- **Que `/do-tests` monte `tests/` ella misma:** añade dependencias y alarga el issue.
- **Que `/do-tests` escriba `api` y `e2e` sin poder ejecutarlos:** quedarían tests sin comprobar.
- **Tests unitarios de Angular en `/do-tests`:** la web no los pide y `tests.md` no tiene reglas para ellos.

## Fuera de alcance
- Arreglar en el issue #22 los fallos del código.
- El issue #23.
