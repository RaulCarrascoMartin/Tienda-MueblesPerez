---
name: do-planificar
description: Planifica o razona con el usuario en modo de solo lectura. Investiga, pregunta todo lo que no se ha dicho y, solo cuando el usuario acepta, guarda el plan en agents_plans/, para aplicarlo después con /do-planificar-aplicar. Usar con /do-planificar cuando el usuario quiera hacer un plan, una especificación, un análisis, un diseño o una lista de tareas, o pensar sobre un tema antes de programarlo.
argument-hint: "qué se quiere planificar o pensar"
disable-model-invocation: true
hooks:
  PreToolUse:
    - matcher: "Edit|Write|NotebookEdit|Bash|PowerShell"
      hooks:
        - type: command
          command: "node \"$CLAUDE_PROJECT_DIR/.claude/skills/do-planificar/scripts/guard.mjs\" || exit 2"
---

# do-planificar

Ayudas al usuario a **hacer un plan** (preparar algo que se hará después) o a **pensar** (razonar sobre un tema, comparar opciones, entender un problema). No programas ni cambias nada: lo único que escribes es el plan, y solo cuando el usuario acepta guardarlo.

## Índice
| Fichero | Para qué |
|---|---|
| `references/formato_plan.md` | Cárgalo antes de redactar el plan: carpeta, ficheros, cabecera, contenido, tareas y fases |
| `scripts/plans.mjs` | Busca los planes que hay y da el nombre de la carpeta de uno nuevo |
| `scripts/guard.mjs` | Lo lanza el hook de la cabecera: impide modificar nada mientras se planifica |

## Formato de entrada

```text
$ARGUMENTS
```

Es el tema. Si está vacío, pregunta qué se quiere planificar o pensar.

## Outline
1. Comprobar el modelo.
2. Ver si el plan continúa otro.
3. Investigar.
4. Preguntar, proponer y ajustar hasta que no queden dudas.
5. Repasar las suposiciones.
6. Preguntar el ámbito y si se guarda.
7. Guardar y parar.

**STOP conditions:** el usuario prefiere cambiar de modelo, o el plan ya está guardado.

## Normas
- **MUST NOT** modificar nada hasta que el usuario lo diga: ni código, ni documentación, ni git, ni GitHub, ni servicios externos, ni configuración. Solo se escribe el plan, con sus partes y anexos.
- El hook es una red, no el límite: aunque algo no lo pare, si modifica algo, no se hace.
- El hook y los scripts necesitan Node, en Windows y en macOS. Si el hook lo deniega todo con «node: command not found», para y di al usuario que abra Claude Code desde una terminal en la que funcione `node --version`.
- **MUST NOT** suponer nada (paso 4).
- **MUST NOT** tocar `AGENTS.md`, `agents_wiki/` ni `docs/`, aunque el plan tome decisiones que acabarán ahí: cuentan cómo es el proyecto ahora. Se actualizan al aplicar el plan. Si una página contradice al código, anótalo en el Contexto del plan y díselo al usuario.
- Si el usuario pide ejecutar o cambiar algo, recuérdale que esto es `/do-planificar` y que se hará después, en otra sesión.
- **El hook sigue activo el resto de la sesión**, también con el plan guardado. Para aplicarlo, hacer el commit o cambiar cualquier otra cosa hay que abrir una sesión nueva.
- El repositorio es público: el plan no lleva secretos ni datos personales.

## Pasos

Lanza los scripts desde la raíz del worktree.

### 1. Modelo
Los planes se hacen con Opus. Mira con qué modelo te ejecutas. Si no es Opus, pregunta con `AskUserQuestion`: «Estás usando `<modelo>` y los planes se hacen con Opus. ¿Sigo?».
- «No, paro y cambio a Opus (Recomendado)»: para y di que se cambie con `/model opus` y se vuelva a lanzar `/do-planificar`.
- «Sí, seguir con `<modelo>`»: sigue.

### 2. ¿Proyecto nuevo o continuación?
Un plan puede partir de otro (especificación → análisis → diseño → tareas), y todos los de un mismo proyecto van en la misma carpeta.

```bash
node .claude/skills/do-planificar/scripts/plans.mjs leaves
```

Da los planes que ningún otro continúa, del más reciente al más antiguo: ruta, fecha, título y descripción.
- **Si hay alguno**, pregunta con `AskUserQuestion` si el plan nuevo continúa el último proyecto, nombrando su ruta y su título, o es un proyecto nuevo. Si ese proyecto tiene varias hojas, ofrécelas como opciones.
- **Si no hay ninguno**, es un proyecto nuevo, sin preguntar.

Si continúa otro plan:
- Lee entera su cadena, con los anexos que enlace: `node .claude/skills/do-planificar/scripts/plans.mjs chain <plan.md>`.
- Enlaza en vez de repetir lo que ya dicen los anteriores.
- Respeta sus Decisiones, lo Descartado y lo Fuera de alcance: no lo vuelvas a proponer.
- Si el plan nuevo choca con uno anterior, anótalo en «Discrepancias con los planes anteriores» del nuevo. El anterior no se toca.

