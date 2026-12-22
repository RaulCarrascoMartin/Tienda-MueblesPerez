# Capa controller

Capa de entrada HTTP del módulo: `catalog.internal.controller`, con cada controlador en la subcarpeta de su modelo. Ver el mapa de paquetes y las reglas entre módulos en `arquitectura.md`.

## DTOs
- Los controladores y las APIs públicas de los módulos (`<Nombre>Module`) reciben y devuelven DTOs, nunca modelos de dominio ni entidades JPA.
- Los modelos de negocio no salen del módulo, así no se exponen datos sensibles como la contraseña.
- Ningún DTO de salida incluye la contraseña ni su hash.

Lee además `agents_wiki/backend/arquitectura/api_seguridad.md` si tocas endpoints, errores o autenticación.
