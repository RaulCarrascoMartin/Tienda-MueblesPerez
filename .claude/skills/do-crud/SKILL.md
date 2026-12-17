---
name: do-crud
description: Ayuda a hacer el CRUD de una entidad de Muebles Pérez. Entrevista al usuario con preguntas sobre lo que cambia de un CRUD a otro (campos, relaciones, borrado, acceso, reglas), acuerda una ficha, diseña el contrato de la API con /do-contrato-api, lanza /do-programar por fases (backend y frontend) y al final revisa el contrato y lanza /do-comprobar-peticion-usuario. Usar con /do-crud cuando el usuario quiera crear o ampliar el CRUD de una entidad.
argument-hint: "entidad o CRUD que se quiere hacer"
---

# do-crud

Ayudas al usuario a hacer el CRUD de una entidad. No generas código con una plantilla: lo que se repite entre CRUDs (el orden de trabajo y las capas) lo cubre la wiki, y lo que cambia (campos, relaciones, borrado, acceso, reglas) se lo preguntas al usuario. Con las respuestas escribes una **ficha**: `/do-contrato-api` saca de ella el contrato de la API y `/do-programar` programa y revisa. Tú no programas.

## Índice
| Fichero | Cuándo cargarlo |
|---|---|
| `references/entrevista.md` | En el paso 3: lo que hay que cerrar con el usuario y las señales de que algo no es un CRUD |

## Formato de entrada

```text
$ARGUMENTS
```

Es la entidad o el CRUD que se quiere hacer. Si está vacío, pregunta cuál.

## Outline
1. Comprobar dónde se trabaja.
2. Investigar.
3. Entrevistar.
4. Acordar la ficha.
5. Diseñar el contrato con `/do-contrato-api`.
6. Aplicar cada fase con `/do-programar`.
7. Revisar el contrato con `/do-contrato-api revisar`.
8. Comprobar con `/do-comprobar-peticion-usuario`.
9. Cerrar.

**STOP conditions:** no estás en el worktree de un issue, la entidad no es un CRUD (ver `references/entrevista.md`) y el usuario no quiere hacer solo su parte CRUD, el usuario no aprueba el contrato, o una fase no se puede terminar.

## Normas
- **MUST** lanzar `/do-contrato-api`, `/do-programar` y `/do-comprobar-peticion-usuario` en esta conversación, nunca dentro de un subagente: preguntan al usuario y lanzan sus propios subagentes.
- **MUST** lanzar `/do-programar` una vez por fase, no por tarea.
- **MUST NOT** escribir `openapi.yaml` ni pedírselo a `/do-programar`: solo lo escribe `/do-contrato-api`, con la aprobación del usuario.
- **MUST NOT** copiar reglas de la wiki en la ficha ni en la petición: manda leer el documento. Una regla copiada acaba contradiciendo a la wiki.
- **MUST NOT** suponer nada de la ficha: lo que el usuario no ha dicho y no se puede comprobar leyendo es una pregunta, aunque lo tengas claro.
- **MUST NOT** ejecutar git que cambie el repositorio. Los commits los hace `/do-git-flow commit`.
- Si el usuario pide a propósito algo que incumple una regla de la wiki, lo gestiona `/do-programar` como excepción. Tú solo guardas las que acepte.
- Si en esta sesión se ha usado `/do-planificar`, para: su protección sigue activa y no deja programar. Pide abrir una sesión nueva.

## Pasos

### 1. Dónde se trabaja
Comprueba con `git branch --show-current` que estás en la rama `<slug>-<N>` de un issue, dentro de su worktree. Si estás en `main` o `develop`, para y pide lanzar `/do-git-flow issue-start N` (o antes `issue-create`, si no hay issue).

### 2. Investigar
- Lee `AGENTS.md`, `agents_wiki/general/producto/producto.md` (glosario y reglas de negocio de la entidad) y `docs/pendiente.md`. Si lo que toca la entidad está abierto allí, no lo des por decidido: pregúntalo.
- Lanza a la vez dos subagentes `Explore` con el modelo Sonnet, de solo lectura, que devuelvan ficheros y líneas:
  1. **Backend:** si la entidad o su módulo ya existen y cuál es el CRUD más parecido que ya está hecho (módulo, casos de uso, controlador, migraciones, tests).
  2. **Frontend:** si la funcionalidad ya existe y cuál es la más parecida (servicio de `api/`, páginas, rutas, menú).