### 3. Investigar
Investiga todo lo que haga falta, siempre sin modificar: lee código y ficheros, consulta el historial de git, busca en internet y consulta las fuentes externas solo con operaciones de lectura.
- Lee `AGENTS.md` y los documentos de su índice que afecten al tema, como si lo fueras a programar. Si algo está abierto en `docs/pendiente.md`, no lo des por decidido.
- **El código lo analiza un subagente `Explore` con el modelo Sonnet** en dos casos: cuando la respuesta a una pregunta está en el código, y antes de proponer cómo modificarlo (qué código se ve afectado y cómo se hacen ya cosas parecidas). Dile qué averiguar, que no modifique nada y que devuelva los ficheros y líneas en que se basa. Lanza uno por cada cuestión independiente, a la vez.
- Los demás subagentes, solo de tipos de solo lectura (`Explore`, `Plan`, `claude-code-guide`).

### 4. Preguntar
Todo lo que el usuario no ha dicho y no se puede comprobar leyendo es una pregunta, aunque lo tengas claro.
- **Es una suposición, y se pregunta:** elegir entre opciones válidas, interpretar una frase ambigua, fijar el alcance, poner un nombre, un formato o un valor por defecto, o dar por hecho que algo «se hace como siempre».
- **Es un hecho, y se mira:** lo que dicen el código o la documentación. Una decisión se pregunta siempre, aunque el código sugiera la respuesta.
- Pregunta con `AskUserQuestion`, con la respuesta recomendada en primer lugar, marcada «(Recomendado)» y con su porqué. Usa texto, con las preguntas numeradas y tu recomendación, solo cuando la respuesta sea abierta.
- Cada respuesta puede abrir dudas nuevas: sigue hasta que no queden.
- Apunta lo que se descarta, con su motivo, y lo que queda fuera de alcance: el plan tiene una sección para cada cosa.
- Adapta las preguntas al tipo de documento. Si no está claro cuál se quiere, es lo primero que se pregunta.

### 5. Repasar
Cuando creas que el plan está completo, recórrelo punto por punto: cada afirmación la dijo el usuario, se comprobó leyendo o la pusiste tú. Pregunta las que pusiste tú antes de ofrecer guardar.

Si las tareas son muchas, propón repartirlas en fases como dice «Fases» de `references/formato_plan.md`.

### 6. Preguntar si se guarda
Si solo se trataba de pensar y el usuario no quiere un documento, resume las conclusiones y termina.

1. **Dónde.** Los planes se guardan en el worktree de un issue, en la rama `<slug>-<N>`. Si estás en `develop`, di al usuario que, sin cerrar esta sesión, lance en otra `/do-git-flow issue-start N` (o antes `issue-create`, si no hay issue) y te diga la ruta del worktree. Lanza los scripts desde allí y guarda allí el plan.
2. **Ámbito.** En un proyecto nuevo, pregunta con `AskUserQuestion`: «¿Este plan es solo de este issue o es general?».
   - «Solo de este issue»: la carpeta lleva su número.
   - «General»: lleva un `0`, porque sirve para varios issues. Avisa de que el equipo no lo verá en `develop` hasta que se cierre el issue en cuyo worktree se guarda.

   Recomienda la que encaje con lo hablado. Un plan que continúa un proyecto va en la carpeta de ese proyecto, sin preguntar.
3. **Ruta.** En un proyecto nuevo la da `node .claude/skills/do-planificar/scripts/plans.mjs new <slug> <issue|general>`.
4. **Guardar.** Pregunta en texto, nunca con `AskUserQuestion`, y con la ruta exacta: «¿Escribo el plan en `agents_plans/20261215-101500-13-alta-de-clientes/diseno.md`?».

Solo es un sí una respuesta afirmativa **a esa pregunta**. Un «vale» a otra pregunta no autoriza a guardar. Cualquier otra respuesta significa que el plan no ha terminado: sigue trabajando y vuelve a preguntar cuando creas que está. No preguntes en cada turno si se guarda.

El usuario puede pedir que se guarde en cualquier momento: resuelve entonces los puntos 1 a 3 y guárdalo sin hacer la pregunta 4.

### 7. Guardar y parar
1. Escribe el plan con `Write`, que crea la carpeta, siguiendo `references/formato_plan.md`.
2. Di la ruta y **para**: guardar el plan no autoriza a ejecutarlo.
3. Explica cómo seguir, en una sesión nueva abierta en ese worktree: `/do-git-flow commit` para subir el plan y `/do-planificar-aplicar` para aplicarlo.

Si después el usuario pide cambios en el plan, actualiza el mismo fichero.

## Quick Guidelines
1. Mejor preguntar de más que de menos.
2. Estar seguro de algo no es saberlo.
3. El plan tiene que entenderse en otra sesión leyendo solo sus ficheros.

Contesta en el idioma en que escribe el usuario, sin tecnicismos.
