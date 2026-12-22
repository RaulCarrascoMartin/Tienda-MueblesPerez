# Decisiones tomadas — Proyecto Muebles Pérez

Decisiones cerradas en la sesión de preguntas. Las preguntas abiertas están en `pendiente.md`. La numeración Q es la de la sesión.

Fuentes leídas:
- Enunciado de la tienda: https://logongas.es/doku.php?id=clase:daw:daw-proyecto:aplicaciones:tienda
- Las cinco aplicaciones: https://logongas.es/doku.php?id=clase:daw:daw-proyecto:aplicaciones:start
- Páginas de VISA, banco, fábrica, RabbitMQ, requisitos no funcionales y comunidades/provincias/municipios, todas bajo `aplicaciones:`.
- Flujo de trabajo y entorno: temas 3, 4, 6 y 7 en https://logongas.es/doku.php?id=clase:daw:daw-proyecto:tema03 (y `tema04`, `tema06`, `tema07`).
- Desarrollo Web Servidor (DWS), que el requisito común manda seguir: https://cesguiro.es/doku.php/clase/daw/dws/start. Leídas las 11 unidades de teoría y las 9 prácticas.

---

## Contexto

- **Q1:** el objetivo es construir esta aplicación como proyecto final de DAW y cerrar todas las decisiones antes de empezar.
- **Q2:** el equipo son 3 personas. El alcance del MVP se decide más tarde (ver Q6, Q7 y Q8 en `pendiente.md`).
- **Q40:** VISA, el banco y la fábrica son aplicaciones de otros grupos con las que hay que conectar. Las integraciones son parte del proyecto, y el contrato de cada una está en su página.

## Stack

| Área | Decisión | Origen |
|---|---|---|
| Lenguaje | Java 25 (última LTS; la siguiente prevista es Java 29, en septiembre de 2027) | Q3 |
| Framework | Spring Boot 4.2.0 | Q3, Q9 |
| Base de datos | MariaDB con migraciones Flyway (incluye la carga de las tablas del INE). Versión 12.3.4 LTS, imagen `mariadb:12.3.4` (Q59) | Q4 |
| Frontend | Angular 22 con Angular Material (exige TypeScript 6 y Node 22.22.3 o superior) | Q5, Q10 |
| Build del backend | Maven con Maven Wrapper (`mvnw`) | Q29 |

Versiones fijadas en el repo para que los tres uséis lo mismo:
- Java 25 en `pom.xml`.
- Node en `.nvmrc` (22.22.3 o superior).
- `packageManager` y `engines` en `package.json`.

## Requisitos no funcionales del curso (Q31)

Leídos en la página común. Lo que fija y ya se respeta:
- **Contenedores:** nginx (sirve Angular y redirige `/api`), servidor Java, MariaDB y el RabbitMQ de clase.
- El servidor Java es el único componente que accede a la base de datos, a las APIs de otras aplicaciones y a RabbitMQ.
- Seguir lo visto en DWS: arquitectura limpia, API first con OpenAPI, login con JWT y validación.
- El panel solo es accesible para los trabajadores.
- Toda validación del formulario se repite en el backend.
- El CVV de la tarjeta no se guarda: se envía a VISA al cobrar.
- Todo el tráfico va por HTTP, sin HTTPS, por ser red interna.
- Despliegue en `http://<alumno>.daw.cip.fpmislata.com`. "Lo que no está desplegado no existe".
- El arnés de agentes se evalúa, y hay que automatizar todo lo posible con scripts, skills y agentes.

## Flujo de trabajo (Q12)

Seguís el flujo del tema 3, con la skill `/do-git-flow`:
- Un único repositorio `tienda/` con `AGENTS.md`, `.claude/skills`, `backend/src`, `frontend/src` y `scripts/`.
- Dos ramas fijas: `develop` (integración) y `main` (producción, nunca se trabaja en ella).
- Todo trabajo empieza por un issue, con etiqueta `feature` o `bug`. Cada issue tiene una rama `<slug>-<N>` y un worktree `../tienda-wt-<slug>-<N>`.
- La carpeta principal se queda siempre en `develop` y limpia.
- Sin pull requests. La rama se fusiona en local con squash (`issue-finish`) y la revisión la hace la IA.
- Todo el git diario pasa por la skill. Fuera de ella no se ejecuta ningún git que modifique el repositorio.
- Prohibidos: `git pull`, `--force`, `--no-verify`, `stash` y `rebase`.
- El repositorio de la aplicación debe ser público.

