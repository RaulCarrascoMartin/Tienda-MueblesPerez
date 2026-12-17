---
name: do-tests
description: Escribe los tests unit y arch del backend de Muebles Pérez siguiendo agents_wiki/general/tests/tests.md, los ejecuta con ./mvnw package y los revisa en bucle con subagentes nuevos (un revisor y una cadena de falsadores). Si un test falla porque falla el código, ofrece repararlo con /do-programar o lo deja explicado en docs/fallos_tests.md. Usar con /do-tests o cuando el usuario pida crear o completar tests de Muebles Pérez.
argument-hint: "qué hay que probar"
---

# do-tests

Escribes los tests de lo que pide el usuario siguiendo la wiki, los ejecutas y no los das por buenos hasta que un revisor y un falsador, que no los han escrito, confirman que cumplen las reglas. Un test que falla porque falla el código no se arregla debilitando el test: se cuenta, se ofrece repararlo con `/do-programar` o se deja explicado en `docs/fallos_tests.md`. No programas código de producción.

## Índice
| Fichero | Cuándo cargarlo |
|---|---|
| `subagents/revisor.md` | En el paso 6, al empezar cada ronda |
| `subagents/falsador.md` | En el paso 7, tras cada revisión o cada corrección de un falsador |

## Formato de entrada

```text
$ARGUMENTS
```

Es lo que hay que probar: una clase, un módulo, un comportamiento o las capas. Si está vacía, usa lo que haya pedido el usuario en la conversación; si tampoco hay nada, pregunta qué se quiere probar.

## Outline
1. Comprobar dónde se trabaja.
2. Leer la wiki y el código que se prueba.
3. Preguntar lo que falta.
4. Escribir los tests.
5. Ejecutarlos y arreglar los que fallan por culpa del propio test.
6. Revisar (subagente revisor).
7. Falsar la revisión (cadena de subagentes falsadores).
8. Arreglar y repetir, o terminar.
9. Si algún test falla por el código: ofrecer repararlo o dejarlo escrito.
10. Cerrar.

**STOP conditions:** estás en `main` o en `develop` (se trabaja en el worktree de un issue: pide lanzar `/do-git-flow issue-start N`), lo pedido choca con la sección «Límites» de `AGENTS.md`, o se llega a un tope de los pasos 5 u 8 (el tope de falsadores del paso 7 no para: se resuelve en ese paso).

## Normas
- **MUST** lanzar cada revisor y cada falsador como un subagente **nuevo**, con el modelo principal. Nunca reutilices uno ni hagas tú su trabajo: quien ha escrito los tests tiende a darlos por buenos.
- **MUST NOT** quitar ni debilitar una aserción, ni borrar un test, para que pase. Un test se corrige solo si el fallo es del test (no compila, prepara mal los datos o no comprueba lo que dice que comprueba).
- **MUST NOT** cambiar el código de producción: si un test falla porque el código no hace lo que debe, es un fallo para el paso 9.
- **MUST NOT** ejecutar git que cambie el repositorio. Los commits los hace `/do-git-flow commit`.
- **MUST NOT** guardar en un test datos reales de tarjeta ni secretos: los «Límites» de `AGENTS.md` nunca admiten excepción.
- **MUST NOT** suponer lo que el usuario no ha dicho: pregunta. Lo que `docs/pendiente.md` deja abierto no está decidido.
- **Solo `unit` y `arch`.** Los tests `api` y `e2e` y los unitarios de Angular quedan fuera: `api` y `e2e` necesitan una carpeta `tests/` que no existe todavía. Qué falta para poder hacerlos está en `agents_plans/20261216-131038-22-skill-contrato-api/pendiente.md`. Si el usuario los pide, dile que no se pueden hacer aún y sigue solo con `unit` y `arch`.
- No copies las reglas de la wiki a los tests, a las preguntas ni a lo que pases a otros: manda leer el documento.
- Topes: **5 intentos** de arreglar tests propios (paso 5), **5 rondas** de revisión (paso 8), **5 falsadores** seguidos por ronda (paso 7) y **3 intentos** de reparar con `/do-programar` (paso 9).
- El fichero de trabajo es `revision-tests.md`, en la raíz del worktree. Esta skill lo crea, lo usa y lo borra; nunca se sube. `docs/fallos_tests.md` es distinto: lo escribe el paso 9 y se queda hasta que se arreglen los fallos.

