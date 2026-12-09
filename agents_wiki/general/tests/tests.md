# Tests

Referencia: https://logongas.es/doku.php?id=clase:daw:daw-proyecto:tema06

| Tipo | Qué prueba | Herramienta | Dónde está | Cómo se ejecuta |
|---|---|---|---|---|
| `unit` | La lógica del dominio | JUnit 5 y Mockito, sin Spring ni base de datos | `backend/src/test/java`, en el paquete de la clase | `mvn package` |
| `arch` | Las capas, los nombres y las dependencias | ArchUnit | `backend/src/test/java` | `mvn package` |
| `api` | Cada endpoint: código de estado y JSON | Playwright (`request`, sin navegador) | `tests/api/<entity>.spec.ts` | `npm run test:api` en `tests/` |
| `e2e` | La aplicación completa desde el navegador | Playwright con Chromium | `tests/e2e/<entity>.spec.ts` | `npm run test:e2e` en `tests/` |

- Testcontainers no se ejecuta dentro de `mvn package`. La persistencia se comprueba con los tests de API de Playwright contra MariaDB real.

## `unit`
- Un test por comportamiento (lo que devuelve, valida o lanza), en `<Clase>Test` (`OrderServiceTest`), con el caso descrito en `@DisplayName`.
- Los repositorios se sustituyen por mocks; los DAOs no se prueban en `unit`. Los casos de persistencia que importan (borrado con `orphanRemoval`, actualización de líneas, ids ajenos, consultas con `join fetch`, rollback ante restricciones) se cubren con `api` o, como extra opcional, con `@DataJpaTest` y Testcontainers (`@AutoConfigureTestDatabase(replace = NONE)`, `flush()` y `clear()` antes de recargar). Los controladores y la persistencia se prueban con `api`.

## `arch`
- Las clases acaban en `ArchTest`. Cada test explica en su `@DisplayName` y en un comentario qué comprueba, por qué y sus excepciones.
- Reglas mínimas:
  - `domain` no depende de Spring, JPA, MapStruct ni `jakarta.validation`.
  - `controller` y `persistence` no dependen entre sí.
  - `EntityManager`, las clases `*Dao`/`*DaoJpa` y las entidades `*Entity` solo se usan dentro de `..persistence..`, y nadie extiende `JpaRepository`.
  - `domain` no depende de ninguna otra capa (`controller`, `application`, `persistence`) ni de ningún otro módulo.
  - Los controladores acaban en `Controller` y están en `..controller..`.
  - Las clases `<Nombre>RepositoryImpl` están en `..persistence..` e implementan una interfaz de `domain`.
  - No hay ciclos entre paquetes.
- Si el código ya incumple una regla nueva, `FreezingArchRule.freeze(...)` congela esos casos y solo falla con los nuevos; la carpeta `archunit_store` se sube a git.

## `api` y `e2e`
- Quedan fuera del build: necesitan la aplicación del worktree levantada y la base de datos recién borrada.
- Comparten `tests/playwright.config.ts`, con un proyecto para cada tipo. El puerto sale de `FRONTEND_PORT` (4200 por defecto), y la configuración carga el `.env` del worktree si existe.
- Parten de los datos de las migraciones `R__`, y cada test es independiente.
- `api`: el caso correcto de cada endpoint y cada error previsto (400 por validación, 404 por id inexistente, 409 por valor único repetido), un test por escenario.
- `e2e`: un test por criterio de aceptación, que le da nombre. Se selecciona por `data-testid`, `getByRole` o `getByLabel`, nunca por clase CSS.
