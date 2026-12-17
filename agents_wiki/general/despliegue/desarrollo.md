# Entorno de desarrollo

- La base de datos va en Docker. El backend y el frontend se ejecutan directamente en la máquina.
- Cada worktree tiene sus propios puertos y guarda sus datos en `tmp/db`.
- Swagger UI (`http://localhost:8080/api/swagger-ui.html`) sale del código, no de `openapi.yaml`: springdoc lo reconstruye a partir de los controladores generados, así que solo enseña lo que ya está programado y puede no coincidir con el contrato si falta regenerar.
- Si RabbitMQ también va en local está abierto (Q49).

## Arrancar en local
1. `docker compose up -d`. Usa el `DB_PORT` de tu `.env` (copiado de `.env.example`); si no existe, el puerto por defecto es el 3306.
2. Backend, desde `backend/`: `application.properties` no lee `.env`, así que hay que poner `DB_PORT` a mano en el entorno con el mismo valor antes de arrancar (`$env:DB_PORT=3307` en PowerShell, `export DB_PORT=3307` en bash), y luego `./mvnw spring-boot:run`.
3. Frontend, desde `frontend/`: `npm start`. `npm start`, `npm run build` y `npm test` regeneran antes los modelos del API (`openapi-generator-cli`, que corre en la JVM), así que piden Java instalado aunque el resto del frontend no lo use.

## Migraciones
- Se numeran con fecha y hora: `V202612031030__create_furniture.sql`.
- Una migración que ya está en `develop` no se edita: se crea otra.
- Una migración que solo está en tu rama se puede editar; después borra `tmp/db` de ese worktree y arranca de nuevo.
- Antes de `issue-finish`, si en `develop` ha entrado una migración posterior a la tuya, renombra la tuya para que quede la última. No se usa `out-of-order`.

## Flujo de git
Referencia: tema 3 de https://logongas.es/doku.php?id=clase:daw:daw-proyecto:tema03. El git diario pasa por la skill `/do-git-flow`.

- Toda tarea empieza por un issue con etiqueta `feature` o `bug`, con rama `<slug>-<N>` y worktree `../tienda-wt-<slug>-<N>`.
- La carpeta principal se queda siempre en `develop` y limpia.
- Sin pull requests: `issue-finish` fusiona en local con squash.
- `issue-finish` ejecuta los tests y se detiene si falla alguno o si la revisión por IA deja hallazgos graves abiertos.