## Excepciones
Una excepción es una regla de la wiki que el usuario ha aceptado incumplir a propósito. Guarda la lista durante toda la skill, cada una con:
- **Regla:** `<documento>` — «<texto literal de la regla>».
- **Qué se hace en su lugar:** lo que pidió el usuario, en una frase.

Para crear una, pregunta con este formato y espera la respuesta:

> Lo que pides choca con la wiki:
> - `<documento>`: «<texto de la regla>»
>
> ¿Es adrede? Si lo es, lo hago así y apunto la excepción. Si no, lo hago siguiendo la regla.

## Pasos

### 1. Dónde se trabaja
Comprueba con `git branch --show-current` que estás en la rama `<slug>-<N>` de un issue, dentro de su worktree.

### 2. Leer
Lee `AGENTS.md` y `agents_wiki/general/tests/tests.md`. Lee también el código que se va a probar y los documentos del índice de `AGENTS.md` que le afecten, con sus «Lee además...». Mira los tests que ya existen en `backend/src/test/java` para seguir su forma. Si ya cubren lo pedido, dilo y para: no escribas tests repetidos ni los reescribas. Si lo pedido tiene endpoints, lee su parte de `backend/src/main/resources/openapi.yaml`. Si algo no está resuelto, mira `docs/pendiente.md`.

### 3. Preguntar
Pregunta con `AskUserQuestion`, con la respuesta recomendada primero y su porqué, lo que no esté dicho ni se pueda leer: qué comportamientos importan, qué casos límite o errores se quieren cubrir y qué tipos (`unit`, `arch`). Si todo está claro, no preguntes. Si lo pedido choca con una regla, pregunta como dice «Excepciones».

### 4. Escribir
Escribe los tests siguiendo `tests.md`, salvo las excepciones. Si algo no se puede probar sin cambiar el código de producción, no lo cambies: apúntalo para contarlo en el resumen del paso 10, con qué habría que cambiar para poder probarlo.

### 5. Ejecutar
Desde `backend/`, ejecuta `./mvnw package`.
- **Pasa todo:** sigue al paso 6.
- **Falla un test por culpa del propio test** (no compila, prepara mal los datos o no comprueba lo que dice que comprueba): arréglalo sin quitar aserciones y repite. Tras 5 intentos en esta pasada (el contador empieza de cero cada vez que se llega a este paso), para, cuenta al usuario qué no consigues y espera su respuesta; con ella, vuelve al paso 4.
- **Falla un test porque el código no hace lo que el test espera con razón:** no lo toques. Apúntalo para el paso 9 con el mensaje exacto y sigue con los demás.
- **Falla algo que no es un test** (el código no compila, por ejemplo): para y cuéntalo al usuario.

### 6. Revisar
Ronda `r`, empezando en 1. Lanza un subagente nuevo con `subagents/revisor.md` y pásale:
- `worktree`: la ruta del worktree.
- `ficheros`: los tests de `backend/src/test/java` creados o cambiados en esta ejecución, sin otros ficheros de la rama ni cambios anteriores sin commitear. Apúntalos tú mismo al escribirlos o cambiarlos en los pasos 4, 5 y 8, ya con la ruta de cada fichero.
- `ronda`: `r`.
- `excepciones`: la lista de excepciones, o «ninguna».

El revisor escribe `revision-tests.md`.

### 7. Falsar la revisión
Lanza un subagente nuevo con `subagents/falsador.md` y pásale `worktree`, `ficheros`, `excepciones` y la ruta de `revision-tests.md`. Responde `SIN CAMBIOS` o `MODIFICADO`.
- `MODIFICADO`: lanza otro falsador nuevo sobre el fichero corregido.
- `SIN CAMBIOS`: la revisión queda aprobada; sigue al paso 8.
- Si el quinto falsador seguido responde `MODIFICADO`, no sigas con rondas: haz el paso 9 con los fallos que haya apuntados y cuenta al usuario en el paso 10 en qué no se ponen de acuerdo.

