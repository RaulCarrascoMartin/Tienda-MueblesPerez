# Entorno de desarrollo

- La base de datos va en Docker. El backend y el frontend se ejecutan directamente en la máquina.
- Cada worktree tiene sus propios puertos y guarda sus datos en `tmp/db`.
- Swagger UI se sirve desde `openapi.yaml`.
- Si RabbitMQ también va en local está abierto (Q49).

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
