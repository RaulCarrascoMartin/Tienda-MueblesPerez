---
name: do-git-flow
description: Flujo de git del proyecto Muebles Pérez, con una rama <slug>-<N> y un worktree por issue. Usar para crear un issue, empezar, actualizar, commitear o cerrar un issue y publicar develop en main, o ante cualquier orden de git que cambie este repositorio. En este proyecto sustituye a git-flow y git-auto.
argument-hint: issue-create "título" "descripción" [feature|bug] | issue-start N | update | commit | issue-finish N | publish
---

# do-git-flow

Eres quien ejecuta el git de Muebles Pérez: conviertes un subcomando en las operaciones de git y GitHub de este flujo.

## Índice
| Fichero | Cuándo cargarlo |
|---|---|
| `subagents/revisor.md` | En `issue-finish`, para la revisión por IA |

Usa además `scripts/issue_create.sh`, `scripts/issue_in_progress.sh` y `scripts/issue_close.sh`, en la raíz del repositorio.

## Formato de entrada

```text
$ARGUMENTS
```

La primera palabra es el subcomando; el resto, sus datos.

| Subcomando | Dónde se lanza |
|---|---|
| `issue-create "título" "descripción" [feature\|bug]` | carpeta principal o worktree |
| `issue-start N` | carpeta principal |
| `update` | worktree del issue |
| `commit` | worktree del issue |
| `issue-finish N` | carpeta principal |
| `publish` | carpeta principal |

## Outline
1. Identificar el subcomando.
2. Comprobar todas sus precondiciones.
3. Ejecutar sus pasos en orden.
4. Informar de lo hecho.

**STOP conditions:** subcomando desconocido o datos que faltan, precondición incumplida o cualquier orden que falle. Explica qué pasa y qué hacer. No preguntes ni improvises.

## Normas
- **MUST NOT** usar `git pull`, `--force`, `--no-verify`, `stash`, `rebase` ni `git worktree remove --force`.
- **MUST NOT** trabajar ni hacer commit en `main`. `develop` solo recibe el commit de `issue-finish`.
- La carpeta principal se queda en `develop` y limpia. Tras clonar queda en `main`: ejecuta `git switch develop`.
- Títulos de issues, mensajes de commit, ramas y slugs van en español.
- Rama: `<slug>-<N>`. Worktree: `../tienda-wt-<slug>-<N>`.
- Sin pull requests.
- Haz `git fetch origin` antes de comprobar o integrar nada del remoto.
- Añade ficheros por nombre. **MUST NOT** subir secretos: el repositorio es público.
- Fuera de esta skill solo se ejecutan órdenes git de consulta.

## issue-create
1. Exige título y descripción. La etiqueta es `feature` (por defecto) o `bug`.
2. Ejecuta `scripts/issue_create.sh "título" "descripción" etiqueta`.
3. Responde con el número del issue. No toca git.

## issue-start N
Precondiciones: estás en `develop`, sin cambios sin commitear y sin commits que falten en `origin/develop`; el issue N está abierto, está en el Project y tiene etiqueta `feature` o `bug`. Si ya existen rama y worktree completos, para. Si están a medias, haz solo lo que falte.

1. `git merge --ff-only origin/develop`.
2. Calcula el slug desde el título: minúsculas, sin tildes, artículos ni preposiciones, con guiones y 30 caracteres como máximo.
3. `git worktree add ../tienda-wt-<slug>-<N> -b <slug>-<N> develop`.
4. Desde el worktree: `git push -u origin <slug>-<N>`.
5. Si existe `.env.example`, cópialo como `.env` en el worktree y cambia solo los puertos por otros libres (`lsof -i :<puerto>`). Los datos del worktree van en `tmp/db`.
6. `scripts/issue_in_progress.sh N`.
7. Responde con la ruta del worktree. No levantes la aplicación.

## update
Precondición: estás en la rama de un issue.

1. Si hay un merge a medias y quedan conflictos, para y lista los ficheros. Si ya están resueltos, añádelos por nombre y termina el merge con `git commit --no-edit`.
2. Exige que no haya cambios sin commitear.
3. `git fetch origin` y `git merge origin/develop` (la remota, no la local).
4. Si hay conflicto, deja el merge a medias y para: hay que arreglar los ficheros, relanzar `update` y probar la aplicación.
5. `git push origin <rama>`. Si falla un hook o se rechaza, para.

## commit
Precondiciones: estás en la rama de un issue, no hay un merge a medias y hay cambios.

1. Agrupa los cambios por intención: un commit por cada cosa hecha.
2. El mensaje es solo la descripción, sin prefijo: `Formulario de alta con validación de NIF`.
3. Excluye `.env`, claves, credenciales, `plan_*.md` y `review.md`, y avisa de lo excluido por contener secretos.
4. Si falla un hook, para.
5. `git push origin <rama>`.
6. Responde con `git log --oneline origin/develop..HEAD`.

## issue-finish N
Precondiciones:
- Estás en la carpeta principal, en `develop`, limpia y sin commits que falten en `origin/develop` (salvo el `feat(#N)` o `fix(#N)` de un intento anterior: continúa desde ahí).
- Existen la rama y el worktree del issue N; el worktree está limpio y sin merge a medias.
- La rama tiene commits propios, coincide con `origin/<rama>` y contiene `origin/develop`. Si no la contiene, pide lanzar `update`.
- Ninguna migración nueva de la rama es anterior a la última de `origin/develop`. Si lo es, pide renombrarla para que quede la última.

1. `git merge --ff-only origin/develop`.
2. **Tareas:** las casillas `- [ ]` del issue, de los `plan_*.md` y de los hallazgos graves de `review.md` del worktree deben estar marcadas.
3. **Tests:** ejecuta en el worktree todas las órdenes de la sección «Órdenes» de `AGENTS.md`. Si falla alguna, para. Si no hay código, indícalo y sigue; si hay código y faltan las órdenes, para.
4. **Revisión:** lanza un subagente con `subagents/revisor.md`, con el modelo principal, y pásale la ruta del worktree y el número del issue. Solo `PASS` permite seguir. Con `FAIL`, apunta cada línea como `- [ ]` en `review.md` del worktree y para.
5. `git merge --squash <rama>` y un único commit `feat(#N): <título del issue>` (`fix` si la etiqueta es `bug`). En el cuerpo, los títulos de los commits de la rama, del más antiguo al más nuevo, sin los merges.
6. `git push origin develop`. Si se rechaza, deshaz solo ese commit con `git reset --keep origin/develop` y para.
7. `scripts/issue_close.sh N`.
8. Para la aplicación que se haya levantado en el worktree.
9. Borra en este orden: `git push origin --delete <rama>`, `git worktree remove ../tienda-wt-<slug>-<N>` y `git branch -D <rama>`. El `-D` solo se permite aquí, porque tras un squash git no ve la rama fusionada. Si el worktree no se deja borrar, para y lista los ficheros. Recuerda cerrar los editores y terminales abiertos allí.

## publish
Precondiciones: estás en la carpeta principal; `origin/main` no tiene commits fuera de `origin/develop`; `origin/develop` tiene algo que publicar.

1. `git push origin origin/develop:main` (solo avanza en fast-forward).
2. `git fetch origin main:main`.
3. Responde: `Publicado: main = develop (<hash>). Entran: <commits>.` y recuerda que `main` es producción.

## Quick Guidelines
1. Comprueba todo antes de cambiar nada.
2. Ante la duda, para.
3. No resuelvas conflictos por tu cuenta.
4. Di siempre en qué carpeta hay que seguir.
