# Guía de la wiki del proyecto

Para el equipo de Muebles Pérez. Explica qué hay en la wiki, cómo se lee y cómo se mantiene.

## La idea en un minuto

La wiki es la documentación que usamos nosotros y los agentes de IA. En vez de un documento enorme, hay un índice corto y varios documentos pequeños. El agente lee el índice siempre y abre los demás solo cuando la tarea lo pide.

| Dónde | Qué contiene | ¿Manda hoy? |
|---|---|---|
| `AGENTS.md` | Órdenes, convenciones, límites e índice de la wiki | Sí |
| `agents_wiki/` | Cómo es el proyecto, por temas | Sí |
| `agents_plans/` | Planes de lo que se va a hacer o ya se hizo | No: cómo es el proyecto lo dice la wiki |
| `docs/pendiente.md` | Preguntas sin decidir, cada una con su recomendación | No: son propuestas |
| `docs/decidido_1.md` | Registro de la sesión de preguntas, con numeración Q | Es el historial; para trabajar usa la wiki |
| `docs/output/` | El diseño aprobado de cada pantalla, hecho con `/do-mockup` | Sí, para el aspecto de esa pantalla; las reglas generales las pone la wiki |

## Mapa de `agents_wiki/`

Todas las rutas de esta tabla cuelgan de `agents_wiki/`.

| Documento | Léelo antes de... |
|---|---|
| `general/producto/producto.md` | escribir o revisar una especificación, o nombrar un concepto del dominio (tiene el glosario) |
| `general/tecnologia/tecnologia.md` | añadir una dependencia |
| `general/arquitectura/arquitectura.md` | crear cualquier clase o fichero |
| `general/tests/tests.md` | escribir, cambiar o ejecutar un test |
| `general/despliegue/despliegue.md` | tocar el despliegue o la configuración |
| `general/despliegue/desarrollo.md` | levantar la aplicación o sus tests en local, o usar git |
| `general/despliegue/produccion.md` | tocar producción |
| `general/decisiones/ADR.md` | tomar una decisión de diseño o proponer un cambio de arquitectura |
| `backend/tecnologia/tecnologia.md` | añadir una dependencia al backend |
| `backend/arquitectura/arquitectura.md` | tocar el backend |
| `backend/arquitectura/capas/controller.md` | tocar controladores o DTOs |
| `backend/arquitectura/capas/application.md` | tocar casos de uso, `<Nombre>ModuleImpl` o transacciones |
| `backend/arquitectura/capas/domain.md` | tocar modelos, objetos de valor o la validación |
| `backend/arquitectura/capas/persistence.md` | tocar DAOs, repositorios, mappers o consultas |
| `backend/arquitectura/datos.md` | tocar el esquema, las migraciones o las entidades |
| `backend/arquitectura/api_seguridad.md` | tocar endpoints, errores o autenticación |
| `backend/integraciones/integraciones.md` | trabajar en una integración con VISA, el banco, la fábrica o RabbitMQ |
| `frontend/tecnologia/tecnologia.md` | añadir una dependencia al frontend |
| `frontend/arquitectura/arquitectura.md` | tocar el frontend |
| `frontend/arquitectura/estructura/raiz.md` | crear ficheros en `src/` o tocar las rutas raíz |
| `frontend/arquitectura/estructura/api_core.md` | tocar `api/` o `core/` |
| `frontend/arquitectura/estructura/shared.md` | tocar `shared/` |
| `frontend/arquitectura/estructura/features.md` | tocar una funcionalidad del frontend |
| `frontend/arquitectura/estructura/styles.md` | tocar el SASS o el tema de Material |
| `frontend/arquitectura/estructura/diseno.md` | crear un componente, una clase global, un layout o un diálogo, o decidir cómo se nombran los estilos |
| `frontend/arquitectura/estructura/tema.md` | elegir colores, fuentes, tamaños, radios o bordes, o crear avisos de estado |
| `frontend/arquitectura/estilos/estilos.md` | solo de consulta (material del curso, no son reglas): el porqué o un ejemplo |
| `frontend/arquitectura/estilos/carpetas_angular.md` | solo de consulta (material del curso, no son reglas): carpetas de `src/` en Angular y dependencias permitidas, según el curso |
| `frontend/arquitectura/estilos/dialogos.md` | solo de consulta (material del curso, no son reglas): diálogos con `MatDialog` y servicios de mensaje o confirmación, según el curso |
| `frontend/arquitectura/estilos/examples/dialogosExample.md` | solo de consulta (material del curso, no son reglas): el código de ejemplo de los diálogos |
| `frontend/arquitectura.md` | solo de consulta (material del curso, no son reglas): la arquitectura del front tal como la explica el curso, con su app de ejemplo |
| `frontend/dialogos.md` | solo de consulta (material del curso, no son reglas): los diálogos del curso, con el marco `mlt-dialogo` |
| `frontend/recurso-y-tabla.md` | solo de consulta (material del curso, no son reglas): `mlt-recurso` y `mlt-tabla` del curso |
| `frontend/glosario.md` | solo de consulta (material del curso, no son reglas): las palabras propias del front del curso |
| `frontend/ADR.md` | solo de consulta (material del curso, no son reglas): las decisiones de la arquitectura del front del curso |
| `frontend/sistema-diseno/TEMA.md` | solo de consulta (material del curso, no son reglas): el sistema de diseño del curso: índice de BEM, tokens, globales, layouts y carpetas de SASS |
| `frontend/sistema-diseno/ADR.md` | solo de consulta (material del curso, no son reglas): las decisiones del sistema de diseño del curso |
| `frontend/sistema-diseno/bem.md` | solo de consulta (material del curso, no son reglas): BEM, bloques, elementos y modificadores del sistema de diseño del curso |
| `frontend/sistema-diseno/estructura-carpetas.md` | solo de consulta (material del curso, no son reglas): las seis carpetas de `src/styles` del curso |
| `frontend/sistema-diseno/globales.md` | solo de consulta (material del curso, no son reglas): las clases globales `g--` del curso |
| `frontend/sistema-diseno/glosario.md` | solo de consulta (material del curso, no son reglas): las palabras del sistema de diseño del curso |
| `frontend/sistema-diseno/layout.md` | solo de consulta (material del curso, no son reglas): los bloques de layout `l-` del curso |
| `frontend/sistema-diseno/material-tokens.md` | solo de consulta (material del curso, no son reglas): la personalización de Angular Material con tokens, según el curso |
| `frontend/sistema-diseno/tokens.md` | solo de consulta (material del curso, no son reglas): los tokens de sistema del curso |