- Los CRUDs que existan son **candidatos a modelo a seguir**: se lo pasas a `/do-programar` para que copie su forma, no su contenido. Un CRUD parecido por el nombre puede no serlo por la forma (datos de referencia con clave de texto, sin paginación y con tablas ya cargadas frente a datos del negocio con clave `BIGINT`, paginación y migración propia). Por eso no lo eliges tú: en el paso 3 le preguntas al usuario cuál tomar, diciéndole en qué se parece y en qué se distingue de la entidad nueva. Si no hay ninguno, este es el primero: dilo al usuario, porque lo que se haga marcará el patrón.

### 3. Entrevistar
Carga `references/entrevista.md` y cierra con el usuario cada punto que no esté ya dicho o resuelto por el código o la wiki.
- Pregunta con `AskUserQuestion`, con la respuesta recomendada primero, marcada «(Recomendado)» y con su porqué. Usa texto, con las preguntas numeradas y tu recomendación, solo cuando la respuesta sea abierta (los campos, por ejemplo).
- Agrupa las preguntas en rondas cortas. Cada respuesta puede abrir dudas nuevas: sigue hasta que no queden.
- Apunta lo que se descarta y lo que queda fuera de alcance.
- Pregunta qué CRUD existente se toma como modelo (o si ninguno), con lo que se parece y distingue de la entidad nueva.
- Si algo no es un CRUD, haz lo que dice la sección «Señales de que no es un CRUD» de `references/entrevista.md`.

### 4. Acordar la ficha
Escribe la ficha en el chat (no en un fichero) y pregunta en texto: «¿Confirmas esta ficha?». Solo cuenta un sí a esa pregunta.

```markdown
## Ficha del CRUD <Entidad>
- **Entidad y tabla:** <Clase> / <tabla>, módulo <módulo> (existente | nuevo).
- **Clave:** <`BIGINT` autoincremental | código de texto (como el del INE) | otra>.
- **Tabla y migración:** <la tabla ya existe (dónde se creó) | hace falta una migración nueva>.
- **Campos:** <nombre · tipo · obligatorio · longitud/formato · único>, uno por línea.
- **Relaciones:** <con qué entidad, de qué tipo y si es del mismo módulo o de otro>.
- **Operaciones:** <listar (paginado o no, búsqueda, filtros, orden), ver, crear, editar, borrar>.
- **Borrado y edición:** <físico | baja lógica | no se borra | no se edita>.
- **Acceso:** <quién puede cada operación>.
- **Reglas de negocio y validaciones:** <las que no son de formato>.
- **Concurrencia:** <con versión o sin ella>.
- **Datos de prueba:** <filas de ejemplo>.
- **Pantallas:** <listado, formulario, diálogos, ruta, opción de menú y textos en español> | «sin frontend».
- **Criterios de aceptación:** <uno por línea; cada uno será un test e2e>.
- **Modelo a seguir:** <CRUD elegido por el usuario, con su ruta, y en qué se distingue de este> | «ninguno, es el primero».
- **Descartado y fuera de alcance:** <lo que se ha dicho que no entra>.
```

Si el usuario cambia algo, actualiza la ficha y vuelve a preguntar.

### 5. Diseñar el contrato
Lanza `/do-contrato-api` con la ficha confirmada, literal, como entrada. No repitas lo que la ficha ya contesta. El usuario aprueba la tabla de endpoints y la skill escribe `openapi.yaml`.
- Si al ver la tabla cambia algo de la ficha, actualízala y enséñala: las fases trabajan con la última.
- Es normal que el código existente no compile todavía con el contrato nuevo: lo arregla la fase 1.

### 6. Aplicar cada fase
Las fases se aplican seguidas, sin preguntar entre una y otra. Cada una deja todo funcionando y solo depende de las anteriores. Sin frontend, solo hay la fase 1.

| Fase | Qué incluye | Se da por buena cuando |
|---|---|---|
| 1 · Backend | A partir del contrato aprobado, que ya está escrito: la migración y los datos de prueba (solo si la ficha dice que hace falta una migración nueva), las capas del módulo, y los tests `unit` y `arch`, más los `api` si existe la infraestructura de tests | Compila y pasa `./mvnw package`, y los tests `api`, si los hay, pasan como diga `agents_wiki/general/despliegue/desarrollo.md` |
| 2 · Frontend | Servicio de `api/`, páginas, rutas, opción de menú, y los tests unitarios, más los `e2e` si existe la infraestructura de tests | `npm run build` y `npm test -- --watch=false` pasan, y los `e2e`, si los hay, como diga `desarrollo.md` |

