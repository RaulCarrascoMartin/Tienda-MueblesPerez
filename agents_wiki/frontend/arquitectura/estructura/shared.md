# Estructura del frontend: `shared/`

Componentes con interfaz que no son una funcionalidad.

```
shared/
├─ ui/                          genéricos: no conocen la app
│  ├─ components/<name>/        componente reutilizable (table, dialog-frame...)
│  ├─ dialogs/<name>/           diálogo reutilizable con su -service.ts (confirm-dialog)
│  └─ layout/<name>/            contenedor que coloca otros componentes (page, form-layout)
└─ common/<name>/               pieza propia de la app que no es funcionalidad
                                (main-layout, header, side-menu, footer, login)
```

- `ui/` es lo genérico y podría llevarse a otra app. `common/` es lo propio de la app que no es funcionalidad: el marco y el login.
- Un componente de `ui/` que importa un modelo de `api/` ya conoce la tienda: debe ir a `features/<funcionalidad>/components/`.
- Cada componente va en su carpeta con `.ts`, `.html`, `.scss` y `.spec.ts`.

## Componentes propios y de Material

| Componente | Por dentro | Qué aporta |
|---|---|---|
| `mp-table` | `mat-card` y `mat-table` | Columnas con `<mp-column>` |
| `mp-card` | `mat-card` | Título con icono y plegable |
| `mp-edit-field` | `mat-form-field` y `matInput` | Etiqueta, campo y ver contraseña |
| `mp-page-header` | `h1` nativo | Título de pantalla y hueco para los botones de cada pantalla |
| `mp-loading` | `mat-progress-bar` | Barra al cargar, errores y contenido al terminar |
| `mp-resource` | `mp-loading` | Recibe un `httpResource` de `api/` |
| `mp-dialog` | HTML propio; solo el botón × usa `mat-dialog-close` | Marco de los diálogos: título y botón de cerrar |
| `mp-title`, `mp-text`, `mp-messages`, `mp-read-field` | HTML propio | Material no tiene equivalente |

- Excepción: el botón `<button button>` no usa `matButton`; tiene su CSS con BEM y tokens, copiando medidas y estados de Material 3 pero no sus clases.

## `common/`
- `main-layout`: `mat-sidenav-container` con el menú a la izquierda y `<router-outlet>` a la derecha (`mode="over"` en móvil, `mode="side"` en escritorio).
- `header`: `mat-toolbar` con un `mat-menu` de usuario.
- `side-menu`: `mat-nav-list` con un `<a mat-list-item routerLink>` por opción.
- `login`: `mp-card` con dos `mp-edit-field` y un botón.
