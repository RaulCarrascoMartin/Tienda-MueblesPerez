---
name: do-agent-progress
description: Abre en una ventana de terminal nueva las barras de progreso de un plan de agents_plans/ y de cada una de sus fases, con la tarea que toca, las fallidas y un aviso si el agente de herdr está bloqueado o parado. Usar con /do-agent-progress, cuando /do-planificar-aplicar lo ofrece o cuando el usuario quiera ver o seguir el progreso de un plan.
argument-hint: "[plan.md, carpeta del proyecto o slug] [--herdr]"
---

# do-agent-progress

Abres la app `agent-progress` para que el usuario siga cómo avanza un plan de `agents_plans/` mientras se aplica. Solo lee los planes: no los cambia ni aplica nada.

## Índice
| Fichero | Para qué |
|---|---|
| `scripts/find-plan.mjs` | Busca los planes con tareas, del que se ha tocado hace menos al que más |
| `scripts/launch.mjs` | Abre la app en una ventana nueva (Windows, macOS o Linux) o en un panel de herdr |
| `scripts/progress.mjs` | La app: pinta las barras y se refresca sola; se sale con `q` |
| `scripts/extract.mjs`, `scripts/render.mjs`, `scripts/herdr.mjs` | Partes de la app: leen el plan, lo pintan y preguntan a herdr |

Los scripts leen los planes con `../do-planificar/scripts/plans.mjs`.

## Formato de entrada

```text
$ARGUMENTS
```

Un `.md` de un plan, la carpeta de un proyecto de `agents_plans/`, su nombre o su slug. Puede venir vacío. `--herdr` pide abrirla en un panel de herdr.

## Outline
1. Elegir el plan.
2. Abrir la app.
3. Contar qué se está mostrando.

**STOP conditions:** no hay ningún plan con tareas, o la app no se abre.

## Normas
- **MUST NOT** cambiar los planes ni ningún otro fichero, ni ejecutar git que cambie el repositorio.
- Se muestra siempre el plan **principal** (`tareas.md`), con sus fases como barras; nunca una fase suelta (`tareas-002.md`), salvo que el usuario la pida. Los scripts cambian una fase por su plan principal.
- No cierres ventanas ni paneles abiertos antes: eso lo hace el usuario.
- Los scripts necesitan Node. Si `node --version` falla, para y di al usuario que abra Claude Code desde una terminal en la que funcione.

## Pasos

Lanza los scripts desde la raíz del repositorio o de un worktree.

### 1. Elegir el plan
- **Con un `.md`:** es el plan.
- **Con una carpeta, un nombre o un slug:** `node .claude/skills/do-agent-progress/scripts/find-plan.mjs <argumento>`. Vale la primera línea.
- **Sin argumento:** el plan que se esté aplicando o se acabe de escribir en esta conversación. Si no hay ninguno:

  ```bash
  node .claude/skills/do-agent-progress/scripts/find-plan.mjs
  ```

  Dentro del worktree de un issue busca en su `agents_plans/`; desde la carpeta principal, en los de todos los worktrees. Cada línea es un plan: ruta, cuándo cambiaron sus tareas por última vez, título y tareas hechas del total. El primero es el que se ha tocado hace menos.

Si no sale ninguno, dilo y pide la ruta. Si hay duda entre varios (por ejemplo, el mismo plan en dos worktrees, o dos tocados casi a la vez), pregunta con `AskUserQuestion`, con la ruta y el título de cada uno y el primero marcado «(Recomendado)».

### 2. Abrir la app
```bash
node .claude/skills/do-agent-progress/scripts/launch.mjs <plan.md>
```

- Se abre sin preguntar dónde. Si estás en herdr (`HERDR_PANE_ID`), la app vigila tu panel y avisa en rojo si estás bloqueado y en amarillo si estás parado y quedan tareas.
- **Solo si el usuario la pide dentro de herdr**, pon `--herdr` delante del plan: se abre en un panel debajo del tuyo y sin aviso, porque herdr ya enseña el estado del agente.
- Lo que el usuario añada detrás del plan pasa a la app tal cual, como `--refresh 2` para refrescar cada 2 segundos (por defecto, cada 10).

### 3. Contar
- **Si se abre:** di en una línea qué plan se está mostrando y que se sale con `q`.
- **Si falla:** cuenta el mensaje del script. Si no ha podido abrir la ventana, trae la orden para lanzarla a mano en una terminal: dásela.

## Quick Guidelines
1. Solo mira: nunca cambia un plan.
2. El plan principal, no una fase.
3. Ante la duda entre varios planes, pregunta.

Contesta en el idioma en que escribe el usuario, sin tecnicismos.
