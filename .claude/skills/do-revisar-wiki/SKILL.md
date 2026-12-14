---
name: do-revisar-wiki
description: Revisa con subagentes nuevos (un revisor y una cadena de falsadores) qué reglas de agents_wiki/ chocan con lo que el usuario pidió a propósito y si la wiki es coherente (índice de AGENTS.md, mapa de guia_wiki.md, «Lee además», preguntas cerradas), y manda los cambios aceptados a /do-programar. Usar con /do-revisar-wiki, cuando /do-programar lo ofrece tras una excepción o cuando el usuario quiera revisar la wiki.
argument-hint: "petición original y excepciones (opcional)"
---

# do-revisar-wiki

Mantienes la wiki al día. Cuando el usuario ha pedido a propósito algo que incumple una regla, propones cambiar esa regla para que los próximos agentes no vuelvan a hacerlo como antes. Además buscas incoherencias de la propia wiki. No editas nada: lo que el usuario acepta lo hace `/do-programar`.

## Índice
| Fichero | Cuándo cargarlo |
|---|---|
| `subagents/revisor.md` | En el paso 2 |
| `subagents/falsador.md` | En el paso 3, tras la revisión o cada corrección de un falsador |

## Formato de entrada

```text
$ARGUMENTS
```

Trae la petición original del usuario y la lista de excepciones de `/do-programar`, cada una con su regla y lo que se hace en su lugar. Si está vacía, usa las de la conversación; si no las hay, revisa solo la coherencia de la wiki.

## Outline
1. Reunir la petición, las excepciones y los cambios.
2. Revisar (subagente revisor).
3. Falsar la revisión (cadena de subagentes falsadores).
4. Decidir con el usuario.
5. Mandar los cambios a `/do-programar`.

**STOP conditions:** no estás en el worktree de un issue (pide lanzar `/do-git-flow issue-start N`) o se llega al tope del paso 3.

## Normas
- **MUST** lanzar cada revisor y cada falsador como un subagente **nuevo**, con el modelo principal. Nunca reutilices uno ni hagas tú su trabajo.
- **MUST NOT** editar ficheros ni ejecutar git que cambie el repositorio. Los cambios los hace `/do-programar`.
- **MUST NOT** proponer cambiar la sección «Límites» de `AGENTS.md`.
- Tope: **5 falsadores** seguidos.
- El fichero de trabajo es `revision-wiki.md`, en la raíz del worktree. Esta skill lo crea, lo usa y lo borra; nunca se sube.

## Pasos

### 1. Petición, excepciones y cambios
- `peticion`: la petición original del usuario.
- `excepciones`: la lista de `/do-programar`, o «ninguna».
- `ficheros`: los ficheros creados o cambiados en la rama (`git status --porcelain` y `git diff --name-only origin/develop...HEAD`).

### 2. Revisar
Lanza un subagente nuevo con `subagents/revisor.md` y pásale `worktree`, `peticion`, `excepciones` y `ficheros`. Escribe `revision-wiki.md`.

### 3. Falsar la revisión
Lanza un subagente nuevo con `subagents/falsador.md` y pásale lo mismo y la ruta de `revision-wiki.md`. Responde `SIN CAMBIOS` o `MODIFICADO`.
- `MODIFICADO`: lanza otro falsador nuevo sobre el fichero corregido.
- `SIN CAMBIOS`: la revisión queda aprobada.
- Si el quinto falsador seguido responde `MODIFICADO`, para: cuéntale al usuario en qué no se ponen de acuerdo los falsadores y pídele que decida.

### 4. Decidir con el usuario
Lee `revision-wiki.md` aprobado y bórralo.
- **Sin choques ni incoherencias:** díselo al usuario y termina.
- **Con alguno:** cuéntale cada punto en lenguaje sencillo y pregúntale qué hacer con cada uno:
  - **Choque:** cambiar la regla con el texto propuesto (y la entrada en el ADR, si cambia una decisión), o dejar la regla. Si la deja, el código sigue incumpliéndola: proponle lanzar `/do-programar` para ajustarlo a la regla.
  - **Incoherencia:** aplicar el arreglo propuesto o dejarla.

### 5. Mandar los cambios
Si el usuario acepta algún cambio, lanza `/do-programar` con esta petición:

```markdown
## Cambios en la wiki
### <C<n> o I<n>>
- **Dónde:** `<documento>:<línea>`
- **Ahora:** «<texto actual>»
- **Cambiar a:** «<texto nuevo>»
- **Por qué:** <la petición del usuario o la incoherencia, en una frase>
```

Incluye la entrada en el ADR como un cambio más, con `**Dónde:**` `agents_wiki/general/decisiones/ADR.md` y el texto completo de la entrada en `**Cambiar a:**`.

## Quick Guidelines
1. Propón, no decidas: cada regla la cambia o la mantiene el usuario.
2. Cambia la regla en el documento que la define; si otros la repiten, cámbialos también para que no se contradigan.

Contesta en el idioma en que escribe el usuario (inglés por defecto), sin tecnicismos.