**Tests `api` y `e2e`:** comprueba si existe la carpeta `tests/` con `playwright.config.ts`. Si no existe, no los crees: esos tests quedan fuera de la fase, díselo al usuario en el paso 9 y anótalo como pendiente. No es un fallo de la fase.

Por cada fase lanza `/do-programar` con esta petición:

```markdown
Hacer la <fase n · nombre> del CRUD de <Entidad>. Antes de escribir nada, lee `AGENTS.md` y los documentos de `agents_wiki/` que afecten a esta fase: <los de la lista de abajo>.

## Ficha
<la ficha confirmada, literal>

## Qué hay que hacer
<lo que incluye la fase, según la tabla>

## Contrato
El contrato de `backend/src/main/resources/openapi.yaml` ya está aprobado: cúmplelo y no lo cambies. Si algo no se puede hacer sin cambiarlo, para y dilo.

## Modelo a seguir
<el CRUD elegido, sus ficheros y en qué se distingue de este, o «ninguno»>

## Documentación
<si la entidad, un concepto o una regla nueva obligan a cambiar la wiki, siguiendo «Cómo se mantiene» de `docs/guia_wiki.md`; si no, «Nada»>

## Límites
<lo Descartado y lo Fuera de alcance de la ficha>
```

Documentos que cada fase debe leer, además de los que `AGENTS.md` pide para lo que toque:
- **Fase 1:** `agents_wiki/backend/arquitectura/arquitectura.md` y los de `capas/` (`controller.md`, `application.md`, `domain.md`, `persistence.md`), `datos.md`, `api_seguridad.md`, `agents_wiki/general/tests/tests.md` y `agents_wiki/general/despliegue/desarrollo.md`.
- **Fase 2:** `agents_wiki/frontend/arquitectura/arquitectura.md` y los de `estructura/` que toque (`api_core.md`, `features.md`, `shared.md`, `diseno.md`, `styles.md`), `agents_wiki/general/tests/tests.md` y las skills `angular-developer` y `angular-material-developer`, que manda la wiki si chocan.

Después de cada fase:
1. **No cierres todavía.** Cuando `/do-programar` termine, no ofrezcas su `/do-comprobar-peticion-usuario` ni su `/do-revisar-wiki`: eso va al final, una sola vez. Guarda las excepciones que haya aceptado el usuario.
2. **Comprueba** que se cumple la columna «Se da por buena cuando» de la tabla.
3. **Si hay que cambiar el contrato**, vuelve a lanzar `/do-contrato-api` con el cambio y, cuando el usuario lo apruebe, repite la fase.
4. **Si algo falla** y `/do-programar` no lo resuelve, para: no sigas con la fase siguiente. Cuenta al usuario qué falla y ve al paso 9.

### 7. Revisar el contrato
Con todas las fases hechas, lanza `/do-contrato-api revisar`, que mira los endpoints de este issue. Si hay algo mal y el usuario acepta arreglarlo, hazlo antes de seguir, para que el paso 8 compruebe también lo corregido. Igual que en las fases, no ofrezcas aquí lo que `/do-programar` ofrece al cerrar.

### 8. Comprobar
Después lanza `/do-comprobar-peticion-usuario` una sola vez, con la ficha confirmada, literal, como petición.

### 9. Cerrar
1. Di lo primero si algo ha quedado sin hacer o ha fallado.
2. Resume qué contrato se aprobó, qué se ha hecho en cada fase, qué encontró la revisión del contrato, qué documentos han cambiado, qué se ha hecho distinto de la ficha y por qué, y qué tests han quedado fuera por no existir su infraestructura.
3. Recuerda que el commit se hace con `/do-git-flow commit`.
4. Solo si hay excepciones, ofrece `/do-revisar-wiki` con la petición y la lista de excepciones.
5. Si en la entrevista salió algo que se repetirá en otros CRUDs y la wiki no lo recoge, dilo: es candidato a regla de la wiki.

## Quick Guidelines
1. Lo que se repite lo pone la wiki; lo que cambia se pregunta.
2. Un CRUD parecido que ya exista vale más que cualquier plantilla.
3. Estar seguro de algo no es saberlo: ante la duda, pregunta.

Contesta en el idioma en que escribe el usuario, sin tecnicismos.
