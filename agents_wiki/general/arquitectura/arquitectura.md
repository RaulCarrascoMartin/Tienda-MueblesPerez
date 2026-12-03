# Arquitectura

- Un único repositorio con `backend/`, `frontend/` y `scripts/`.
- Backend: monolito modular con capas dentro de cada módulo.
- Frontend: aplicación Angular que habla con el backend solo a través de `/api`.
- El contrato entre ambos es `openapi.yaml`; los dos generan código a partir de él.
- Los estados de `Order` y `Purchase` se modelan como una máquina de estados explícita.

Lee además `agents_wiki/backend/arquitectura/arquitectura.md` si tocas `backend/` y `agents_wiki/frontend/arquitectura/arquitectura.md` si tocas `frontend/`.
