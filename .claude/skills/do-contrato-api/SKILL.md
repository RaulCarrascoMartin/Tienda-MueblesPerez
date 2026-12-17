---
name: do-contrato-api
description: Diseña con el usuario el contrato de la API de Muebles Pérez (openapi.yaml), explicado en lenguaje normal y aprobado antes de escribirlo, y revisa si el backend y Angular lo cumplen. Sirve para cualquier endpoint, sea o no de un CRUD. Usar con /do-contrato-api cuando el usuario quiera crear o cambiar endpoints, o con /do-contrato-api revisar para comprobar que el código coincide con el contrato.
argument-hint: "lo que se necesita" | revisar [módulo | todo]
---

# do-contrato-api

El contrato (`backend/src/main/resources/openapi.yaml`) dice qué se puede pedir a la API, con qué datos, qué devuelve y quién puede pedirlo. Tú lo diseñas con el usuario y compruebas si el código lo cumple. No programas: eso lo hace `/do-programar`.

## Índice
| Fichero | Cuándo cargarlo |
|---|---|
| `subagents/comparador.md` | En el uso 2, paso 2: para los dos subagentes que comparan el contrato con el código |

## Formato de entrada

```text
$ARGUMENTS
```

- Si empieza por `revisar`, es el **uso 2: revisar**. Lo que sigue es un módulo, `todo` o nada.
- Si no, es el **uso 1: diseñar**, y la entrada es lo que se necesita. Puede ser una frase o la ficha de `/do-crud`.
- Si está vacía, pregunta qué se quiere: diseñar (y qué) o revisar.

## Outline
**Uso 1: diseñar**
1. Comprobar dónde se trabaja.
2. Leer el contrato y las reglas.
3. Preguntar lo que falta.
4. Enseñar la tabla de endpoints.
5. Comprobar si el cambio rompe algo.
6. Escribir el contrato aprobado.
7. Cerrar.

**Uso 2: revisar**
1. Elegir qué se mira.
2. Comparar con el backend y con Angular (dos subagentes).
3. Comprobar si el contrato del issue rompe el de `develop`.
4. Contar el resultado.
5. Ofrecer arreglarlo.

**STOP conditions:** en el uso 1, no estás en el worktree de un issue o el usuario no aprueba la tabla.

## Normas
- **MUST NOT** copiar aquí, en la tabla ni en lo que pases a otros las reglas de la wiki: manda leer el documento. Una regla copiada acaba contradiciendo a la wiki.
- **MUST NOT** suponer nada: lo que el usuario no ha dicho y no se puede leer, se pregunta. Lo que está abierto en `docs/pendiente.md` no está decidido: pregúntalo.
- **MUST** hablar en lenguaje normal y explicar cada término técnico la primera vez que lo uses («404: no existe»).
- **MUST NOT** escribir más fichero que `openapi.yaml`, y solo en el uso 1 y con la tabla aprobada. No programas ni editas código generado.
- **MUST NOT** ejecutar git que cambie el repositorio, solo consultas. Los commits los hace `/do-git-flow commit`.

## Uso 1: diseñar

### 1. Dónde se trabaja
Comprueba con `git branch --show-current` que estás en la rama `<slug>-<N>` de un issue, dentro de su worktree. Si no, para y pide lanzar `/do-git-flow issue-start N` (o antes `issue-create`, si no hay issue).

### 2. Leer
Lee `backend/src/main/resources/openapi.yaml`, `agents_wiki/backend/arquitectura/api_seguridad.md`, `agents_wiki/general/producto/producto.md` y `docs/pendiente.md`. Los endpoints que ya existen son el modelo de forma: nombres, parámetros, respuestas y esquemas compartidos.

### 3. Preguntar
Cierra con el usuario lo que no esté ya dicho ni escrito:
- **Qué se quiere hacer:** cada acción, contada como la haría una persona.
- **Quién puede:** cualquiera, un cliente (y si solo con sus datos) o un trabajador.
- **Qué datos hacen falta:** los que se envían y los que se devuelven; de cada uno, su tipo, si es obligatorio y su formato o longitud.
- **Qué puede fallar:** y qué se responde en cada caso.

Pregunta con `AskUserQuestion`, con la respuesta recomendada primero y su porqué; usa texto, con preguntas numeradas, solo si la respuesta es abierta. Si la entrada es la ficha de `/do-crud`, no preguntes lo que ya contesta.

### 4. Enseñar la tabla
Enseña en el chat, no en un fichero:

```markdown
## Contrato: <qué se diseña>

| Qué hace | Método y ruta | Quién puede | Qué recibe | Qué devuelve | Qué errores da |
|---|---|---|---|---|---|

### Datos
**<Nombre>:** <para qué sirve>

| Campo | Tipo | Obligatorio | Formato o límites | Qué es |
|---|---|---|---|---|
```