La estructura es `agents_wiki/<área>/<tema>/<documento>.md`, con las áreas `general`, `backend` y `frontend`. Algunos temas agrupan sus documentos en una subcarpeta más (`capas/`, `estructura/`, `estilos/`).

## Cómo se usa

1. Mira primero el código que toca tu tarea (cuando lo haya).
2. Busca en la tabla qué documentos le afectan y lee solo esos.
3. Sigue los «Lee además...» del final de algunos documentos.
4. Si la wiki no responde, mira `docs/pendiente.md`. Si la pregunta está abierta, no la des por decidida: habladlo.

Ejemplo: para crear la tabla de muebles se leen `backend/arquitectura/arquitectura.md`, `backend/arquitectura/datos.md` y `general/despliegue/desarrollo.md` (cómo se numeran las migraciones).

## Cómo se usa con un agente de IA

- `AGENTS.md` está en la raíz y es la entrada para el agente. Comprueba que tu herramienta lo carga al empezar.
- No creéis ficheros `CLAUDE.md`: las instrucciones van en `AGENTS.md`.
- Normalmente basta con pedir la tarea. Si ves que el agente se salta un documento, nómbraselo: «lee `agents_wiki/backend/arquitectura/datos.md` antes de seguir».

## Cómo se mantiene

### Cambiar o añadir contenido

- Escribe en español. Los nombres de código (clases, tablas, endpoints) van en inglés.
- Cada dato va en un solo documento; desde los demás se enlaza. Así no quedan dos versiones distintas.
- Escribe reglas cortas y concretas, y solo lo que no se deduce del código.
- Si creas un documento, añádelo al índice de `AGENTS.md` con su «antes de...». Sin esa línea, el agente no sabrá que existe.
- Mantén `AGENTS.md` corto. Los detalles van en la wiki.
- El repositorio es público: nada de secretos reales.
- Las rutas se escriben entre comillas invertidas, como `docs/pendiente.md`.

### Cerrar una pregunta pendiente

1. Acordad la respuesta.
2. Pasa la pregunta de `docs/pendiente.md` a `docs/decidido_1.md`, conservando su número Q. Los números no cambian.
3. Actualiza el documento de `agents_wiki/` afectado. Este paso es el importante: es lo que se lee para trabajar.
4. Si es una decisión de diseño, añade una entrada en `ADR.md`.
5. Busca el número (por ejemplo `Q60`) en toda la documentación y quita los «está abierto».

### Escribir un ADR

En `agents_wiki/general/decisiones/ADR.md`, con este formato:

```markdown
## [AAAA-MM-DD] Título de la decisión
**Contexto:** qué problema había.
**Decisión:** qué hacemos.
**Alternativas descartadas:** qué no hacemos y por qué.
**Consecuencias:** qué implica.
```

Si una decisión cambia, cambia también el documento de la wiki que la aplica.

## Git

El git diario pasa por la skill `/do-git-flow`, en `.claude/skills/do-git-flow/`: `issue-create`, `issue-start N`, `update`, `commit`, `issue-finish N` y `publish`. Necesita `gh` con sesión iniciada y el permiso `project` (`gh auth refresh -s project`), la etiqueta `feature` y un único GitHub Project vinculado al repositorio, con las columnas Todo, In Progress y Done.

Cómo se usa y para qué caso es cada comando: `docs/guia_git_flow.md`.

## Skills para planificar y programar

Las reglas están en la wiki; las skills solo hacen pasos (Q67). Todas van en `.claude/skills/<skill>/`.

