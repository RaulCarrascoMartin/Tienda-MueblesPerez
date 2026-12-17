---
description: Crear la skill /do-contrato-api, que diseña el contrato de la API con el usuario y revisa si backend y Angular lo cumplen, y usarla desde /do-crud.
sources:
  - resource: /agents_wiki/backend/arquitectura/api_seguridad.md
  - resource: /agents_wiki/frontend/arquitectura/estructura/api_core.md
  - resource: /.claude/skills/do-crud/SKILL.md
---

# Skill do-contrato-api

Crear la primera de las dos skills del issue #22: `/do-contrato-api`, con dos usos, diseñar el contrato de la API y revisar que el código lo cumple. Además, hacer que `/do-crud` la use.

## Intención
El contrato (`backend/src/main/resources/openapi.yaml`) dice qué se puede pedir a la API, con qué datos, qué devuelve y quién puede pedirlo. Cuando Angular se conecte al backend y entren módulos nuevos, cualquier diferencia de nombres, tipos, códigos HTTP o paginación romperá la integración.

Hoy el contrato solo lo escribe `/do-crud`, a través de `/do-programar`, junto con el resto del backend y sin enseñarlo antes. Nada cubre los endpoints que no son un CRUD (login, carrito, pagos, cambios de estado), y ninguna herramienta avisa si contrato, backend y Angular dejan de coincidir.

Se quiere que el usuario vea y apruebe el contrato antes de que se programe, explicado en lenguaje normal, y que se pueda comprobar cuando haga falta si el código lo cumple.

## Contexto
- El contrato está en la versión 1.2.0, con `/hola`, comunidades, provincias y municipios. Estos tres últimos sirven de modelo de forma.
- Las reglas del contrato están en `agents_wiki/backend/arquitectura/api_seguridad.md`: subir `info.version`, formato en el contrato, errores `Problem`, paginación, roles y autenticación.
- `backend/pom.xml` genera desde el contrato las interfaces de los controladores y los DTO, con sus validaciones Jakarta. No se escriben a mano. Se escriben a mano los controladores, el mapper y los manejadores de error.
- Según `api_core.md`, los tipos de Angular se generan en `frontend/src/app/api/generated/` y los servicios `<controller>-api.ts` se escriben a mano. Hoy no existen ni `api/` ni el generador: los datos salen de `frontend/src/app/features/territory/provisional/`.
- No hay CI ni herramientas que validen o comparen el contrato. El proyecto no usa pull requests.
- Fallos que ya existen y que la revisión tiene que saber encontrar:
  - El contrato declara 401 y 403 en las escrituras, y el backend no tiene Spring Security.
  - `/hola` está en el contrato y ningún controlador lo implementa.
- Preguntas abiertas de `docs/pendiente.md` que afectan a contratos futuros: Q60 (registro y módulo `users`) y Q61 (contraseña mínima), entre otras.
- Desfases de `docs/guia_wiki.md` vistos al investigar: no cuenta la skill `/do-crud`, y su último apartado dice que faltan las órdenes del backend en `AGENTS.md`, que ya están.

## Cómo es la skill
Va en `.claude/skills/do-contrato-api/`, en español y con la estructura de las demás skills `do-` (índice, entrada, outline, normas y pasos). Si la entrada empieza por `revisar`, es el uso 2; si no, el uso 1. Sin entrada, pregunta.

### Normas
- No copia las reglas de la wiki: manda leerlas.
- No supone nada: lo que no se ha dicho ni se puede leer, se pregunta. Lo abierto en `docs/pendiente.md` no se da por decidido.
- Habla en lenguaje normal y explica cada término técnico que use.
- El único fichero que escribe es `openapi.yaml`, y solo en el uso 1 y tras la aprobación. No programa ni edita código generado.
- No ejecuta git que cambie el repositorio: solo consultas.

### Uso 1: diseñar (`/do-contrato-api "lo que se necesita"`)
Vale para cualquier endpoint, sea o no de un CRUD.

1. Comprueba que está en la rama `<slug>-<N>` de un issue. Si no, para y pide `/do-git-flow issue-start N`.
2. Lee `openapi.yaml`, `api_seguridad.md`, `producto.md` y `docs/pendiente.md`.
3. Pregunta qué se quiere hacer, quién puede, qué datos hacen falta y qué puede fallar.
4. Enseña una tabla con cada endpoint (qué hace, método y ruta, quién puede, qué recibe, qué devuelve y qué errores da) y los campos de cada dato.
5. Compara con el contrato de `origin/develop`. Si el cambio rompe algo que ya se usaba (quitar o renombrar, cambiar un tipo, hacer obligatorio algo que no lo era...), dice qué se rompe y en qué ficheros, y pregunta si se sigue.
6. Con la tabla aprobada, escribe `openapi.yaml`, sube `info.version` y lo comprueba con `./mvnw compile` desde `backend/`. Si el único fallo es que el código existente todavía no cumple el contrato nuevo, lo dice: no lo arregla.
7. Termina ahí y recuerda que el código se hace con `/do-programar`.

