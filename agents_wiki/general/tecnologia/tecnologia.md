# Tecnología común

- API: contrato OpenAPI; `openapi-generator` para el backend y los modelos de Angular.
- Tests: Playwright para `api` y `e2e`.
- Las versiones se fijan en el repositorio.

## Restricciones
- Se sigue el curso Desarrollo Web Servidor (DWS): https://cesguiro.es/doku.php/clase/daw/dws/start
- Solo el servidor Java accede a la base de datos, a las APIs externas y a RabbitMQ.
- Toda validación del formulario se repite en el backend.
- El CVV no se guarda: se envía a VISA al cobrar.
- Todo el tráfico va por HTTP, sin HTTPS (red interna).
- El arnés de agentes se evalúa: se automatiza con scripts, skills y agentes.

Lee además `agents_wiki/backend/tecnologia/tecnologia.md` si tocas `backend/` y `agents_wiki/frontend/tecnologia/tecnologia.md` si tocas `frontend/`.
