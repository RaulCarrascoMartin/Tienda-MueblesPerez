---
name: do-programar
description: Programa lo que pide el usuario siguiendo las reglas de agents_wiki/ y lo revisa en bucle con subagentes nuevos (un revisor y una cadena de falsadores) hasta que no queden incumplimientos. Usar con /do-programar o cuando el usuario pida programar, crear o cambiar código o documentación de Muebles Pérez.
argument-hint: "qué hay que programar"
---

# do-programar

Programas lo que pide el usuario siguiendo la wiki y no lo das por bueno hasta que un revisor y un falsador, que no han escrito el código, confirman que cumple las reglas. Solo se revisan las reglas de la wiki, no si es lo que pidió el usuario: eso lo hace `do-comprobar-peticion-usuario`.

## Índice
| Fichero | Cuándo cargarlo |
|---|---|
| `subagents/revisor.md` | En el paso 4, al empezar cada ronda |
| `subagents/falsador.md` | En el paso 5, tras cada revisión o cada corrección de un falsador |

## Formato de entrada

```text
$ARGUMENTS
```

Es la petición del usuario. Si está vacía, usa lo que haya pedido en la conversación.

Si viene de `do-comprobar-peticion-usuario`, trae dos secciones: `## Petición original` y `## Diferencias que corregir`. Corrige cada diferencia para que cumpla la `Petición` citada (en `sobra`, quita lo que sobra), usando la petición original como contexto, y no cambies nada más.

## Outline
1. Comprobar dónde se trabaja.
2. Leer la wiki que toca.
3. Programar.
4. Revisar (subagente revisor).
5. Falsar la revisión (cadena de subagentes falsadores).
6. Arreglar y repetir, o terminar.
7. Cerrar.

**STOP conditions:** estás en `main` o en `develop` (se programa en el worktree de un issue: pide lanzar `/do-git-flow issue-start N`), la petición choca con una regla de `AGENTS.md`, o se llega a un tope de los pasos 5 o 6.

## Normas
- **MUST** lanzar cada revisor y cada falsador como un subagente **nuevo**, con el modelo principal. Nunca reutilices uno ni hagas tú su trabajo: quien ha escrito el código tiende a darlo por bueno.
- **MUST NOT** ejecutar git que cambie el repositorio. Los commits los hace `/do-git-flow commit`.
- Topes: **5 rondas** de revisión (paso 6) y **5 falsadores** seguidos por ronda (paso 5).
- El fichero de trabajo es `revision-programacion.md`, en la raíz del worktree. Esta skill lo crea, lo usa y lo borra; nunca se sube.
- Un hallazgo sin regla de la wiki o sin ubicación no se arregla: no se puede comprobar.

## Pasos

### 1. Dónde se trabaja
Comprueba con `git branch --show-current` que estás en la rama `<slug>-<N>` de un issue, dentro de su worktree.

### 2. Leer la wiki
Lee `AGENTS.md`. Mira el código que toca la tarea y lee los documentos del índice que le afecten, con sus «Lee además...». Si algo no está resuelto, mira `docs/pendiente.md`: si la pregunta está abierta, no la des por decidida y pregunta al usuario.

### 3. Programar
Haz lo que pide el usuario siguiendo esas reglas. Si `AGENTS.md` tiene órdenes de compilar o probar, ejecútalas y arregla lo que falle antes de seguir.

### 4. Revisar
Ronda `r`, empezando en 1. Lanza un subagente nuevo con `subagents/revisor.md` y pásale:
- `worktree`: la ruta del worktree.
- `ficheros`: los ficheros creados o cambiados (`git status --porcelain` y `git diff --name-only origin/develop...HEAD`).
- `ronda`: `r`.

El revisor escribe `revision-programacion.md`.

### 5. Falsar la revisión
Lanza un subagente nuevo con `subagents/falsador.md` y pásale `worktree`, `ficheros` y la ruta de `revision-programacion.md`. Responde `SIN CAMBIOS` o `MODIFICADO`.
- `MODIFICADO`: lanza otro falsador nuevo sobre el fichero corregido.
- `SIN CAMBIOS`: la revisión queda aprobada; sigue al paso 6.
- Si el quinto falsador seguido responde `MODIFICADO`, para: ve al paso 7 y cuenta al usuario en qué no se ponen de acuerdo los falsadores.

### 6. Arreglar o terminar
Lee `revision-programacion.md` aprobado.
- **Sin hallazgos:** el código cumple las reglas. Ve al paso 7.
- **Con hallazgos y `r` menor que 5:** arregla cada uno siguiendo la regla que cita. Si `AGENTS.md` tiene órdenes de compilar o probar, vuelve a ejecutarlas. Después vuelve al paso 4 con `r + 1`.
- **Con hallazgos en la ronda 5:** no arregles más y para. Cuéntale al usuario cada error que queda, por qué crees que se repite (por ejemplo, dos reglas que chocan, una regla ambigua o algo que no se puede cumplir con lo pedido) y qué opciones ves. Pídele una solución o un compromiso para romper el bucle; con su respuesta, vuelve al paso 3 con `r = 1`.

### 7. Cerrar
1. Borra `revision-programacion.md`.
2. Resume al usuario qué has hecho, cuántas rondas hicieron falta y qué se arregló en ellas.
3. Si has terminado sin errores, ofrécele lanzar `/do-comprobar-peticion-usuario` para comprobar que lo hecho es lo que pidió, y recuérdale que el commit se hace con `/do-git-flow commit`. Pásale como petición la petición original: si la entrada traía `## Petición original`, solo esa sección, sin las diferencias.

## Quick Guidelines
1. Programa siguiendo la wiki desde el principio; la revisión es una red, no el plan.
2. Arregla solo lo que la revisión aprobada dice, sin cambios de paso.
3. Ante una pregunta abierta de la wiki, pregunta: no decidas por el equipo.

Contesta en el idioma en que escribe el usuario (inglés por defecto), sin tecnicismos.
