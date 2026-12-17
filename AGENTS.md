# Muebles Pérez

Tienda de muebles online con una tienda pública y un panel para trabajadores; proyecto final de DAW.

## Órdenes
- Frontend, desde `frontend/`: `npm ci` (instala las dependencias), `npm run build` (compila) y `npm test -- --watch=false` (pruebas unitarias, una sola vez). `npm run generate:api` genera los modelos de la API; `build`, `start` y `test` lo lanzan solos.
- Backend, desde `backend/`: `./mvnw compile` (compila y genera el código de la API), `./mvnw package` (compila y pasa los tests `unit` y `arch`, sin Docker) y `./mvnw test` (solo los tests). Requiere Java 25.
- El código generado de la API no se edita: cambia `openapi.yaml` y ejecuta `mvn compile`; en el frontend se regenera con `npm run generate:api`.

## Convenciones
- Los ficheros markdown y las skills se escriben en español.
- El código y los tests van en inglés (clases, tablas, endpoints, métodos y variables).
- Los métodos y las variables Java van en `lowerCamelCase` (`findByEmail`); las clases, en `UpperCamelCase`.
- Git (títulos de issues, mensajes de commit, ramas y slugs), la interfaz web y los PDF van en español.
- Los importes son `BigDecimal` en Java y `DECIMAL(12,2)` en MariaDB; nunca `double`.
- API first: escribe `openapi.yaml` antes que el código.
- El contrato de la API (`openapi.yaml`) se diseña y se revisa con `/do-contrato-api`.
- Los tests `unit` y `arch` del backend se escriben con `/do-tests`.
- Los mensajes de las integraciones externas mantienen los nombres de campo de su contrato.
- Se planifica con `/do-planificar`, que guarda los planes en `agents_plans/`, y se aplican con `/do-planificar-aplicar`.
- Se programa con `/do-programar` y lo hecho se compara con la petición con `/do-comprobar-peticion-usuario`.
- Si el usuario pide a propósito algo que incumple una regla de la wiki, se apunta como excepción y la regla se cambia con `/do-revisar-wiki`. Los «Límites» nunca admiten excepción.
- Las reglas van en `agents_wiki/`, no en skills; las skills del proyecto son `do-` y van en `.claude/skills/`.

## Límites
- El git de este repositorio pasa solo por `/do-git-flow` (no uses `git-flow` ni `git-auto`); fuera de ella, solo órdenes git de consulta.
- No uses `git pull`, `--force`, `--no-verify`, `stash` ni `rebase`.
- Nunca trabajes en `main`; la rama de integración es `develop`.
- No guardes ni registres en logs datos de tarjeta.
- No subas secretos reales: el repositorio es público.
- No crees ficheros `CLAUDE.md`: las instrucciones van en `AGENTS.md`.

## Documentación del proyecto
Explora primero el código que toca la tarea. Después lee el documento que necesite.

General:
- `agents_wiki/general/producto/producto.md`: antes de escribir o revisar una especificación, o de nombrar un concepto del dominio (tiene el glosario).
- `agents_wiki/general/tecnologia/tecnologia.md`: antes de añadir una dependencia.
- `agents_wiki/general/arquitectura/arquitectura.md`: antes de crear cualquier clase o fichero.
- `agents_wiki/general/tests/tests.md`: antes de escribir, cambiar o ejecutar un test.
- `agents_wiki/general/despliegue/despliegue.md`: antes de tocar el despliegue o la configuración.
- `agents_wiki/general/despliegue/desarrollo.md`: antes de levantar la aplicación o sus tests en local, o de usar git.
- `agents_wiki/general/despliegue/produccion.md`: antes de tocar producción.
- `agents_wiki/general/decisiones/ADR.md`: antes de tomar una decisión de diseño o de proponer un cambio de arquitectura.

Backend:
- `agents_wiki/backend/tecnologia/tecnologia.md`: antes de añadir una dependencia al backend.
- `agents_wiki/backend/arquitectura/arquitectura.md`: antes de tocar el backend.
- `agents_wiki/backend/arquitectura/capas/controller.md`: antes de tocar controladores o DTOs.
- `agents_wiki/backend/arquitectura/capas/application.md`: antes de tocar casos de uso, `<Nombre>ModuleImpl` o transacciones.
- `agents_wiki/backend/arquitectura/capas/domain.md`: antes de tocar modelos, objetos de valor o la validación.
- `agents_wiki/backend/arquitectura/capas/persistence.md`: antes de tocar DAOs, repositorios, mappers o consultas.
- `agents_wiki/backend/arquitectura/datos.md`: antes de tocar el esquema, las migraciones o las entidades.
- `agents_wiki/backend/arquitectura/api_seguridad.md`: antes de tocar endpoints, errores o autenticación.
- `agents_wiki/backend/integraciones/integraciones.md`: antes de trabajar en una integración con VISA, el banco, la fábrica o RabbitMQ.