## Arnés de agentes (Q67, cerrada el 14/12)

Sale de los apuntes 7, 8 y 9:
- **`AGENTS.md`** en la raíz, corto: qué es el proyecto, órdenes, convenciones que no se deducen del código, límites y el índice de `agents_wiki/` con cuándo leer cada documento.
- **Ningún `CLAUDE.md`.** Cuando haya código, un test fallará si aparece uno.
- **El conocimiento va en `agents_wiki/`, no en skills.** Se descartan las skills de conocimiento `k-` (`k-modulos`, `k-tests`, `k-openapi`): repetirían la wiki y acabarían diciendo cosas distintas.
- **Las acciones van en skills `do-`**, en `.claude/skills/<skill>/`, con sus subagentes en `subagents/`. Una skill `do-` no copia reglas: manda leer la wiki.
- **Skills del proyecto:**
  - `/do-git-flow`: todo el git (Q12).
  - `/do-planificar` y `/do-planificar-aplicar` (añadidas el 15/12, issue #13): planificar en solo lectura, con un hook que impide modificar nada, y aplicar el plan con `/do-programar`, una vez por fase. Los planes se guardan en `agents_plans/AAAAMMDD-HHMMSS-n-slug/` y se suben a git; `n` es el número del issue, o `0` si el plan es general. Salen de las skills `do-plan` y `do-plan-aplicar` de https://github.com/lgonzalezmislata/prueba2. Se llaman distinto para no chocar con una skill personal `do-plan`.
  - `/do-programar`: programa siguiendo la wiki y lo revisa en bucle con subagentes nuevos. Un revisor comprueba solo las reglas de la wiki y escribe `revision-programacion.md`; una cadena de falsadores comprueba si esa revisión es cierta. Máximo 5 rondas y 5 falsadores seguidos; al llegar a un tope, explica al usuario qué falla y por qué se repite, y le pide una solución. Si lo pedido choca con una regla, pregunta al usuario si es adrede: si lo es, lo hace y lo apunta como excepción (nunca con los «Límites» de `AGENTS.md`).
  - `/do-comprobar-peticion-usuario`: con el mismo par revisor y falsador, comprueba si lo hecho es lo que pidió el usuario y le propone corregirlo con `/do-programar`.
  - `/do-revisar-wiki`: `/do-programar` la ofrece solo si hubo excepciones. Con el mismo par revisor y falsador, propone cambiar las reglas que chocan con lo que el usuario pidió a propósito (con entrada en el ADR si cambia una decisión) y busca incoherencias de la wiki: índice de `AGENTS.md`, mapa de `guia_wiki.md`, «Lee además» y preguntas cerradas. Lo que el usuario acepta lo hace `/do-programar`.
- Cada revisor y cada falsador es un subagente nuevo, porque quien ha escrito algo tiende a darlo por bueno.
- Para Angular se usan además las skills externas `angular-developer` (de `angular/skills`) y `angular-material-developer` (de `mofirojean/angular-ui-skills`), copiadas tal cual en `.claude/skills/` (ver `agents_wiki/frontend/arquitectura/estructura/raiz.md`). Son la excepción a las skills en español porque no son nuestras, y si chocan con la wiki, manda la wiki.

## Pruebas y entorno (Q33)

- **Entorno local:** la base de datos va en Docker. El backend y el frontend se ejecutan directamente en la máquina, con puertos propios por worktree. Los datos de cada worktree están en `tmp/db`. Si también va RabbitMQ en local queda por decidir (Q49).
- **Cuatro tipos de test:**
  - `unit`: JUnit 5 y Mockito.
  - `arch`: ArchUnit.
  - `api`: Playwright.
  - `e2e`: Playwright.
- **Q54:** no usamos Testcontainers dentro de `mvn package`, porque la construcción del Dockerfile no puede lanzar contenedores. La persistencia se comprueba con los tests de API de Playwright contra MariaDB real. Los `@DataJpaTest` con Testcontainers quedan como extra opcional, fuera del build.
- Los tests se ejecutan en `issue-finish`, que se detiene si falla alguno o si la revisión por IA deja hallazgos graves abiertos.
- No hay CI de tests. GitHub Actions solo se usa para desplegar.

## Arquitectura

- **Q13, Q34 y Q46:** monolito modular con arquitectura por capas. Cuadra con DWS, cuyo tema 1 fija como decisión de referencia una arquitectura por capas desplegada como monolito modular.
  - Cada módulo es una funcionalidad (`order`, `catalog`, `payment`…) y dentro lleva capas.
  - Las capas de cada módulo y quién llama a quién están en Q52 (`Controller → UseCase → Service`).
  - Un módulo usa a otro solo a través de su API pública, nunca de su `repository` ni de sus entidades internas.
  - Las reglas se comprueban con ArchUnit, escritas al arrancar el proyecto o cuando cambia una regla.
  - Los estados de `Order` y `Purchase` se modelan como una máquina de estados explícita.
- **Q52:** la estructura interna de cada módulo coincide con la del tema 4 de DWS (https://cesguiro.es/doku.php/clase/daw/dws/modulith). Ejemplo para `catalog`:
  - `catalog` (raíz): la API pública `CatalogModule`, y sus DTOs públicos en `catalog.dto`.
  - `catalog.internal.application`: `CatalogModuleImpl` y los casos de uso `CatalogUseCase`.
  - `catalog.internal.controller`: `CatalogController`.
  - `catalog.internal.domain`: modelos, `CatalogService` y la interfaz `CatalogRepository`.
  - `catalog.internal.persistence`: `CatalogRepositoryImpl`, las entidades JPA y los mapeadores MapStruct.
  - Reglas: la raíz del módulo es su API pública y `internal` es privado. Un módulo solo depende de la API pública y los DTOs de otro, nunca de su `Impl`, su `Service` ni nada de `internal`. Los casos de uso atienden flujos de usuario y comprueban sus políticas de acceso antes de llamar al servicio. Un caso de uso no llama a otro caso de uso, y `CatalogModule` no depende de casos de uso. Los modelos de dominio son privados del módulo, y entre módulos solo se guardan identificadores.
  - El dominio no depende de JPA, MapStruct, Spring ni `jakarta.validation`.
  - Se verifica en cada build con Spring Modulith (`ApplicationModules.of(Application.class).verify()`) y con ArchUnit (`Controller → UseCase → Service`).
- **Q45 y Q45b:** se mantienen interfaces, que llamamos contratos.
  - Una interfaz por servicio externo: `VisaContract`, `BankContract`, `FactoryContract`.
  - La interfaz pública con la que un módulo se ofrece a otros se llama `<Nombre>Module` (por ejemplo `OrderModule`, con implementación `OrderModuleImpl`), como en el tema 4 de DWS.
- **Q11:** el reparto del trabajo entre los 3 es por funcionalidad completa, de la base de datos a la pantalla. Quién lleva qué queda pendiente.
- **Q30:** identificadores.
  - Las entidades usan `BIGINT AUTO_INCREMENT` como clave interna.
  - Los números de documento (`MP-PED-2026-0015`, números de factura) son una columna única aparte.
  - Las tablas del INE usan su código oficial como clave, como cadena de texto para no perder los ceros a la izquierda.
  - La dirección guarda solo el municipio, y la provincia se deduce de él.
  - La API comprueba siempre que un cliente solo accede a sus propios datos, sea cual sea el id.

- **Q53:** los conceptos con reglas (`Money`, `Iban`, el número de documento…) son objetos de valor en `domain`, que validan al construirse y lanzan su propia excepción. Los DTOs usan Jakarta Validation generada desde `openapi.yaml`, y el dominio nunca la importa. `Money` es mayor o igual que cero; «mayor que cero» se exige al importe de `Payment`.
- **Q56:** las llamadas entre módulos son síncronas, por `<Nombre>Module`. De momento no se usan eventos de aplicación entre módulos. Los mensajes de RabbitMQ de las integraciones entran por un listener que llama a un caso de uso.
- **Q58 (parte de concurrencia):** los servicios no guardan estado entre peticiones y el dominio es bloqueante. Los hilos virtuales se activan solo si la carga lo pide. El cliente HTTP sigue abierto en `pendiente.md`.
- **Q10 (cerrada el 21/12):** el frontend es una sola aplicación Angular con Angular Material, componentes standalone y señales, con dos áreas de carga diferida: `/tienda`, pública (visitantes y clientes), y `/panel`, solo para trabajadores y protegida por guards según el rol. Se comparten los servicios y los modelos generados desde `openapi.yaml`, y se despliega una sola cosa. Las rutas están en `agents_wiki/frontend/arquitectura/estructura/raiz.md`.

## Esquema y datos de prueba

- **Q18 y Q35:** Flyway es el único dueño del esquema, con `spring.jpa.hibernate.ddl-auto=validate` y `spring.jpa.open-in-view=false`. Las migraciones `V__` (esquema, carga del INE y usuario `admin`) van en `db/migration` y corren en todos los entornos. Los datos de prueba son migraciones `R__` en `db/testdata`, activas solo en desarrollo y tests, y deben poder repetirse sin duplicar. Producción empieza sin datos de prueba.

## Nombres en la base de datos

- **Q59:** las tablas van en plural y `snake_case` (`orders`, `order_lines`, `discount_codes`), y las columnas en `snake_case`. `orders` sustituye a `customer_order`. La imagen es `mariadb:12.3.4`.

## Seguridad

- **Q14 y Q55:** Spring Security con JWT y dos roles, `CUSTOMER` y `WORKER`. El primer trabajador `admin` se crea con una migración Flyway, con contraseña cifrada con BCrypt y cambio obligatorio en el primer acceso.
  - **Módulo `users` único**, con las tablas `users` (email, hash de contraseña y rol) y `refresh_tokens`. Los módulos de clientes y trabajadores guardan su `userId` y no dependen de `users`.
  - **Tokens:** acceso JWT de 15 minutos y refresh opaco de 7 días, guardado como hash, con rotación y logout.
  - **Endpoints:** `POST /api/users` (registro, siempre crea `CUSTOMER`), `POST /api/auth/login`, `POST /api/auth/refresh` y `POST /api/auth/logout`.
  - **Contraseñas:** BCrypt con `PasswordEncoder`, mínimo de 8 caracteres.
- **Q37:** secretos.
  - Las credenciales de la base de datos se leen de las variables de entorno `DB_USER` y `DB_PASSWORD`; si no están, se usa el valor de desarrollo de `application.properties` (`tienda`), como en el curso.
  - La clave de firma del JWT se lee de una variable de entorno.
  - Tiene un valor de desarrollo en `application.properties` y el valor real solo en el servidor, nunca en el repo público.
  - Lo mismo vale para las claves de API del banco y de la fábrica.

## Dinero y documentos

- **Q15:** importes como `DECIMAL(12,2)` en MariaDB y `BigDecimal` en Java, nunca `double`. La factura sigue la regla de la página: base = total / 1,21 redondeada a céntimos, e IVA = total − base (ejemplo: total 640,80, base 529,59, IVA 111,21).
- **Q21:** facturas y albaranes en PDF, generados desde una plantilla HTML (Thymeleaf) convertida con OpenHTMLtoPDF. El PDF se guarda al emitirlo para que no cambie aunque cambie la plantilla.

## Carrito

- **Q23:** se puede añadir al carrito sin haber entrado. Mientras no hay sesión, el carrito se guarda en el navegador (`localStorage`). Al iniciar sesión, se guarda en la base de datos (entidad `Cart`) y se vacía el `localStorage`. Si un mueble ya está en el carrito de la base de datos, se suman las cantidades.

## API y contrato (Q47)

- **API first con OpenAPI.** Se escribe primero `openapi.yaml` en el repo.
  - De él se generan las interfaces y DTOs del backend (con `openapi-generator`, como plugin de Maven) y los modelos TypeScript de Angular.
  - Swagger UI lo genera springdoc a partir de los controladores, no de ese archivo (ver `agents_wiki/general/despliegue/desarrollo.md`), y queda activo solo en desarrollo y en la demo, no en un entorno público.
- Esto sustituye a Q19 y Q28, que generaban el contrato desde el código con springdoc.
- **Según DWS:** el archivo vive en `src/main/resources/openapi.yaml`, el código generado no se edita y se regenera con `mvn compile`. Los errores usan el esquema `Problem` (RFC 9457) con `type`, `title`, `status` y `detail`. La versión del contrato (`info.version`) sube cuando cambia la API.

## Idioma y nombres

- **Q17:** todo el código va en inglés (clases, tablas, endpoints, métodos, variables).
- **Q32 y Q38 (cambiada el 03/12):** los ficheros markdown (incluidos `README.md`, `AGENTS.md`, `agents_wiki/` y la especificación de requisitos con sus criterios de aceptación) y las skills van en español. El código y todos los tests (`unit`, `arch`, `api` y `e2e`) van en inglés. La parte de git va en español (títulos de issues, mensajes de commit, nombres de rama y slug), como en el curso.
- **Q25 y Q39:** la interfaz de la aplicación web (Angular) y los PDF de facturas y albaranes van en español.
- **Q27:** lo que se recibe o se envía a un contrato externo se adapta a él. Los DTOs de integración con VISA, banco y fábrica (los `record` de los mensajes y las peticiones) mantienen los nombres y formatos del contrato (`cifVendedor`, `estado`, `baseImponible`…), aunque estén en español. Esos nombres quedan confinados al módulo de integración. Los estados de la fábrica (`EN_FABRICACION`…) se traducen a nuestros enums en un único sitio, y el resto del código es todo inglés.
- **Q26:** glosario del dominio, que irá en el README del repo.

| Español | Inglés |
|---|---|
| Cliente | `Customer` |
| Trabajador | `Worker` |
| Mueble | `Furniture` |
| Categoría | `Category` |
| Carrito | `Cart` |
| Código de descuento | `DiscountCode` |
| Pedido | `Order` (tabla `orders`) |
| Pago | `Payment` |
| Compra | `Purchase` |
| Factura | `Invoice` |
| Albarán | `DeliveryNote` |
| Factura recibida | `ReceivedInvoice` |
| Comunidad autónoma | `AutonomousCommunity` |
| Provincia | `Province` |
| Municipio | `Municipality` |

Estados de `Order`:

| Español | Inglés |
|---|---|
| Pendiente de pago | `PENDING_PAYMENT` |
| Recibido | `RECEIVED` |
| Pendiente del segundo pago | `PENDING_SECOND_PAYMENT` |
| Preparado | `READY` |
| Enviado | `SHIPPED` |
| Entregado | `DELIVERED` |
| Cancelado | `CANCELLED` |

---

## Contratos de las integraciones (resumen)

Fuente: las páginas de VISA, banco y fábrica. Los detalles completos están allí.

- **VISA:** `POST /api/pagos` en `http://visa.daw.cip.fpmislata.com`, sin clave de API. Se envía importe, referencia (número de pedido), `comercio.fuc`, `comercio.terminal` y los datos de la tarjeta. Responde 200 con `id`, `estado` (`AUTORIZADO` o `DENEGADO`) y `motivo`.
- **Banco:** `POST /api/transferencias` con `X-API-Key`. Los campos son `ibanOrigen`, `ibanDestino`, `nombreDestino`, `importe` y `concepto`. Responde 200 con el id o 422 con un motivo (`CUENTA_AJENA`, `IBAN_INCORRECTO`, `IMPORTE_INCORRECTO`, `SALDO_INSUFICIENTE`). Las transferencias recibidas llegan por la cola `comercio.transferencia.recibida.{CIF}`.
- **Fábrica:** `POST /api/pedidos` y `POST /api/pedidos/{numero}/cancelacion`, con `X-API-Key`. Recibís el estado y la factura por las colas `comercio.pedido.estado.{CIFtienda}` y `comercio.factura.emitida.{CIFtienda}`.
- **RabbitMQ:** broker de clase `rabbitmq.daw.cip.fpmislata.com`, con usuario y contraseña en variables de entorno. Dependencia `spring-boot-starter-amqp`, `JacksonJsonMessageConverter` y `default-requeue-rejected=false`. Solo una aplicación puede consumir las colas de un CIF.
- **Idempotencia:** una transferencia con un `id` ya aplicado no se aplica otra vez, una factura de una compra que ya tiene una no se guarda dos veces, y un estado igual al actual no cambia nada.

## Reglas del enunciado que se mantienen

Vienen de la página del proyecto y no se han discutido:
- Los precios incluyen un 21 % de IVA.
- El pago puede ser completo o en dos plazos del 50 %. No se entrega nada hasta que está todo pagado.
- Un código de descuento por pedido, sin caducidad. Más del 10 % da una advertencia y más del 20 % no se permite.
- Los pedidos conservan los precios del momento en que se hicieron.
- Los muebles no se borran, se dan de baja.
- Se puede cancelar un pedido solo antes del primer pago.
