---
name: do-planificar-aplicar
description: Aplica un plan guardado en agents_plans/ con /do-planificar. Lee el plan y los planes de los que parte, lanza /do-programar una vez por fase, marca cada tarea con ✅ o ❌ y al final comprueba todo el plan con /do-comprobar-peticion-usuario. Usar con /do-planificar-aplicar o cuando el usuario pida aplicar, ejecutar o continuar un plan.
argument-hint: "[ruta del plan, carpeta del proyecto o slug]"
---

# do-planificar-aplicar

Coges un plan ya escrito y lo conviertes en peticiones a `/do-programar`, respetando su intención, lo descartado y lo que queda fuera de alcance. Tú no programas: eliges el plan, pides cada fase y llevas la cuenta de las tareas.

## Índice
| Fichero | Para qué |
|---|---|
| `../do-planificar/scripts/plans.mjs` | Busca los planes, su cadena y el estado de sus tareas |
| `../do-planificar/references/formato_plan.md` | Cómo son los planes, las partes, los anexos y las fases |

## Formato de entrada

```text
$ARGUMENTS
```

Es la ruta de un plan, la carpeta de un proyecto, su nombre o solo su slug. Si está vacío, se busca el último plan.

## Outline
1. Comprobar dónde se trabaja.
2. Elegir el plan y ofrecer ver su progreso con `/do-agent-progress`.
3. Leerlo y resolver las dudas.
4. Aplicar cada fase con `/do-programar`.
5. Comprobar todo el plan con `/do-comprobar-peticion-usuario`.
6. Contar cómo ha quedado.

**STOP conditions:** no estás en el worktree de un issue, no hay plan, el plan tiene alguna tarea en `❌`, o una fase no se puede terminar.

## Normas
- **MUST** lanzar `/do-programar` y `/do-comprobar-peticion-usuario` en esta conversación, nunca dentro de un subagente: preguntan al usuario y lanzan sus propios subagentes.
- **MUST** lanzar `/do-programar` una vez por fase, no por tarea. Sin fases, una vez para todo el plan.
- **MUST NOT** cambiar los planes, salvo las marcas de las tareas.
- **MUST NOT** ejecutar git que cambie el repositorio. Los commits los hace `/do-git-flow commit`.
- **MUST NOT** hacer nada de lo Descartado ni de lo Fuera de alcance, aunque parezca buena idea: apúntalo para el final.
- Las Decisiones del plan ya están tomadas: no se vuelven a preguntar.

| Marca | Estado |
|---|---|
| `- [ ]` | Pendiente |
| `- [✅]` | Hecha (también vale `- [x]`) |
| `- [❌]` | Ha fallado |

## Pasos

Lanza los scripts desde la raíz del worktree.

### 1. Dónde se trabaja
Comprueba con `git branch --show-current` que estás en la rama `<slug>-<N>` de un issue. Si no, para y pide lanzar `/do-git-flow issue-start N`.

Si en esta misma sesión se ha usado `/do-planificar`, para también: su protección sigue activa y no deja programar. Pide abrir una sesión nueva.

### 2. Elegir el plan
```bash
node .claude/skills/do-planificar/scripts/plans.mjs leaves [carpeta]
```

- **Con argumento:** es el plan que se aplica, sin preguntar si es ese. De una carpeta, un nombre o un slug, coge su hoja. Si hay varias carpetas o varias hojas, pregunta cuál con `AskUserQuestion`. Si no existe, dilo y pide la ruta.
- **Sin argumento:** el último plan es la primera línea. Pregunta con `AskUserQuestion` si es ese, con su ruta, su título y su descripción en dos líneas. Las opciones son «Sí, aplicar este plan (Recomendado)» y «No, es otro plan». Si su proyecto tiene varias hojas, ofrece cada una como opción. Con «No», pide la ruta y no vuelvas a preguntar. Si no hay ningún plan, dilo y pide la ruta.

Con el plan elegido, pregunta con `AskUserQuestion` si quiere ver su progreso en otra ventana mientras se aplica: «Sí, abrir el progreso (Recomendado)» o «No». Con «Sí», lanza `/do-agent-progress <plan.md>`; si no se abre, cuéntalo en una línea. Con «No» o tras abrirlo, sigue en el paso 3.