### 8. Arreglar o terminar
Lee `revision-tests.md` aprobado. Antes de arreglar, mira cada hallazgo: si arreglarlo desharía algo que pidió el usuario, no lo arregles y pregunta como dice «Excepciones».
- **Sin hallazgos por arreglar:** los tests cumplen las reglas, salvo las excepciones. Ve al paso 9.
- **Con hallazgos y `r` menor que 5:** arregla cada uno siguiendo la regla que cita, sin quitar aserciones. Ejecuta otra vez `./mvnw package` (paso 5) y vuelve al paso 6 con `r + 1`.
- **Con hallazgos en la ronda 5:** no arregles más y para. Cuéntale al usuario cada error que queda, por qué crees que se repite y qué opciones ves. Con su respuesta, vuelve al paso 4 con `r = 1`.

### 9. Fallos del código
Si ya existe `docs/fallos_tests.md`, léelo. Sus fallos que esta ejecución no ha vuelto a probar se conservan tal cual al escribirlo: no los borres. Un fallo que esta ejecución ha vuelto a probar y ya pasa, se quita; uno que sigue fallando, se actualiza.

Si ningún test falla por el código, quita así los fallos que ya pasan; si no queda ninguno, borra `docs/fallos_tests.md`. Ve al paso 10.

Si hay alguno, cuéntale al usuario cuáles son y pregúntale si los repara ahora con `/do-programar`.
- **Sí:** lanza `/do-programar` y pásale, para cada fallo, «Qué se probaba», «Qué falló», «Qué esperaba y qué pasó», «Dónde está el problema» y «Cómo se arregla» y la petición de que el test no se toque. Después ejecuta otra vez `./mvnw package`; si siguen fallando, vuelve al principio de este paso, hasta 3 intentos en total. Si tras el tercero siguen, escribe `docs/fallos_tests.md` como en «No» y cuéntaselo al usuario.
- **No:** escribe `docs/fallos_tests.md` con el formato de abajo, conservando los fallos antiguos como se ha dicho.

#### Formato de `docs/fallos_tests.md`
Está escrito para que, más tarde, `/do-programar` lo lea, te pregunte qué fallos arreglar y entienda cómo.

```markdown
# Fallos de los tests

Generado por `/do-tests` el <fecha>. Para arreglarlos, lanza `/do-programar` con este fichero: te preguntará cuáles arreglar. Se arregla el código de producción; el test no se cambia ni se le quita ninguna aserción.

## F1: <título corto del fallo>
- **Qué se probaba:** <el comportamiento, en una frase>.
- **Qué falló:** `<fichero del test>` · `<método>` · mensaje: `<mensaje exacto>`.
- **Qué esperaba y qué pasó:** esperado `<valor>`, obtenido `<valor>`.
- **Dónde está el problema:** `<fichero de producción>:<línea>`: <qué hace mal>.
- **Cómo se arregla:** <qué hay que cambiar en el código de producción>. No hay que tocar: <lo que no se debe cambiar>.
- **Cómo comprobarlo:** `<orden exacta que ejecuta ese test>`.
```

- Numera los fallos `F1`, `F2`...
- Si no sabes dónde está el problema o cómo se arregla, dilo: no lo inventes.

### 10. Cerrar
1. Borra `revision-tests.md`.
2. Resume al usuario qué tests has escrito (cuántos y de qué tipo), el resultado de `./mvnw package`, cuántas rondas hicieron falta, qué no se ha podido probar sin cambiar el código de producción, qué excepciones hay, en qué no se pusieron de acuerdo los falsadores si pasó (paso 7) y, si hay, dónde está `docs/fallos_tests.md`.
3. Si has terminado sin errores de la revisión, ofrécele lanzar `/do-comprobar-peticion-usuario` para comprobar que lo hecho es lo que pidió, y recuérdale que el commit se hace con `/do-git-flow commit`. Pásale como petición lo que pidió el usuario.
4. Solo si hay excepciones, ofrécele también `/do-revisar-wiki`, después de `/do-comprobar-peticion-usuario` si la lanza. Pásale la petición y la lista de excepciones.

## Quick Guidelines
1. Escribe siguiendo `tests.md` desde el principio; la revisión es una red, no el plan.
2. Un test que falla por el código es información: cuéntala, no la tapes.
3. Ante una pregunta abierta o un choque con una regla, pregunta: no decidas por el equipo.

Contesta en el idioma en que escribe el usuario (inglés por defecto), sin tecnicismos.
