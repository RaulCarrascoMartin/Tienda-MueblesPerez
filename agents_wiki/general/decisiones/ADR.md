# Decisiones de arquitectura

## [2026-12-03] Tablas en plural y snake_case
**Contexto:** hay que fijar los nombres antes de la primera migración, y `order` es palabra reservada en SQL.
**Decisión:** tablas en plural y `snake_case`, columnas en `snake_case`; la de pedidos es `orders`.
**Alternativas descartadas:** `customer_order`, en singular.
**Consecuencias:** cada entidad JPA declara el nombre de su tabla.

## [2026-12-03] MariaDB 12.3.4 LTS
**Contexto:** local, tests y producción tienen que usar la misma versión, con etiqueta exacta.
**Decisión:** se usa la imagen `mariadb:12.3.4`.
**Alternativas descartadas:** `mariadb:11`, la de los temas 4 y 7 del curso del proyecto.
**Consecuencias:** la versión no cambia sola; el despliegue tiene que usar esta misma etiqueta.

## [2026-12-03] Flyway es el único dueño del esquema
**Contexto:** son tres personas y producción no debe recibir datos de prueba.
**Decisión:** el esquema solo cambia con migraciones de Flyway; Hibernate lo valida; los datos de prueba son migraciones `R__` activas solo en desarrollo y tests.
**Alternativas descartadas:** que Hibernate cree las tablas, porque cada portátil acabaría con un esquema distinto.
**Consecuencias:** las migraciones integradas en `develop` no se editan y producción se corrige siempre hacia delante.

## [2026-12-03] Objetos de valor en el dominio
**Contexto:** hay conceptos con reglas que pueden llegar por varias entradas, no solo por la API.
**Decisión:** se modelan como objetos de valor en `domain`, que validan al construirse; `Money` admite 0.
**Alternativas descartadas:** `Money` estrictamente mayor que cero, porque lo pagado y lo pendiente pueden valer 0.
**Consecuencias:** hay más tipos y mapeos; el dominio no importa `jakarta.validation`.

## [2026-12-03] Sin eventos entre módulos de momento
**Contexto:** de momento el equipo no va a usar mensajería por eventos.
**Decisión:** los módulos se llaman de forma síncrona por `<Nombre>Module`.
**Alternativas descartadas:** eventos de aplicación para las acciones auxiliares.
**Consecuencias:** un fallo en una acción auxiliar llega a quien la llama; las colas de RabbitMQ que exigen las integraciones externas se mantienen.

## [2026-12-03] Hilos virtuales solo si la carga lo pide
**Contexto:** el curso DWS escribe el dominio bloqueante y deja la ejecución a la plataforma.
**Decisión:** se usan los hilos de plataforma por defecto y los servicios no guardan estado.
**Alternativas descartadas:** activar los hilos virtuales desde el principio.
**Consecuencias:** una llamada lenta a una aplicación externa ocupa un hilo mientras espera; activarlos después no cambia el código.

## [2026-12-03] Persistencia con Spring Data y transacciones en el caso de uso (sustituida el 2026-12-09)
**Estado:** la parte de Spring Data queda sustituida por la decisión «Persistencia con DAOs y EntityManager»; sigue vigente que `@Transactional` delimita la unidad de trabajo en el caso de uso.
**Contexto:** la wiki no fijaba cómo se accede a los datos ni dónde empieza una transacción, y el curso DWS sí lo muestra.
**Decisión:** `<Nombre>RepositoryImpl` se apoya en repositorios de Spring Data, y `@Transactional` delimita la unidad de trabajo en el caso de uso.
**Alternativas descartadas:** un DAO propio con `EntityManager`.
**Consecuencias:** Spring Data queda dentro de `persistence`; las entidades se convierten a modelos dentro de la transacción.

## [2026-12-03] Controladores y módulos intercambian DTOs
**Contexto:** devolver los modelos de negocio expondría datos sensibles, como la contraseña.
**Decisión:** los controladores y las APIs públicas de los módulos reciben y devuelven DTOs.
**Alternativas descartadas:** recibir y devolver directamente los modelos de negocio, porque los expone con su contraseña.
**Consecuencias:** los modelos de negocio no salen del módulo, hay que mapearlos a DTOs y ningún DTO de salida incluye la contraseña ni su hash.

