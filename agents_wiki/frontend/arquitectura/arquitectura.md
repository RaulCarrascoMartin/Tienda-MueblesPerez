# Arquitectura del frontend

- El cliente de la API se genera desde `openapi.yaml`; el código generado no se edita.
- Los textos de la interfaz van en español; el código, en inglés.
- Sin sesión, el carrito vive en `localStorage`; al iniciar sesión pasa al backend y se vacía `localStorage`.
- El panel solo es accesible para los trabajadores.

La estructura interna (áreas, carga diferida, guards, componentes standalone, señales) está abierta (Q10).