### 3. Leerlo
1. Mira el estado de las tareas: `node .claude/skills/do-planificar/scripts/plans.mjs tasks <plan.md>`. **Si hay alguna en `❌`, para**: di cuáles son (fichero y texto), que para seguir hay que arreglar lo que falla y volver a dejarlas como `- [ ]`, y que **no se cierre el issue todavía**, como en el punto 2 del paso 6. Las que están en `✅` no se repiten.
2. Lee enteros el plan y su cadena, con sus partes y anexos: `node .claude/skills/do-planificar/scripts/plans.mjs chain <plan.md>`. Los anteriores dan el porqué y sus límites siguen valiendo; si el plan tiene «Discrepancias con los planes anteriores», manda lo que dice ahí.
3. Comprueba que los ficheros que cita el Contexto siguen como dice el plan. Si han cambiado tanto que el plan ya no vale, dilo y pregunta antes de seguir.
4. Pregunta las «Dudas pendientes» que queden. No las resuelvas tú.

### 4. Aplicar cada fase
Las fases son las partes del plan con tareas, en el orden de su número. Un plan sin fases cuenta como una sola. Se aplican todas seguidas, sin preguntar entre una y otra, saltando las que ya están enteras en `✅`.

Por cada fase:

1. **Pide.** Lanza `/do-programar` con esta petición:

   ```markdown
   Aplicar <la fase n · nombre | el plan> de `<ruta del plan>`. Lee antes el plan y estos ficheros: <los de la cadena>.

   ## Intención
   <la del plan, resumida>

   ## Qué hay que hacer
   <las tareas pendientes, literales, con su detalle y sus anexos; sin tareas, el cuerpo del plan>

   ## Documentación
   <lo que la sección «Documentación» del plan pide para esta fase, siguiendo «Cómo se mantiene» de `docs/guia_wiki.md`, o «Nada»>

   ## Límites del plan
   <las Decisiones, lo Descartado y lo Fuera de alcance que afecten a esta fase, de toda la cadena>

   No cambies nada de `agents_plans/`.
   ```

   La wiki se actualiza aquí, en la misma petición que el código, y cuenta lo que ha quedado hecho, sin mencionar los planes. Si la fase no afecta a la wiki, no se toca.
2. **No cierres todavía.** Cuando `/do-programar` termine, no ofrezcas su `/do-comprobar-peticion-usuario` ni su `/do-revisar-wiki`: eso va al final, una sola vez. Guarda las excepciones que haya aceptado el usuario.
3. **Comprueba** cada tarea de la fase como ella misma diga.
4. **Marca** `✅` en las que estén hechas.
5. **Si algo falla:** `/do-programar` ya habrá pedido una solución al usuario si ha llegado a un tope. Si aun así no termina, o una tarea no pasa su comprobación, marca `❌` en la tarea que falla, deja `- [ ]` en las que no se han hecho y **para**: no sigas con las demás fases ni con el paso 5. Ve al paso 6.

Si un paso choca con la realidad, decide por la Intención del plan, no por la letra. Si la decisión solo puede tomarla el usuario, pregúntale.

### 5. Comprobar todo el plan
Con todas las fases hechas, lanza `/do-comprobar-peticion-usuario` una sola vez, con esta petición: la Intención, el cuerpo con las tareas de todas las fases, las Decisiones, la Documentación, lo Descartado y lo Fuera de alcance del plan, literales. Añade que los ficheros de `agents_plans/` son el propio plan y no sobran.

### 6. Contar cómo ha quedado
1. Vuelve a lanzar `plans.mjs tasks <plan.md>`.
2. **Si queda alguna tarea pendiente o en `❌`**, dilo lo primero, con cuáles son, y avisa de que **no se cierre el issue todavía**: `/do-git-flow issue-finish` no mira las tareas de `agents_plans/` y lo dejaría cerrar.
3. Resume qué se ha hecho en cada fase, qué documentos han cambiado, qué se ha hecho distinto del plan y por qué, y lo visto fuera de alcance que convendría hacer otro día.
4. Recuerda que el commit se hace con `/do-git-flow commit`.
5. Solo si hay excepciones, ofrece `/do-revisar-wiki` con la petición y la lista de excepciones.

## Quick Guidelines
1. Manda la Intención del plan.
2. Una tarea está hecha cuando se comprueba, no cuando alguien lo dice.
3. Ante un fallo, para y cuéntalo.

Contesta en el idioma en que escribe el usuario, sin tecnicismos.