## [2026-12-03] DDD con inversión de dependencias hacia el dominio
**Contexto:** la lógica de negocio puede tener que cambiar en el futuro.
**Decisión:** el backend sigue un diseño guiado por el dominio: las dependencias apuntan hacia `domain`, que no depende de nada.
**Alternativas descartadas:** ninguna registrada.
**Consecuencias:** cambiar la lógica de negocio es más sencillo; lo que el dominio necesita del exterior lo declara como interfaz y la capa externa lo implementa.

## [2026-12-03] Markdown y skills en español, código en inglés
**Contexto:** había que fijar en qué idioma se escribe cada cosa.
**Decisión:** los markdown, las skills, git, la interfaz web y los PDF van en español; el código y los tests, en inglés.
**Alternativas descartadas:** todo en inglés salvo git, la interfaz y los PDF.
**Consecuencias:** no se escriben skills ni documentos en inglés; los nombres de los contratos externos quedan confinados al código de integración.

## [2026-12-03] La API se diseña primero, en OpenAPI
**Contexto:** backend y frontend necesitan un contrato común.
**Decisión:** se escribe primero `openapi.yaml`; de él se generan las interfaces y DTOs del backend y los modelos de Angular.
**Alternativas descartadas:** generar el contrato desde el código con springdoc.
**Consecuencias:** el código generado no se edita.

## [2026-12-03] Sin Testcontainers en el empaquetado
**Contexto:** la construcción del Dockerfile no puede lanzar contenedores.
**Decisión:** la persistencia se comprueba con los tests de API de Playwright contra MariaDB real.
**Alternativas descartadas:** `@DataJpaTest` con Testcontainers dentro de `mvn package`; queda como extra opcional fuera del build.
**Consecuencias:** `mvn package` no depende de Docker.

## [2026-12-03] Monolito modular por capas, como en DWS
**Contexto:** el proyecto tiene que seguir el curso de servidor.
**Decisión:** un módulo por funcionalidad, cada uno con sus capas y una interfaz pública `<Nombre>Module`.
**Alternativas descartadas:** ninguna registrada.
**Consecuencias:** ningún módulo entra en el `internal` de otro; lo comprueban Spring Modulith y ArchUnit.

## [2026-12-03] Un único módulo `users`
**Contexto:** clientes y trabajadores inician sesión.
**Decisión:** `users` tiene las credenciales, los roles y los refresh tokens; clientes y trabajadores guardan un `userId`.
**Alternativas descartadas:** ninguna registrada.
**Consecuencias:** los módulos de clientes y trabajadores no dependen de `users` (en revisión, Q60).

## [2026-12-03] Los importes son decimales
**Contexto:** importes, IVA y facturas necesitan céntimos exactos.
**Decisión:** `DECIMAL(12,2)` en MariaDB y `BigDecimal` en Java.
**Alternativas descartadas:** `double`.
**Consecuencias:** ningún importe se declara `double`.

## [2026-12-03] Fusión local con squash, sin pull requests
**Contexto:** el equipo sigue el flujo de git del curso.
**Decisión:** un issue, una rama y un worktree por tarea, fusionados en local con `issue-finish` y revisados por IA.
**Alternativas descartadas:** pull requests.
**Consecuencias:** quedan prohibidos `git pull`, `--force`, `--no-verify`, `stash` y `rebase`.

## [2026-12-09] Persistencia con DAOs y EntityManager
**Contexto:** la decisión del 2026-12-03 usaba repositorios de Spring Data y descartó el DAO propio.
**Decisión:** no se usan repositorios de Spring Data. Cada módulo escribe en `persistence` una interfaz `<Nombre>Dao`, su implementación `<Nombre>DaoJpa` con `EntityManager`, las entidades `<Nombre>Entity` y un `<Nombre>PersistenceMapper` manual; `<Nombre>RepositoryImpl` implementa el repositorio del dominio con ellos. Se siguen las reglas de https://cesguiro.es/doku.php/clase/daw/dws/jpa (ver `agents_wiki/backend/arquitectura/capas/persistence.md`, «Persistencia», y `datos.md`, «Entidades JPA»).
**Alternativas descartadas:** repositorios de Spring Data.
**Consecuencias:** las consultas se escriben a mano (JPQL, `join fetch`); el `EntityManager` y los DAOs no salen de `persistence`; `@Transactional` sigue en el caso de uso; el starter `spring-boot-starter-data-jpa` se mantiene solo por Hibernate y JPA, y ArchUnit prohíbe `JpaRepository`.

