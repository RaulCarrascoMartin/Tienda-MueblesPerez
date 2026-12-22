# Arquitectura del backend

Referencia: https://cesguiro.es/doku.php/clase/daw/dws/modulith

## Módulos
Un módulo por funcionalidad (`catalog`, `order`, `payment`...). Ejemplo para `catalog`:

- `catalog` (raíz): la API pública `CatalogModule`; los DTOs públicos en `catalog.dto`.
- `catalog.internal.application`: `CatalogModuleImpl`, que implementa la API pública y llama directamente a los servicios del dominio que necesite (`ProductService`...); en la raíz van también las demás clases de `application`. Los casos de uso de los flujos de usuario, cada uno en su propia clase (`CreateProductUseCase`, `GetProductUseCase`...), van en `catalog.internal.application.usecase`, en una carpeta por modelo (`productUseCase`).
- `catalog.internal.controller`: los controladores, que llaman a los casos de uso, cada uno en la subcarpeta de su modelo en `lowerCamelCase` (`controller.product` con `ProductController`); el `<Nombre>ExceptionHandler`, común al módulo, va en la raíz de `controller`.
- `catalog.internal.domain`, con una subcarpeta por tipo: `model` (una carpeta por modelo en `lowerCamelCase`, por ejemplo `product`, con el modelo y sus objetos de valor), `service` (un servicio por modelo, cada uno en una carpeta por modelo, con la interfaz en ella y la implementación en su subcarpeta `impl`: `service.product` con `ProductService` y `service.product.impl` con `ProductServiceImpl`), `repository` (un repositorio por modelo, cada interfaz en una carpeta por modelo: `repository.product` con `ProductRepository`) y `exception` (las excepciones de un solo modelo, como las «no encontrado», en una carpeta por modelo, y las que sirven a varios modelos en la raíz de `exception`).
- `catalog.internal.persistence`, con estos subpaquetes (ver `capas/persistence.md`):
  - `dao`: la interfaz `ProductDao`.
  - `dao.entity`: las entidades JPA (`ProductEntity`).
  - `dao.impl.jpa`: `ProductDaoJpa`, que usa `EntityManager`.
  - `repository.mapper`: `ProductPersistenceMapper`.
  - `repository.impl`: un `<Modelo>RepositoryImpl` por modelo (`ProductRepositoryImpl`).
  - `projection`: las proyecciones de consulta.

`ProductRepositoryImpl` implementa la interfaz del dominio apoyándose en los DAOs y en el mapper. Los DAOs usan `EntityManager` directamente (sin Spring Data), y ni ellos, ni las entidades, ni el `EntityManager` salen de `persistence`.

## Diseño guiado por el dominio (DDD)
El dominio es el centro de cada módulo y las dependencias del código apuntan hacia él (inversión de dependencias):

`controller → application → domain ← persistence`

- Las reglas de negocio viven en `domain`, que no depende de ninguna otra capa ni de ningún otro módulo: ni de su API pública ni de sus DTOs. Lo que necesita de fuera lo declara como interfaz propia, que `application` o `persistence` implementan.
- Lo que el dominio necesita del exterior (base de datos, servicios externos) lo declara como interfaz propia, y la capa externa la implementa. Ejemplo: `ProductRepository` está en `domain.repository.product` y `ProductRepositoryImpl`, en `persistence`.
- El dominio no recibe ni devuelve entidades JPA ni DTOs de la API o de contratos externos; la conversión se hace en la capa externa.

## Reglas de dependencia
- Flujo de una persona usuaria: `Controller → UseCase → Service`.
- Flujo entre módulos: `<Nombre>Module → <Nombre>ModuleImpl → Service`. Un módulo que llama a otro nunca pasa por un caso de uso.
- Un módulo usa a otro solo por su API pública y sus DTOs, nunca nada de `internal`.
- Los casos de uso representan flujos de entrada iniciados por una persona usuaria. Coordinan el flujo y comprueban las condiciones de acceso propias de ese flujo (rol, estar logueada, ser la dueña) antes de llamar al servicio.
- Un servicio puede usar los repositorios de otros modelos de su módulo, pero no llama a otro servicio.
- Las reglas e invariantes de negocio van en el servicio, porque deben cumplirse venga la llamada de una persona o de otro módulo. Ejemplo: el módulo de envíos puede cancelar un pedido sin actuar como su dueña, así que «ser la dueña» se comprueba en el caso de uso y no en el servicio.
- Si varios flujos necesitan la misma operación, la comparten a través del servicio, no entre casos de uso.
- Cada caso de uso es una clase separada `<Accion><Entidad>UseCase`, con una sola responsabilidad; nunca se agrupan varios en un mismo fichero ni en una clase `<Nombre>UseCase` genérica.
- Los casos de uso van en `application/usecase`, agrupados en una carpeta por modelo con el nombre `<modelo>UseCase` en `lowerCamelCase` (por ejemplo, los de `Product` en `catalog.internal.application.usecase.productUseCase`). `<Nombre>ModuleImpl` y las demás clases de `application` van en la raíz de `application`.
- Un caso de uso no llama a otro (acoplaría ambos flujos y arrastraría las decisiones de acceso del invocado), y `<Nombre>Module` no depende de casos de uso.
- Los modelos de dominio son privados del módulo; entre módulos solo se guardan identificadores.
- El dominio no depende de JPA, MapStruct, Spring ni `jakarta.validation`.
- Las excepciones del dominio interno de un módulo no cruzan su API pública; lo que cruza el límite forma parte del contrato público.
- Se verifica en cada build con Spring Modulith (`ApplicationModules.of(Application.class).verify()`) y ArchUnit, que además exige `Controller → UseCase → Service` dentro del módulo, que los casos de uso no se invoquen entre sí y que `<Nombre>Module` no dependa de ellos.

