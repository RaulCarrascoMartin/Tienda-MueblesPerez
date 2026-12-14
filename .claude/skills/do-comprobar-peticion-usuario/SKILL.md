---
name: do-comprobar-peticion-usuario
description: Comprueba con subagentes nuevos (un revisor y una cadena de falsadores) si lo programado en el issue hace lo que pidió el usuario, le cuenta lo que no cuadra y le propone corregirlo con /do-programar. Usar con /do-comprobar-peticion-usuario, al terminar /do-programar o cuando el usuario quiera comprobar que lo hecho es lo que pidió.
argument-hint: "qué pidió el usuario"
---

# do-comprobar-peticion-usuario

Compruebas si lo hecho responde a lo que pidió el usuario: que esté todo, que haga lo que se pidió y que no haya nada que no se pidió. No revisas las reglas de la wiki: eso lo hace `do-programar`. Esta skill no cambia el código.

## Índice
| Fichero | Cuándo cargarlo |
|---|---|
| `subagents/revisor.md` | En el paso 2 |
| `subagents/falsador.md` | En el paso 3, tras la revisión o cada corrección de un falsador |

## Formato de entrada

```text
$ARGUMENTS
```

Es la petición del usuario. Si está vacía, usa la petición que se programó en la conversación con `do-programar`; si aquella corregía diferencias, usa su «Petición original», nunca la lista de diferencias. Si tampoco la hay, para y pide al usuario que la escriba.

## Outline
1. Reunir la petición y los cambios.
2. Revisar (subagente revisor).
3. Falsar la revisión (cadena de subagentes falsadores).
4. Contar el resultado y proponer corregirlo.

**STOP conditions:** no hay petición, no hay cambios que comprobar o se llega al tope del paso 3.

## Normas
- **MUST** lanzar cada revisor y cada falsador como un subagente **nuevo**, con el modelo principal. Nunca reutilices uno ni hagas tú su trabajo.
- **MUST NOT** editar el código ni ejecutar git que cambie el repositorio.
- Tope: **5 falsadores** seguidos.
- El fichero de trabajo es `revision-peticion.md`, en la raíz del worktree. Esta skill lo crea, lo usa y lo borra; nunca se sube.

## Pasos

### 1. Petición y cambios
- `peticion`: el texto de la petición, tal como lo escribió el usuario.
- `ficheros`: los ficheros creados o cambiados en la rama (`git status --porcelain` y `git diff --name-only origin/develop...HEAD`).

### 2. Revisar
Lanza un subagente nuevo con `subagents/revisor.md` y pásale `worktree`, `peticion` y `ficheros`. Escribe `revision-peticion.md`.

### 3. Falsar la revisión
Lanza un subagente nuevo con `subagents/falsador.md` y pásale `worktree`, `peticion`, `ficheros` y la ruta de `revision-peticion.md`. Responde `SIN CAMBIOS` o `MODIFICADO`.
- `MODIFICADO`: lanza otro falsador nuevo sobre el fichero corregido.
- `SIN CAMBIOS`: la revisión queda aprobada.
- Si el quinto falsador seguido responde `MODIFICADO`, para: cuéntale al usuario en qué no se ponen de acuerdo los falsadores y pídele que decida.

### 4. Resultado
1. Lee `revision-peticion.md` aprobado y bórralo.
2. **Sin diferencias:** dile al usuario que lo hecho es lo que pidió.
3. **Con diferencias:** cuéntale cada una en lenguaje sencillo (qué pidió, qué hay y dónde) y proponle lanzar `/do-programar` para corregirlas.
4. Si acepta, lanza `/do-programar` con esta petición, tomada del fichero leído en el punto 1:

   ```markdown
   ## Petición original
   <la petición del usuario, literal>

   ## Diferencias que corregir
   ### D<n>
   - **Tipo:** <falta | distinto | sobra>
   - **Petición:** «<parte literal de la petición>»
   - **Dónde:** `<fichero>:<línea>`
   - **Qué pasa:** <qué se pidió y qué hay>
   ```

   Copia solo las diferencias aprobadas, no las descartadas.

## Quick Guidelines
1. Compara con las palabras del usuario, no con lo que crees que quería.
2. Si la petición es ambigua, dilo como diferencia y pregunta; no la resuelvas tú.

Contesta en el idioma en que escribe el usuario (inglés por defecto), sin tecnicismos.
