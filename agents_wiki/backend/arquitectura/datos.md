# Datos

- Las claves internas son `BIGINT AUTO_INCREMENT`.
- Los números de documento (`MP-PED-2026-0015`, números de factura) son una columna única aparte.
- Las tablas del INE usan su código oficial como clave, como cadena de texto para no perder los ceros a la izquierda.
- La dirección guarda solo el municipio; la provincia se deduce de él.
- El PDF se guarda al emitirlo, para que no cambie aunque cambie la plantilla.

## Nombres
- Las tablas van en plural y `snake_case`; las columnas, en `snake_case`.
- Los atributos y métodos Java van en `lowerCamelCase` (`createdAt`, `findByEmail`) y se corresponden con columnas en `snake_case` (`created_at`).
- Las clases Java van en singular y `UpperCamelCase`. La tabla de abajo relaciona cada concepto con su tabla; la entidad JPA añade el sufijo `Entity` (`OrderEntity`) y declara la tabla con `@Table(name = "...")`. La interfaz del DAO es `OrderDao` y su implementación, `OrderDaoJpa`.
- `furniture` no tiene plural en inglés: la tabla se llama `furniture`.

| Clase | Tabla |
|---|---|
| `Customer` | `customers` |
| `Worker` | `workers` |
| `Furniture` | `furniture` |
| `Category` | `categories` |
| `Cart` | `carts` |
| `DiscountCode` | `discount_codes` |
| `Order` | `orders` |
| `Payment` | `payments` |
| `Purchase` | `purchases` |
| `Invoice` | `invoices` |
| `DeliveryNote` | `delivery_notes` |
| `ReceivedInvoice` | `received_invoices` |
| `AutonomousCommunity` | `autonomous_communities` |
| `Province` | `provinces` |
| `Municipality` | `municipalities` |

Convenciones:
- En un nombre compuesto solo va en plural la última palabra: `delivery_notes`.
- Una clave ajena es la entidad en singular más `_id`: `order_id`. Hacia las tablas del INE termina en `_code`: `province_code`.
- Las columnas de fecha y hora terminan en `_at`: `created_at`, `paid_at`.
- Las columnas booleanas llevan un prefijo como `is_` o `must_`: `is_active`, `must_change_password`.
- Las restricciones de clave ajena se llaman `fk_<tabla>_<tabla referenciada>`: `fk_order_lines_orders`. Si hay dos hacia la misma tabla, se añade la columna al final.

## Entidades JPA
Referencia: https://cesguiro.es/doku.php/clase/daw/dws/jpa
- Viven en `persistence.dao.entity`. Constructor sin argumentos `protected`; la clase y sus atributos persistentes no son `final`.
- Acceso por campos (`@Id` sobre el campo) y encapsulados; no se mezcla con acceso por propiedades.
- `@GeneratedValue(strategy = GenerationType.IDENTITY)` en las claves `BIGINT AUTO_INCREMENT`.
- Los enums van con `@Enumerated(EnumType.STRING)`; renombrar una constante exige migrar los datos.
- `@Column` (`nullable`, `length`, `precision`/`scale`) documenta, pero las restricciones reales están en las migraciones. Los importes: `@Column(precision = 12, scale = 2)` con `BigDecimal`.
- Los objetos de valor con varias columnas usan `@Embeddable`/`@Embedded` y el mapper los convierte; no se vuelven entidades.
- Relaciones: el propietario es el lado `@ManyToOne` con `@JoinColumn`; el inverso usa `mappedBy` con el nombre del atributo Java. Ambos lados se mantienen coherentes con `addX` y `removeX` en la entidad.
- Todas las asociaciones se declaran `fetch = FetchType.LAZY` (también `@ManyToOne` y `@OneToOne`, que por defecto son `EAGER`) y se cargan con `join fetch` por caso de uso.
- `cascade` y `orphanRemoval = true` solo para hijos que pertenecen en exclusiva al padre (`OrderEntity.lines`); nunca para entidades compartidas, y no sustituyen a `ON DELETE CASCADE`.
- Si una relación muchos a muchos tiene atributos propios, es una entidad intermedia, no `@ManyToMany`.
- Las relaciones entre módulos son identificadores, no asociaciones JPA.
- `@Version` en las entidades con modificaciones concurrentes.

## Esquema y migraciones
- Flyway es el único que cambia el esquema. Hibernate solo lo comprueba: `spring.jpa.hibernate.ddl-auto=validate`.
- `spring.jpa.open-in-view=false`.
- Sin Spring Data, las consultas las escribe cada DAO con `EntityManager` (JPQL o `find`). Las relaciones se cargan con `join fetch` dentro de la transacción del caso de uso, para evitar el problema N+1.
- `db/migration` tiene las migraciones `V__` (esquema, carga del INE y usuario `admin`) y se ejecuta en todos los entornos.
- `db/testdata` tiene las migraciones repetibles `R__` con los datos de prueba. Solo se activa en desarrollo y tests, con `spring.flyway.locations=classpath:db/migration,classpath:db/testdata` en el perfil `dev`.
- Una `R__` se vuelve a ejecutar cuando cambia su contenido, así que debe poder repetirse sin duplicar datos.
- Al crear el `pom.xml`, comprueba si Spring Boot 4.2 necesita `spring-boot-starter-flyway` además de `flyway-core` y `flyway-mysql`.

Lee además `agents_wiki/general/despliegue/desarrollo.md` antes de crear una migración.
