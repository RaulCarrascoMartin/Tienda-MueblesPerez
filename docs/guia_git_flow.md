# Guía de `/do-git-flow`

Para el equipo de Muebles Pérez. Explica cómo usar la skill y qué comando toca en cada caso. La definición exacta está en `.claude/skills/do-git-flow/SKILL.md`; si esta guía y la skill no coinciden, manda la skill.

## La idea en un minuto

Cada tarea es un issue de GitHub, con su rama `<slug>-<N>` y su worktree (una carpeta aparte) `../tienda-wt-<slug>-<N>`. Al terminar, la rama entra en `develop` como un único commit. `main` es producción y solo se actualiza al publicar. No hay pull requests.

El git que cambia el repositorio pasa solo por esta skill. A mano, solo órdenes de consulta (`git status`, `git log`, `git diff`...).

## Antes de empezar

- `gh` con sesión iniciada y el permiso `project`: `gh auth refresh -s project`.
- Las etiquetas `feature` y `bug` en el repositorio.
- Un único GitHub Project vinculado al repositorio, con las columnas Todo, In Progress y Done.
- La carpeta principal en `develop`. Tras clonar queda en `main`: la primera vez hay que ejecutar `git switch develop`.

## Qué comando uso

| Quiero... | Comando | Dónde se lanza |
|---|---|---|
| apuntar una tarea nueva o un error | `issue-create` | carpeta principal o worktree |
| ponerme a trabajar en un issue | `issue-start N` | carpeta principal |
| guardar y subir lo que he hecho | `commit` | worktree del issue |
| traer a mi rama lo nuevo de `develop` | `update` | worktree del issue |
| dar el issue por terminado | `issue-finish N` | carpeta principal |
| pasar a producción lo que hay en `develop` | `publish` | carpeta principal |

Se escriben en el chat del agente, por ejemplo `/do-git-flow issue-start 12`.

## El recorrido de una tarea

1. `issue-create` en cualquier carpeta. Devuelve el número del issue.
2. `issue-start N` en la carpeta principal. Devuelve la ruta del worktree.
3. Abre esa carpeta y trabaja en ella.
4. `commit` cada vez que tengas algo hecho.
5. `update` para ponerte al día con `develop`, al menos antes de terminar si ha entrado algo nuevo.
6. `issue-finish N` desde la carpeta principal.
7. `publish` cuando quieras llevar `develop` a producción.

## Los comandos

### `issue-create "título" "descripción" [feature|bug]`

**Úsalo cuando** aparece una tarea nueva o un error, aunque no vayas a hacerlo todavía.

```text
/do-git-flow issue-create "Alta de muebles" "Formulario del panel para dar de alta un mueble"
/do-git-flow issue-create "Error al calcular el total" "El carrito no suma el IVA" bug
```

- Título y descripción son obligatorios. La etiqueta es `feature` si no pones otra.
- Crea el issue y lo coloca en la columna Todo. No toca git.
- Las tareas escritas en el issue como `- [ ]` tendrán que estar marcadas para poder terminarlo.

### `issue-start N`

**Úsalo cuando** vas a empezar a trabajar en un issue.

```text
/do-git-flow issue-start 12
```

- Necesita la carpeta principal en `develop`, sin cambios pendientes ni commits sin subir.
- El issue tiene que estar abierto, en el Project y con etiqueta `feature` o `bug`.
- Pone al día `develop`, crea la rama y el worktree, sube la rama y mueve la tarjeta a In Progress.
- Si existe `.env.example`, crea el `.env` del worktree con puertos libres. No levanta la aplicación.
- Si un intento anterior se quedó a medias, vuelve a lanzarlo: hace solo lo que falte.

### `commit`

**Úsalo cuando** has terminado un cambio y quieres guardarlo y subirlo.

```text
/do-git-flow commit
```

- Se lanza en el worktree del issue. No pide mensaje: lo escribe la skill.
- Hace un commit por cada cosa distinta que hayas hecho, en español y sin prefijo.
- Deja fuera `.env`, claves, credenciales, `plan_*.md` y `review.md`.
- Sube la rama y te enseña los commits que lleva.

### `update`

**Úsalo cuando** en `develop` ha entrado trabajo que tu rama no tiene, o cuando `issue-finish` te lo pida.

```text
/do-git-flow update
```

- Se lanza en el worktree, sin cambios pendientes: haz `commit` antes.
- Fusiona `origin/develop` en tu rama.
- Si todo va bien, sube la rama.
- **Si hay conflictos**, se para y deja el merge a medias, sin subir nada. Arregla los ficheros, vuelve a lanzar `update` para cerrar el merge y subirlo, y prueba la aplicación.

### `issue-finish N`

**Úsalo cuando** el issue está acabado y quieres que entre en `develop`.

```text
/do-git-flow issue-finish 12
```

Se lanza en la carpeta principal. Antes de empezar comprueba que:

- `develop` está limpia y sin commits sin subir;
- el worktree está limpio y su rama tiene commits, está subida y contiene lo último de `develop`;
- ninguna migración nueva de tu rama es anterior a la última de `develop`.

Después:

1. Revisa que estén marcadas las casillas del issue, de los `plan_*.md` y los hallazgos graves de `review.md`.
2. Ejecuta los tests (la sección «Órdenes» de `AGENTS.md`).
3. Pasa una revisión por IA. Si falla, apunta los problemas en `review.md` del worktree y se para.
4. Junta la rama en un solo commit `feat(#N): <título>` (o `fix(#N)` si es un `bug`) y lo sube a `develop`.
5. Cierra el issue, lo mueve a Done y borra la rama y el worktree.

Cierra antes los editores y terminales abiertos en el worktree.

### `publish`

**Úsalo cuando** lo que hay en `develop` está listo para producción.

```text
/do-git-flow publish
```

- Se lanza en la carpeta principal.
- Avanza `main` hasta `origin/develop` y te dice qué commits entran.
- Publica **todo** lo que haya en `develop`: no se puede elegir solo un issue.

## Cuando se para

La skill no pregunta ni improvisa: si algo no se cumple, se para y explica por qué. Arréglalo y vuelve a lanzar el comando.

| Se para porque... | Qué hacer |
|---|---|
| hay cambios sin commitear en el worktree | `commit` |
| la rama no contiene `origin/develop` | `update` en el worktree |
| la rama no coincide con `origin/<rama>` | `commit` si hay cambios; si no los hay, `update`, que sube la rama |
| quedan casillas sin marcar | termina la tarea, márcala y, si está en un fichero versionado, `commit` |
| fallan los tests | corrígelos, `commit` y repite `issue-finish N` |
| la revisión da `FAIL` | resuelve las tareas de `review.md`, márcalas, `commit` y repite |
| una migración queda desordenada | renómbrala para que sea la última (ver `agents_wiki/general/despliegue/desarrollo.md`) y `commit` |
| falla un hook | corrige lo que indique; no se salta con `--no-verify` |
| el worktree no se deja borrar | revisa los ficheros que lista y cierra lo que esté abierto allí |

## Lo que nunca se hace

`git pull`, `--force`, `--no-verify`, `stash`, `rebase`, `git worktree remove --force`, trabajar en `main` o hacer commits directos en `develop`.
