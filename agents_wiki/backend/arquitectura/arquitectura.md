# Arquitectura del backend

Referencia: https://cesguiro.es/doku.php/clase/daw/dws/modulith

## Módulos
Un módulo por funcionalidad (`catalog`, `order`, `payment`...). Ejemplo para `catalog`:

- `catalog` (raíz): la API pública `CatalogModule`; los DTOs públicos en `catalog.dto`.
- `catalog.internal.application`: `CatalogModuleImpl` y los casos de uso (`CatalogUseCase`).
- `catalog.internal.controller`: `CatalogController`.
- `catalog.internal.domain`: modelos, las interfaces `CatalogService` y `CatalogRepository`, y `CatalogServiceImpl`.
- `catalog.internal.persistence`: `CatalogRepositoryImpl`, entidades JPA, repositorios de Spring Data y mapeadores MapStruct.

`CatalogRepositoryImpl` implementa la interfaz del dominio apoyándose en los repositorios de Spring Data, que no salen de `persistence`.

## Diseño guiado por el dominio (DDD)
El dominio es el centro de cada módulo y las dependencias del código apuntan hacia él (inversión de dependencias):

`controller → application → domain ← persistence`

- Las reglas de negocio viven en `domain`, que no depende de ninguna otra capa.
- Lo que el dominio necesita del exterior (base de datos, servicios externos) lo declara como interfaz propia, y la capa externa la implementa. Ejemplo: `CatalogRepository` está en `domain` y `CatalogRepositoryImpl`, en `persistence`.
- El dominio no recibe ni devuelve entidades JPA ni DTOs de la API o de contratos externos; la conversión se hace en la capa externa.

## DTOs
- Los controladores y las APIs públicas de los módulos (`<Nombre>Module`) reciben y devuelven DTOs, nunca modelos de dominio ni entidades JPA.
- Los modelos de negocio no salen del módulo, así no se exponen datos sensibles como la contraseña.
- Ningún DTO de salida incluye la contraseña ni su hash.

## Reglas de dependencia
- Flujo de llamadas: `Controller → UseCase → Service`.
- Un módulo usa a otro solo por su API pública y sus DTOs, nunca nada de `internal`.
- Los casos de uso atienden flujos de usuario y comprueban las políticas de acceso antes de llamar al servicio.
- Un caso de uso no llama a otro, y `<Nombre>Module` no depende de casos de uso.
- Los modelos de dominio son privados del módulo; entre módulos solo se guardan identificadores.
- El dominio no depende de JPA, MapStruct, Spring ni `jakarta.validation`.
- Las excepciones del dominio interno de un módulo no cruzan su API pública; lo que cruza el límite forma parte del contrato público.
- Se verifica en cada build con Spring Modulith (`ApplicationModules.of(Application.class).verify()`) y ArchUnit.

## Objetos de valor
- Los conceptos con reglas (`Money`, `Iban`, el número de documento…) son tipos propios en `domain`, inmutables, que validan al construirse y lanzan su propia excepción de dominio.
- `Money` es un decimal con dos decimales, mayor o igual que cero; la condición «mayor que cero» se aplica al importe de `Payment`.
- Los DTOs validan el formato con Jakarta Validation; los objetos de valor garantizan la regla venga de donde venga el dato.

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

## Transacciones
- `@Transactional` delimita la unidad de trabajo en el caso de uso.
- Las entidades se cargan y se convierten a modelos de dominio dentro de la transacción.

## Contratos
- Una interfaz por servicio externo: `VisaContract`, `BankContract`, `FactoryContract`.
- Los `*Contract` son interfaces de salida hacia aplicaciones externas; no confundir con `<Nombre>Module`, la API que un módulo ofrece a los demás.
- Dónde viven las integraciones está abierto (Q62).
- Los estados de la fábrica se traducen a nuestros enums en un único sitio.

Lee además `agents_wiki/backend/arquitectura/datos.md` si tocas el esquema o las entidades y `agents_wiki/backend/arquitectura/api_seguridad.md` si tocas endpoints, errores o autenticación.

Lee además `agents_wiki/general/tests/tests.md` antes de escribir o cambiar un test.