### Uso 2: revisar (`/do-contrato-api revisar [módulo | todo]`)
1. Elige qué mirar: por defecto, los endpoints que toca el issue actual; con un módulo o «todo», eso.
2. Lanza a la vez dos subagentes `Explore`, de solo lectura, que devuelven ficheros y líneas: uno compara el contrato con el backend y otro con Angular (rutas, campos, tipos, obligatoriedad, códigos de estado, permisos y paginación). Si existen los tipos generados de Angular, los usa; si no, compara leyendo los escritos a mano.
3. Mira también si el contrato del issue rompe el de `origin/develop`.
4. Separa lo que está **mal** (no coincide) de lo que **aún no está hecho**, y lo explica en el chat.
5. Si hay fallos, ofrece arreglarlos con `/do-programar`.

La revisión lee el código: no arranca la aplicación.

## Cómo cambia do-crud
- Tras confirmar la ficha, lanza `/do-contrato-api` con la ficha como entrada. No repite lo que la ficha ya contesta, y el usuario aprueba la tabla de endpoints.
- La fase de backend ya no escribe `openapi.yaml`: parte del contrato aprobado.
- Con las fases hechas, lanza `/do-contrato-api revisar` antes de `/do-comprobar-peticion-usuario`, para que esta compruebe también lo que se corrija.
- La entrevista, la ficha y la fase de frontend no cambian.

## Tareas
- [✅] Crear en GitHub el issue «Generar los tipos de Angular desde el contrato de la API», etiqueta `feature`, con la descripción de abajo. Lo hace la sesión que aplica el plan con `/do-git-flow issue-create`, antes de lanzar `/do-programar`, y solo si no existe ya. No se empieza ni se trabaja en él. Hecha cuando el issue está abierto y en «Todo».

  ```text
  La wiki (agents_wiki/frontend/arquitectura/estructura/api_core.md) dice que los tipos de Angular se generan desde backend/src/main/resources/openapi.yaml en src/app/api/generated/, pero no está montado: no hay generador ni existe esa carpeta, y los tipos de territorio están escritos a mano.

  Qué hay que hacer:
  - Elegir la herramienta que genera los tipos y añadirla al frontend.
  - Crear una orden de npm que los genere en src/app/api/generated/.
  - Decidir si lo generado se sube a git o se genera al compilar.
  - Cambiar los tipos escritos a mano de features/territory/provisional/territory.model.ts por los generados.
  - Actualizar la wiki y las órdenes de AGENTS.md.

  Fuera de este issue: conectar las pantallas con la API real.
  ```
- [✅] Crear la skill `/do-contrato-api` como dice «Cómo es la skill». Hecha cuando existe `.claude/skills/do-contrato-api/SKILL.md` y cubre las normas y los dos usos.
- [✅] Cambiar `.claude/skills/do-crud/SKILL.md` como dice «Cómo cambia do-crud», con su outline, sus normas, la tabla de fases y la petición a `/do-programar` coherentes entre sí. Hecha cuando ningún paso manda escribir `openapi.yaml` fuera de `/do-contrato-api`.
- [✅] Probar la skill. Hecha cuando `revisar` sobre todo el contrato encuentra los dos fallos conocidos del Contexto, y un diseño de ejemplo llega hasta la tabla sin modificar ningún fichero.

## Decisiones
- **Diseña y revisa, pero no programa.** Programar ya lo hace `/do-programar`.
- **Sirve para cualquier endpoint**, no solo para los CRUD.
- **Se llama `do-contrato-api`.**
- **Escribe ella misma `openapi.yaml`** tras la aprobación: es un solo fichero y ya está aprobado.
- **Si un cambio rompe lo que ya se usaba, avisa y pregunta.** El proyecto está empezando y a veces hará falta cambiar cosas.
- **La revisión se lanza a mano y desde `/do-crud`**, y por defecto mira solo lo del issue.
- **Los fallos se cuentan en el chat y se ofrece arreglarlos** con `/do-programar`.
- **`/do-crud` la usa**, aunque añada una aprobación: es más fácil corregir una tabla que el código ya hecho.
- **Comparan dos subagentes de solo lectura**, uno por lado.
- **Los tipos de Angular van en otro issue**, que se crea aquí y se deja pendiente hasta acabar el #22.

## Documentación
- `AGENTS.md`: en «Convenciones», una línea que diga que el contrato se diseña y se revisa con `/do-contrato-api`.
- `docs/guia_wiki.md`: en «Skills para planificar y programar», una entrada de `/do-contrato-api` con sus dos usos.
- `agents_wiki/`: nada. Las reglas del contrato no cambian.

## Descartado
- **Que la skill solo diseñe:** nadie revisaría si el código cumple el contrato.
- **Que también programe el backend y Angular:** se pisa con `/do-programar` y `/do-crud`.
- **Escribir a mano los DTO de Java y sus validaciones:** se generan desde el contrato y la wiki lo prohíbe.
- **Prohibir todo cambio que rompa el contrato:** ataría el proyecto a los errores del principio.
- **Revisión obligatoria en `issue-finish`:** alarga cada cierre y afecta a todo el equipo.
- **Dejar `/do-crud` como está:** el contrato de los CRUD se seguiría escribiendo sin enseñarlo.

## Fuera de alcance
- Montar el generador de tipos de Angular y conectar las pantallas con la API real.
- Arreglar la seguridad que falta en el backend y `/hola`.
- **La segunda skill del issue #22, la de tests.** Se planifica después de terminar esta, con `/do-planificar` en una sesión nueva. El #22 no se cierra hasta que estén las dos.