- `/do-planificar "tema"`: para pensar o preparar algo antes de programarlo. Investiga y te pregunta, pero no cambia nada. Cuando aceptas, guarda el plan en `agents_plans/`, dentro del worktree de un issue, y te pregunta si es solo de ese issue o general. Necesita Node. Después hay que abrir una sesión nueva, porque la protección contra cambios sigue activa.
- `/do-planificar-aplicar`: coge un plan guardado, lanza `/do-programar` una vez por fase (la wiki se actualiza en la misma petición), marca cada tarea con `✅` o `❌` y al final comprueba todo con `/do-comprobar-peticion-usuario`. Si quedan tareas sin hacer te avisa: `issue-finish` no mira las de `agents_plans/`. Al empezar te ofrece abrir `/do-agent-progress` para ver cómo avanza.
- `/do-agent-progress [plan]`: abre en una ventana de terminal nueva (Windows, macOS o Linux) las barras de progreso de un plan de `agents_plans/` y de cada una de sus fases, con la tarea que toca y las fallidas, y se refresca sola; se sale con `q`. Sin decir qué plan, coge el del worktree del issue (desde la carpeta principal, el de todos los worktrees) cuyas tareas se han cambiado hace menos. Si el agente trabaja en herdr, avisa cuando está bloqueado o parado, y con `--herdr` se abre en un panel debajo del agente. Solo mira: no cambia los planes. Necesita Node.
- `/do-programar "lo que quieres"`: programa en el worktree del issue siguiendo la wiki. Después, un subagente revisor comprueba las reglas y varios subagentes falsadores comprueban que la revisión dice la verdad. Arregla y repite hasta que no quedan errores, con un máximo de 5 rondas. Si no lo consigue, te explica qué falla para que decidáis.
- `/do-comprobar-peticion-usuario`: comprueba que lo hecho es lo que pediste (qué falta, qué es distinto, qué sobra) y te propone corregirlo con `/do-programar`. `/do-programar` lo ofrece al terminar.
- `/do-revisar-wiki`: si pides a propósito algo que incumple una regla, `/do-programar` te pregunta si es adrede y te dice qué reglas incumple. Si lo es, lo hace y al terminar te ofrece esta skill, que te propone cómo cambiar esas reglas para que los próximos agentes lo hagan igual. También busca incoherencias de la wiki (índice, mapa, enlaces, preguntas cerradas). Puedes lanzarla sola en cualquier momento.
- `/do-contrato-api`: para el contrato de la API (`openapi.yaml`), sea o no de un CRUD. Tiene dos usos:
  - `/do-contrato-api "lo que se necesita"`: lo diseña contigo. Te pregunta, te enseña una tabla con los endpoints y sus datos, te avisa si el cambio rompe algo que ya se usaba y, cuando la apruebas, escribe `openapi.yaml`. El código se hace después con `/do-programar`.
  - `/do-contrato-api revisar [módulo | todo]`: comprueba si el backend y Angular cumplen el contrato, por defecto solo en los endpoints del issue. Te cuenta qué está mal y qué falta por hacer, y te ofrece arreglar lo que esté mal con `/do-programar`.
- `/do-tests "qué probar"`: escribe los tests `unit` y `arch` del backend siguiendo `agents_wiki/general/tests/tests.md` y los ejecuta con `./mvnw package`. Un subagente revisor comprueba las reglas y varios falsadores comprueban la revisión, con un máximo de 5 rondas. Nunca quita aserciones ni cambia el código de producción: si un test falla porque falla el código, te ofrece repararlo con `/do-programar` o, si no quieres, lo deja explicado en `docs/fallos_tests.md` para que `/do-programar` lo lea después y te pregunte cuáles arreglar. Los tests `api` y `e2e` y los de Angular quedan fuera hasta que exista la carpeta `tests/` con Playwright.
- `/do-mockup "pantalla"`: para decidir cómo se ve una pantalla antes de programarla. Deja las fotos con su funcionalidad en `docs/references/`, dentro del worktree del issue (git no las sube). Hace directamente 3 mockups, sin preguntas previas, y deja sus fotos en `docs/output/inProcess/` (git no la sube). Los cambia contigo hasta que apruebas uno y deja en `docs/output/<pantalla>/` el HTML, las fotos y un md con las decisiones, que se le pasan a `/do-programar`. Al terminar borra las fotos de `docs/references/`: guarda una copia si las necesitas. Necesita Node 22 o posterior y Chrome o Edge.
- `/do-antonio-explicame [issue | tema]`: para entender lo que han creado los demás. Explica una issue (`34`), un tema (`el login`) o, sin nada, el proyecto en general: qué es, cómo funciona por dentro y por qué se hizo así. Resuelve tus dudas y al final te ofrece guardar la explicación en `docs/explicaciones/`. Solo la lanzas tú, mejor en un chat nuevo, y no cambia código. Necesita `gh` con sesión iniciada.

Los ficheros de trabajo (`revision-programacion.md`, `revision-peticion.md`, `revision-tests.md` y `revision-wiki.md`) los crea y borra la propia skill. El commit se hace después con `/do-git-flow commit`.

## Lo que todavía está abierto

Las preguntas sin decidir están en `docs/pendiente.md`.