## [2026-12-14] Conocimiento en la wiki, acciones en skills `do-`
**Contexto:** el arnés de agentes se evalúa y había que decidir qué skills lleva el proyecto (Q67).
**Decisión:** las reglas del proyecto viven solo en `AGENTS.md` y `agents_wiki/`. Las skills del proyecto son de acción (`do-`), van en `.claude/skills/` y mandan leer la wiki en vez de copiarla. Se programa con `/do-programar`, que revisa lo hecho en bucle con un subagente revisor y una cadena de subagentes falsadores nuevos, y se comprueba la petición con `/do-comprobar-peticion-usuario`.
**Alternativas descartadas:** skills de conocimiento `k-` (`k-modulos`, `k-tests`, `k-openapi`), porque repetirían la wiki; revisar en el mismo agente que programa, porque tiende a dar por bueno lo suyo.
**Consecuencias:** cambiar una regla es cambiar solo la wiki; las skills `do-` no se tocan. Cada revisión cuesta varios subagentes, con un tope de 5 rondas y 5 falsadores seguidos. Las skills externas de Angular (`angular-developer` y `angular-material-developer`) se copian tal cual, en inglés, y si chocan con la wiki manda la wiki.

## [2026-12-15] Dominio en subcarpetas por tipo
**Contexto:** al crear el módulo `territory`, con tres modelos, sus códigos del INE como objetos de valor y varias excepciones, el dominio plano mezclaba tipos distintos en una sola carpeta.
**Decisión:** `<modulo>.internal.domain` se divide en `model` (una carpeta por modelo con su objeto de valor), `service`, `repository` y `exception` (las de un solo modelo en su carpeta, las compartidas en la raíz).
**Alternativas descartadas:** dominio plano, como en el ejemplo del tema 4 de DWS.
**Consecuencias:** más carpetas e imports más largos; los tests `unit` siguen el mismo árbol de paquetes; las reglas de ArchUnit (`..domain..`) no cambian.

## [2026-12-15] Una excepción común para los objetos de valor de un mismo módulo
**Contexto:** los tres códigos del INE de `territory` (`AutonomousCommunityCode`, `ProvinceCode`, `MunicipalityCode`) fallan por el mismo motivo, un formato de código no válido.
**Decisión:** los objetos de valor de un módulo que comparten motivo lanzan una excepción de dominio común (`InvalidTerritoryCodeException`) en vez de una cada uno; `TerritoryModule.municipalityExists` la captura y devuelve `false`, de modo que no cruza la API pública.
**Alternativas descartadas:** una excepción propia por objeto de valor, como pedía Q53; excepciones genéricas en `shared` (`NotFoundException`, `ConflictException`...) traducidas por el handler central, que obligarían a que `domain` dependa de `shared`.
**Consecuencias:** el manejador del módulo traduce una sola excepción; los objetos de valor con motivos distintos siguen teniendo la suya.

## [2026-12-16] Colores semánticos ampliados: éxito, aviso e información
**Contexto:** el profesor solo pide un color primario, uno alternativo y uno de peligro (`danger`). El panel necesita además confirmar una acción, avisar sin bloquear y mostrar información neutra, cada uno con un significado visual propio.
**Decisión:** se añaden tres colores semánticos más en `$semantic-colors`: `success` (gama `green`), `warning` (gama `amber`) e `info` (gama `blue`), con la misma estructura de 9 tonos que el resto.
**Alternativas descartadas:** reutilizar `danger` o `primary` para estos casos, lo que mezclaría significados distintos bajo un mismo color.
**Consecuencias:** `$semantic-colors` tiene 6 entradas en vez de 3 (ver `agents_wiki/frontend/arquitectura/estructura/tema.md`); los avisos de estado, cuando se construyan, usarán estos tres colores además de `danger`.

