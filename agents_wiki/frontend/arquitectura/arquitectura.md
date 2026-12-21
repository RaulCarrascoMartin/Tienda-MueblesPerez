# Arquitectura del frontend

Referencia: https://logongas.es/doku.php?id=clase:daw:diw:angular-estructura-carpetas

- Una sola aplicación Angular con Angular Material, componentes standalone y señales.
- Los modelos de la API se generan desde `openapi.yaml` y no se editan; los servicios que llaman a la API se escriben a mano (ver `estructura/api_core.md`).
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
| `estructura/diseno.md` | Nombrar clases (BEM), usar tokens, globales y layouts, o crear un diálogo |
| `estructura/tema.md` | Elegir colores, fuentes, tamaños, radios o bordes, o crear avisos de estado |
| `estilos/estilos.md` | Consultar el material del curso sobre componentes y sistema de diseño (temas 11 a 19) |
