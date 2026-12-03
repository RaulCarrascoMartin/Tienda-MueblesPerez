# Tecnología del backend

- Java 25 (fijado en `pom.xml`), Spring Boot 4.2.0, Maven con Maven Wrapper.
- Base de datos: MariaDB 12.3.4 LTS (imagen `mariadb:12.3.4`, la misma en local, tests y producción) con migraciones Flyway (incluida la carga de las tablas del INE).
- Seguridad: Spring Security con JWT.
- PDF: plantilla HTML con Thymeleaf convertida con OpenHTMLtoPDF.
- Tests: JUnit 5 y Mockito (`unit`), ArchUnit (`arch`).
