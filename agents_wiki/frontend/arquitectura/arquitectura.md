# Arquitectura del frontend

Referencia: https://logongas.es/doku.php?id=clase:daw:diw:angular-estructura-carpetas

- Una sola aplicación Angular con Angular Material, componentes standalone y señales.
- El cliente de la API se genera desde `openapi.yaml`; el código generado no se edita.
- Los textos de la interfaz van en español; el código, en inglés.
- Sin sesión, el carrito vive en `localStorage`; al iniciar sesión pasa al backend y se vacía `localStorage`.
- El panel solo es accesible para los trabajadores.

## Estructura de carpetas
Dentro de `src/`: `app/` (con `api/`, `core/`, `shared/` y `features/`) y `styles/`. Lee solo el documento que necesites:

| Documento | Cuándo |
|---|---|
| `estructura/raiz.md` | Ver la raíz de `src/`, `app.config.ts`, las rutas raíz y las reglas generales |
| `estructura/api_core.md` | Tocar `api/` (servicios y modelos del servidor) o `core/` (sesión, guards, interceptor) |
| `estructura/shared.md` | Tocar `shared/ui/` (genéricos) o `shared/common/` (marco, login) |
| `estructura/features.md` | Tocar una funcionalidad (`pages/`, `dialogs/`, `components/`) o decidir quién importa de quién |
| `estructura/styles.md` | Tocar el SASS, los tokens o el tema de Material |
| `estilos/estilos.md` | Consultar el material del curso sobre componentes y sistema de diseño (temas 11 a 19) |