## [2026-12-16] Escalas nuevas: anchos de borde y separación entre letras
**Contexto:** al personalizar Angular Material (sistema de diseño, issue #15, bloque 4) hicieron falta un ancho de borde distinto de los de `$widths` (pensada para tamaños de elementos, no para bordes) para el foco de teclado y los bordes de 1px, y una separación entre letras para la cabecera de la tabla en mayúsculas; ninguna escala existente cubría estos valores.
**Decisión:** dos escalas nuevas en `s01_utilities/_variables.scss`: `$border-widths` (1px, 2px, 3px) y `$letter-spacings` (0.12em, 0.16em), con sus tokens `--mp-sys-border-width-N` y `--mp-sys-letter-spacing-N` generados con un bucle en `_system-tokens.scss`, igual que las demás escalas.
**Alternativas descartadas:** escribir estos valores sueltos en cada componente, que incumple la regla de no usar medidas sueltas fuera de `_variables.scss`.
**Consecuencias:** cualquier borde, el foco de teclado o un texto en mayúsculas usa estos tokens en vez de un valor suelto (ver `agents_wiki/frontend/arquitectura/estructura/tema.md`).

## [2026-12-16] Escala nueva: anchos de la estructura del panel
**Contexto:** al construir la base del sistema de diseño para la estructura del panel (issue #19, bloque 1) hizo falta el ancho del menú lateral (256px); ninguna escala existente lo cubría, porque `$widths` está pensada para tamaños de elementos, no de áreas de layout. El buscador de los listados (issue #26) necesita también un ancho máximo propio (380px).
**Decisión:** escala nueva en `s01_utilities/_variables.scss`: `$layout-widths`, que empezó con 256px y 380px y se amplió después con 96px, 128px y 560px (los valores vigentes y sus usos están en `tema.md`), con su token `--mp-sys-layout-width-N` generado con un bucle en `_system-tokens.scss`, igual que `$border-widths` y `$letter-spacings`.
**Alternativas descartadas:** escribir 256px suelto en el layout del menú lateral o 380px en el buscador, que incumple la regla de no usar medidas sueltas fuera de `_variables.scss`.
**Consecuencias:** el ancho del menú lateral y el ancho máximo del buscador usan estos tokens en vez de un valor suelto (ver `agents_wiki/frontend/arquitectura/estructura/tema.md`).

## [2026-12-16] Pantallas diseñadas con mockups y colores por rol
**Contexto:** las pantallas llegan como bocetos con solo la funcionalidad, y programar el aspecto directamente en Angular sale lento y distinto en cada una.
**Decisión:** el aspecto se decide antes de programar, con `/do-mockup`. El diseño aprobado va en `docs/output/<pantalla>/`, y su md manda sobre el HTML y las fotos. Los colores con rol se nombran por él (`primary-8`), nunca por su gama (`sage-8`).
**Alternativas descartadas:** pasar el HTML del mockup tal cual a Angular, porque no usa los componentes del proyecto; nombrar los colores por su gama, porque cambiar el color principal obligaría a tocar los componentes.
**Consecuencias:** un paso más antes de programar cada pantalla; `docs/references/` y `docs/output/inProcess/` son de trabajo y su contenido no se sube.

## [2026-12-17] Un servicio por modelo
**Contexto:** `territory` tiene tres modelos, y Q52 ponía un único servicio por módulo, que los mezclaba todos.
**Decisión:** en `<modulo>.internal.domain.service` hay un servicio por modelo (`<Modelo>Service` y `<Modelo>ServiceImpl`), en todos los módulos.
**Alternativas descartadas:** un único servicio por módulo (`<Nombre>Service`), como en Q52.
**Consecuencias:** hay más clases; `<Nombre>ModuleImpl` y los casos de uso dependen solo de los servicios que necesitan.

## [2026-12-17] Un repositorio por modelo y carpetas por modelo en el dominio
**Contexto:** con un servicio por modelo, un único repositorio por módulo seguía mezclando todos los modelos.
**Decisión:** hay un repositorio por modelo (`<Modelo>Repository` y `<Modelo>RepositoryImpl`). En el dominio, cada servicio y cada interfaz de repositorio van en una carpeta por modelo (`service.<modelo>`, `repository.<modelo>`). Un servicio puede usar los repositorios de otros modelos de su módulo, pero no llama a otro servicio.
**Alternativas descartadas:** un repositorio por módulo (`<Nombre>Repository`); dejar juntos los ficheros de todos los modelos en `service` y `repository`.
**Consecuencias:** más clases y carpetas; un servicio que comprueba referencias depende de varios repositorios, y los servicios no dependen unos de otros.

## [2026-12-17] Los modelos de Angular se generan al compilar y no se suben
**Contexto:** la wiki decía que los tipos de Angular se generan desde `openapi.yaml`, pero no había generador y los tipos se escribían a mano.
**Decisión:** `openapi-generator` 7.28.0 (el mismo que el backend), con el generador `typescript-angular`, genera solo los modelos en `frontend/src/app/api/generated/` con `npm run generate:api`. `prebuild`, `prestart` y `pretest` lo lanzan solo. La carpeta está en `.gitignore`.
**Alternativas descartadas:** `openapi-typescript`, porque no es la herramienta que fija la wiki y saca todos los tipos en un fichero; subir lo generado a git, porque se puede desincronizar con el contrato; generar solo a mano, porque es fácil olvidarse.
**Consecuencias:** compilar o probar el frontend necesita Java. Los tipos nunca se editan a mano.

## [2026-12-17] `shared/ui` recibe lo que necesita de la API con un token
**Contexto:** `mp-resource` enseña los mensajes de error, pero `errorMessages()` está en `api/`, y `shared/ui/` no puede importar de ahí.
**Decisión:** `shared/ui` declara el `InjectionToken` `ERROR_MESSAGES` con el tipo de la función, y `app.config.ts` lo provee una vez con `errorMessages`.
**Alternativas descartadas:** copiar la función dentro de `mp-resource`, porque habría que cambiar las dos a la vez; que la pase cada página, porque se repite en todas; llevar `mp-resource` a `shared/common`, porque es genérico.
**Consecuencias:** un componente de `ui/` que necesite algo de la app lo pide con un token; sus tests dan uno falso.

## [2026-12-18] Sombras por niveles
**Contexto:** `styles.md` mencionaba una escala de sombras y el código tiene `$shadows`, pero `tema.md` mandaba «sin sombra»; el curso usa sombras por niveles.
**Decisión:** `tema.md` define las sombras con `$shadows`: posición 2 para tarjetas, cabecera, tabla y paneles, y posición 3 para el menú desplegable y los diálogos. Se mantienen los bordes.
**Alternativas descartadas:** mantener «sin sombra» y quitar `$shadows`; quitar los bordes, como pide el curso con «menos bordes».
**Consecuencias:** hay que añadir las sombras a los componentes que hoy no las tienen (tarjetas, cabecera, tabla, paneles y menú).

## [2026-12-18] Los diálogos se nombran con sufijo
**Contexto:** el curso (pág. 14) pone el tipo por delante en los diálogos (`dialogo-carrito-cantidad`).
**Decisión:** los diálogos llevan `dialog` como sufijo (`cart-quantity-dialog`, `confirm-dialog`), con la funcionalidad por delante.
**Alternativas descartadas:** el prefijo del curso (`dialog-cart-quantity`).
**Consecuencias:** el nombre queda ordenado por funcionalidad y coincide con `shared.md:9`; difiere del curso a propósito.

## [2026-12-18] Botones por importancia y función
**Contexto:** la wiki tenía un solo eje `--variant-*` y llamaba «secundario» a un botón de relleno `alternative-8`, mezclando importancia y función; el curso (pág. 2) los separa.
**Decisión:** el botón tiene dos ejes: `importance` (primaria, secundaria y terciaria) y `variant` (normal, alternativa y peligrosa), cada uno con su modificador (`--importance-*`, `--variant-*`).
**Alternativas descartadas:** mantener un solo eje; añadir solo el botón terciario sin separar importancia y función.
**Consecuencias:** `button.ts` y `button.scss` tienen que pasar de `variant: 'primary' | 'secondary'` a los dos ejes; los botones existentes cambian de `variant="secondary"` a `variant="alternative"`.

## [2026-12-18] La tabla hereda del panel
**Contexto:** en la pantalla de provincias, la tabla puesta como caja con su propia sombra dentro del panel se veía como algo separado de él.
**Decisión:** `mp-table` no lleva fondo, borde ni sombra propios: los hereda del `mp-panel` que la contiene, y el contenido del panel va sin relleno.
**Alternativas descartadas:** la tabla con su propia tarjeta dentro del panel, porque se ve separada.
**Consecuencias:** una tabla se usa dentro de un `mp-panel`; suelta no tendría fondo ni borde. Sustituye en lo de la tabla a la entrada «Sombras por niveles».

## [2026-12-18] El menú lateral muestra todas las opciones del panel
**Contexto:** el menú lateral del panel (issue #19) solo mostraba las opciones con pantalla hecha, y con una sola («Provincias») el panel parecía sin construir. Al completarlo (issue #30) hizo falta decidir qué hacer con las opciones sin pantalla y con «Mis datos» y «Salir», que la maqueta del panel (`docs/panel-provincias.html`) pone al final del menú.
**Decisión:** el menú lateral muestra todas las opciones del enunciado agrupadas en cuatro secciones (Ventas, Catálogo, Operaciones, Administración), en ese orden. Las opciones sin pantalla se pintan deshabilitadas con el input `disabled` público de `mat-list-item`, que les da `aria-disabled`: sin `routerLink` ni `href`, sin foco, con `title="Próximamente"` y texto `gray-6`, sin cambio al pasar el ratón; se activan una a una añadiendo el `path` de su opción en `side-menu.ts`. «Mis datos» (deshabilitada hasta que exista su pantalla) y «Salir» (cierra la sesión con `SessionService.logOut`) van en un grupo final tras un separador, y siguen también en el menú de usuario de la cabecera: están en los dos sitios. El menú puede hacer scroll en ventanas bajas; las filas mantienen los 40px de `tema.md`.
**Alternativas descartadas:** mostrar solo las opciones con pantalla (el menú no representaba el panel completo); dejar las sin pantalla como enlaces a rutas inexistentes (enlaces rotos); poner «Mis datos» y «Salir» solo en la cabecera, como decía la primera versión de la tarea (la maqueta aprobada los pone también en el menú).
**Consecuencias:** cada pantalla nueva solo añade el `path` a su opción; el aspecto de las deshabilitadas vive en `tema.md` («Usos») y en el modificador `c-side-menu__item--disabled`; el cierre de sesión se ofrece desde el menú lateral y desde la cabecera con el mismo `SessionService`.

## [2026-12-22] Los servicios y los modelos de Angular llevan su tipo en el nombre
**Contexto:** el curso nombra los servicios de la API `<controller>-api.ts` y los de los diálogos `-service.ts`, y ni los servicios de la API, ni el de la sesión, ni los modelos generados decían en su nombre lo que son.
**Decisión:** los servicios van en `<nombre>.service.ts` con clase `<Nombre>Service` (`provinces.service.ts`, `session.service.ts`, `confirm-dialog.service.ts`), y los modelos generados, en `<nombre>.model.ts` (`province.model.ts`), con la opción `modelFileSuffix=.model` del generador. En los modelos solo cambia el fichero: el tipo conserva el nombre del contrato (`Province`).
**Alternativas descartadas:** los nombres del curso (`provinces-api.ts`, `confirm-dialog-service.ts`); añadir el sufijo `Model` a los tipos, porque dejarían de llamarse como en `openapi.yaml`.
**Consecuencias:** los nombres de los servicios difieren del curso a propósito (los modelos en `.model.ts` coinciden con él); `ProvincesApi`, `MunicipalitiesApi`, `AutonomousCommunitiesApi` y `Session` pasan a `ProvincesService`, `MunicipalitiesService`, `AutonomousCommunitiesService` y `SessionService`. Los modelos se siguen importando desde `generated/model/models`.

## [2026-12-22] La implementación de cada servicio va en `impl`
**Contexto:** la carpeta de cada modelo en `service` juntaba la interfaz del servicio y su implementación.
**Decisión:** en todos los módulos, la interfaz `<Modelo>Service` está en `domain.service.<modelo>` y `<Modelo>ServiceImpl`, en `domain.service.<modelo>.impl`. Sus tests `unit` siguen el mismo paquete. Precisa las entradas «Un servicio por modelo» y «Un repositorio por modelo y carpetas por modelo en el dominio».
**Alternativas descartadas:** dejar la interfaz y la implementación en la misma carpeta.
**Consecuencias:** una carpeta más por modelo y un import más donde se construye el servicio.

## [2026-12-22] Los controladores van en una subcarpeta por modelo
**Contexto:** los controladores de todos los modelos de un módulo estaban juntos en `internal.controller`, mientras el dominio ya se organiza en carpetas por modelo.
**Decisión:** en todos los módulos, cada controlador va en `internal.controller.<modelo>`; el `<Nombre>ExceptionHandler`, común al módulo, sigue en `internal.controller`.
**Alternativas descartadas:** dejar todos los controladores en `internal.controller`.
**Consecuencias:** una carpeta más por modelo; el `<Nombre>ExceptionHandler` sigue cubriendo las subcarpetas con `basePackageClasses` y las reglas de ArchUnit (`..controller..`) no cambian.