## Nombres de los métodos
- Servicio: `find<Modelos>` devuelve una lista (`findProvinces`); `get<Modelo>`, uno, y lanza la excepción «no encontrado» si no existe (`getProvince`); `create<Modelo>`, `update<Modelo>` y `delete<Modelo>` escriben; `<modelo>Exists` responde sí o no (`municipalityExists`).
- Comprobaciones privadas del servicio que lanzan una excepción si no se cumplen: empiezan por `require` (`requireExistingProvince`, `requireFreeCode`). No se llama a un `get<Modelo>` ignorando lo que devuelve: se le da nombre con un `requireExisting<Modelo>`.
- Repositorio: `find<Modelo>By<Campo>` devuelve un `Optional` (`findProvinceByCode`); `findAll<Modelos>` y `find<Modelos>By<Campo>`, una lista.
- DAO: sin el nombre del modelo, que ya está en la interfaz (`findById`, `findByProvinceCodeOrderedByName`, `existsByProvinceCode`, `delete`).
- Escritura en repositorio y DAO: si la base de datos genera el id, `save` en ambos (ver `capas/persistence.md`); si la clave viene de fuera, como los códigos del INE, `create<Modelo>` y `update<Modelo>` en el repositorio e `insert` en el DAO.

## Comunicación entre módulos
- Las llamadas entre módulos son síncronas, por `<Nombre>Module`.
- De momento no se usan eventos de aplicación entre módulos.
- Los mensajes de RabbitMQ de las integraciones externas entran por un listener que llama a un caso de uso.

## Concurrencia
- Los servicios no guardan estado entre peticiones.
- El dominio se escribe bloqueante y secuencial.
- Se usan los hilos de plataforma por defecto; los hilos virtuales (`spring.threads.virtual.enabled=true`) se activan solo si la carga lo pide, y se mide su efecto.

## Exposición de los módulos
- Los subpaquetes de un módulo son internos para Spring Modulith, así que `catalog.dto` se expone con `@org.springframework.modulith.NamedInterface("dto")` en su `package-info.java`.
- Cada módulo declara sus dependencias permitidas en el `package-info.java` de su raíz, por ejemplo `@org.springframework.modulith.ApplicationModule(allowedDependencies = "catalog::dto")`. Para llamar además a `CatalogModule`, que está en la raíz, la lista incluye también `catalog`.

## Contratos
- Una interfaz por servicio externo: `VisaContract`, `BankContract`, `FactoryContract`.
- Los `*Contract` son interfaces de salida hacia aplicaciones externas; no confundir con `<Nombre>Module`, la API que un módulo ofrece a los demás.
- Los estados de la fábrica se traducen a nuestros enums en un único sitio.

Lee además `agents_wiki/backend/arquitectura/datos.md` si tocas el esquema o las entidades y `agents_wiki/backend/arquitectura/api_seguridad.md` si tocas endpoints, errores o autenticación.

## Documentos por capa
Lee el de la capa que tocas:
- `agents_wiki/backend/arquitectura/capas/controller.md`: controladores y DTOs.
- `agents_wiki/backend/arquitectura/capas/application.md`: casos de uso, `<Nombre>ModuleImpl` y transacciones.
- `agents_wiki/backend/arquitectura/capas/domain.md`: modelos, objetos de valor y validación.
- `agents_wiki/backend/arquitectura/capas/persistence.md`: DAOs, repositorios, mappers y consultas.
- `agents_wiki/backend/arquitectura/datos.md`: esquema, migraciones y entidades.
- `agents_wiki/backend/arquitectura/api_seguridad.md`: endpoints, errores y autenticación.

Lee además `agents_wiki/general/tests/tests.md` antes de escribir o cambiar un test.