Frontend:
- `agents_wiki/frontend/tecnologia/tecnologia.md`: antes de añadir una dependencia al frontend.
- `agents_wiki/frontend/arquitectura/arquitectura.md`: antes de tocar el frontend.
- `agents_wiki/frontend/arquitectura/estructura/raiz.md`: antes de crear ficheros en `src/` o tocar las rutas raíz.
- `agents_wiki/frontend/arquitectura/estructura/api_core.md`: antes de tocar `api/` o `core/`.
- `agents_wiki/frontend/arquitectura/estructura/shared.md`: antes de tocar `shared/`.
- `agents_wiki/frontend/arquitectura/estructura/features.md`: antes de tocar una funcionalidad del frontend.
- `agents_wiki/frontend/arquitectura/estructura/styles.md`: antes de tocar el SASS o el tema de Material.
- `agents_wiki/frontend/arquitectura/estructura/diseno.md`: antes de crear un componente, una clase global, un layout o un diálogo, o de decidir cómo se nombran los estilos.
- `agents_wiki/frontend/arquitectura/estructura/tema.md`: antes de elegir colores, fuentes, tamaños, radios o bordes, o de crear avisos de estado.
- `agents_wiki/frontend/arquitectura/estilos/estilos.md`: solo de consulta (material del curso, no son reglas): el porqué o un ejemplo.
- `agents_wiki/frontend/arquitectura/estilos/carpetas_angular.md`: solo de consulta (material del curso, no son reglas): carpetas de `src/` en Angular y dependencias permitidas, según el curso.
- `agents_wiki/frontend/arquitectura/estilos/dialogos.md`: solo de consulta (material del curso, no son reglas): diálogos con `MatDialog` y servicios de mensaje o confirmación, según el curso.
- `agents_wiki/frontend/arquitectura/estilos/examples/dialogosExample.md`: solo de consulta (material del curso, no son reglas): el código de ejemplo de los diálogos.
- `agents_wiki/frontend/arquitectura.md`: solo de consulta (material del curso, no son reglas): la arquitectura del front tal como la explica el curso, con su app de ejemplo.
- `agents_wiki/frontend/dialogos.md`: solo de consulta (material del curso, no son reglas): los diálogos del curso, con el marco `mlt-dialogo`.
- `agents_wiki/frontend/recurso-y-tabla.md`: solo de consulta (material del curso, no son reglas): `mlt-recurso` y `mlt-tabla` del curso.
- `agents_wiki/frontend/glosario.md`: solo de consulta (material del curso, no son reglas): las palabras propias del front del curso.
- `agents_wiki/frontend/ADR.md`: solo de consulta (material del curso, no son reglas): las decisiones de la arquitectura del front del curso.
- `agents_wiki/frontend/sistema-diseno/TEMA.md`: solo de consulta (material del curso, no son reglas): el sistema de diseño del curso: índice de BEM, tokens, globales, layouts y carpetas de SASS.
- `agents_wiki/frontend/sistema-diseno/ADR.md`: solo de consulta (material del curso, no son reglas): las decisiones del sistema de diseño del curso.
- `agents_wiki/frontend/sistema-diseno/bem.md`: solo de consulta (material del curso, no son reglas): BEM, bloques, elementos y modificadores del sistema de diseño del curso.
- `agents_wiki/frontend/sistema-diseno/estructura-carpetas.md`: solo de consulta (material del curso, no son reglas): las seis carpetas de `src/styles` del curso.
- `agents_wiki/frontend/sistema-diseno/globales.md`: solo de consulta (material del curso, no son reglas): las clases globales `g--` del curso.
- `agents_wiki/frontend/sistema-diseno/glosario.md`: solo de consulta (material del curso, no son reglas): las palabras del sistema de diseño del curso.
- `agents_wiki/frontend/sistema-diseno/layout.md`: solo de consulta (material del curso, no son reglas): los bloques de layout `l-` del curso.
- `agents_wiki/frontend/sistema-diseno/material-tokens.md`: solo de consulta (material del curso, no son reglas): la personalización de Angular Material con tokens, según el curso.
- `agents_wiki/frontend/sistema-diseno/tokens.md`: solo de consulta (material del curso, no son reglas): los tokens de sistema del curso.

Preguntas abiertas:
- `docs/pendiente.md`: antes de dar por hecho algo que los documentos anteriores no resuelven.