Marca qué endpoints y qué campos son nuevos, cuáles cambian y cuáles se quitan.

### 5. ¿Rompe algo?
Compara la tabla con el contrato de `develop`: léelo con `git show origin/develop:backend/src/main/resources/openapi.yaml`. Para ver lo que este issue ya ha cambiado usa `git diff origin/develop -- backend/src/main/resources/openapi.yaml`, no un `diff` de los dos textos: en Windows saldrían distintas todas las líneas por los saltos de línea.

Rompe lo que ya se usaba, entre otras cosas: quitar o renombrar un endpoint o un campo, cambiar un tipo, un formato o un código de respuesta, hacer obligatorio algo que no lo era, dejar de devolver un campo, o exigir un permiso que no hacía falta.

Si rompe algo, di qué se rompe y en qué ficheros del backend y de Angular se usa, y pregunta si se sigue. No lo prohíbas: decide el usuario.

Después pregunta en texto: «¿Apruebas este contrato?». Solo cuenta un sí a esa pregunta. Si el usuario cambia algo, actualiza la tabla, repite este paso y vuelve a preguntar.

### 6. Escribir
1. Escribe en `openapi.yaml` lo aprobado, y nada más.
2. Sube `info.version` respecto a la de `origin/develop`. Si este issue ya la subió, no la subas otra vez, salvo que ahora el cambio sea mayor.
3. Desde `backend/`, ejecuta `./mvnw compile`.
   - **Falla el contrato** (no se puede leer o generar): arréglalo en `openapi.yaml` y repite. Si el arreglo cambia algo de la tabla, vuelve al paso 4.
   - **Solo falla el código existente**, porque todavía no cumple el contrato nuevo: dilo, con los ficheros, y no lo arregles.

### 7. Cerrar
Resume qué ha cambiado, la versión nueva y el resultado de compilar. Recuerda que el código se hace con `/do-programar` y el commit con `/do-git-flow commit`. No programes nada.

Si te ha lanzado `/do-crud`, omite esos recordatorios: sigue con su paso siguiente.

## Uso 2: revisar

La revisión lee el código: no arranca la aplicación ni cambia ningún fichero.

### 1. Qué se mira
- **Sin más datos:** los endpoints que toca el issue actual. Son los que cambian en `openapi.yaml` y los que usan el código cambiado del backend o de Angular (`git diff --name-only origin/develop` y `git status --porcelain`). Si no hay ninguno, o no estás en la rama de un issue, dilo y pregunta si se mira un módulo o todo.
- **Un módulo:** sus endpoints. Si no reconoces el módulo, pregunta cuál es.
- **`todo`:** el contrato entero.

### 2. Comparar
Lanza a la vez dos subagentes `Explore`, de solo lectura, con `subagents/comparador.md`. Pásale a cada uno `worktree`, `endpoints` (la lista del paso 1) y su `lado`:
1. `backend`
2. `angular`

Comprueba tú en el fichero cada diferencia que devuelvan antes de contarla. Quita las que no sean ciertas.

### 3. ¿Rompe el contrato de `develop`?
Haz la comparación del paso 5 del uso 1, con lo que ha cambiado en `openapi.yaml` en este issue. Si no ha cambiado, dilo y sigue.

### 4. Contar el resultado
Explícalo en el chat, en lenguaje normal, separado así:
- **Está mal:** existe en el código y no coincide con el contrato, o existe pero no hace algo que el contrato promete (por ejemplo, dejar pasar a quien no tiene permiso).
- **Aún no está hecho:** el contrato lo tiene y en el código todavía no existe.
- **Rompe lo que ya se usaba:** lo del paso 3, si hay algo.

De cada cosa di qué promete el contrato, qué hace el código, en qué fichero y línea, y qué notaría quien use la aplicación. Agrupa las que tengan la misma causa. Di también qué has mirado y, si no hay nada mal, dilo claramente.

### 5. Ofrecer arreglarlo
Si hay algo mal, ofrece arreglarlo con `/do-programar` y, si acepta, pásale esas diferencias con sus ficheros y líneas. Si lo que está mal es el contrato y no el código, propón el uso 1. Lo que aún no está hecho solo se cuenta.

## Quick Guidelines
1. Es más fácil corregir una tabla que el código ya hecho.
2. Sin un sí a la tabla, `openapi.yaml` no se toca.
3. Que falte algo por hacer no es un fallo: no los mezcles.

Contesta en el idioma en que escribe el usuario, sin tecnicismos.
