# Tecnología del backend

- Java 25 (fijado en `pom.xml`), Spring Boot 4.2.0, Maven con Maven Wrapper.
- Base de datos: MariaDB 12.3.4 LTS (imagen `mariadb:12.3.4`, la misma en local, tests y producción) con migraciones Flyway (incluida la carga de las tablas del INE).
- Persistencia: JPA con Hibernate; los DAOs usan `EntityManager` y no se usan repositorios de Spring Data (ADR del 2026-12-09). Dependencias como en el curso: `spring-boot-starter-data-jpa` (solo por Hibernate y JPA), `mariadb-java-client` en `runtime`, `flyway-core` y `flyway-mysql`; comprueba los nombres en Spring Boot 4.2. Credenciales por variables de entorno.
- Seguridad: Spring Security con JWT.
- PDF: plantilla HTML con Thymeleaf convertida con OpenHTMLtoPDF.
- Tests: JUnit 5 y Mockito (`unit`), ArchUnit (`arch`).
