# Estructura del frontend: `shared/`

Componentes con interfaz que no son una funcionalidad.

```
shared/
├─ ui/                          genéricos: no conocen la app
│  ├─ components/<name>/        componente reutilizable (table, dialog...)
│  ├─ dialogs/<name>/           diálogo reutilizable con su .service.ts (confirm-dialog)
│  └─ layouts/<name>/           contenedor que coloca otros componentes (page, form-layout)
└─ common/<name>/               pieza propia de la app que no es funcionalidad
                                (main-layout, header, side-menu, footer, login)
```

- `ui/` es lo genérico y podría llevarse a otra app. `common/` es lo propio de la app que no es funcionalidad: el marco y el login.
- Un componente de `ui/` que importa un modelo de `api/` ya conoce la tienda: debe ir a `features/<funcionalidad>/components/`.
- Cada componente de `shared/` va en su carpeta con `.ts`, `.html`, `.scss` y `.spec.ts`. En `features/`, solo los `components/` llevan `.scss`.

## Componentes propios y de Material

| Componente | Por dentro | Qué aporta |
|---|---|---|
| `mp-table` | `mat-table` | Columnas con `<mp-column>`; lista normal (`data`) o filas agrupadas (`groups`); con `clickable`, filas pulsables con flecha que emiten `rowClick` |
| `mp-card` | `mat-card` | Título con icono y plegable |
| `mp-edit-field` | `mat-form-field` y `matInput` | Etiqueta, campo, error, ver contraseña y `focus()` |
| `mp-select-field` | `mat-form-field` y `mat-select` | Etiqueta, desplegable de opciones, error y `focus()` |
| `mp-page-header` | `h1` nativo | Título de pantalla y hueco para los botones de cada pantalla |
| `mp-panel` | HTML propio | Panel de un listado: `<mp-panel-top>`, contenido y `<mp-panel-footer>` |
| `mp-search-field` | `mat-form-field` y `matInput` | Buscador con icono, `ariaLabel` obligatorio y `focus()` |
| `mp-state-message` | `mat-progress-spinner` al cargar; `mat-icon` en los demás | Estado de una pantalla o listado: cargando, error o vacío, con hueco para un botón |
| `mp-resource` | `mp-state-message` | Recibe uno o varios `httpResource` de `api/`: cargando, error con «Reintentar» o el contenido |
| `mp-dialog` | HTML propio; solo el botón × usa `mat-dialog-close` | Marco de los diálogos: título, botón de cerrar (sin él con `closable` a `false`); un clic fuera no cierra y Escape sí; con `busy` a `true` no cierran ni la × ni Escape |
| `mp-confirm-dialog` (en `ui/dialogs/`) | `mp-dialog` | «Cancelar» y «Aceptar», o el texto de la acción si es destructiva («Borrar» por defecto, u otro con `action`); se abre con `ConfirmDialogService.open()`, que devuelve `Promise<boolean>` |
| `mp-title`, `mp-text`, `mp-messages`, `mp-read-field` | HTML propio | Material no tiene equivalente |

- Excepción: el botón `<button button>` no usa `matButton`; tiene su CSS con BEM y tokens, copiando medidas y estados de Material 3 pero no sus clases. Tiene dos entradas: `importance` (`primary`, `secondary`, `tertiary`) y `variant` (`normal`, `alternative`, `danger`).
- El contenido de `mp-resource` va en un `<ng-template>`: no se crea hasta que todos los recursos tienen valor.
- `mp-resource` saca los mensajes de error con el token `ERROR_MESSAGES` (`resource/error-messages.ts`), porque `ui/` no puede importar de `api/`. `app.config.ts` lo provee con `errorMessages()` de `api/api.ts`, y los tests que pintan un `mp-resource` dan una función falsa.

## `common/`
- `main-layout`: `mat-sidenav-container` con el menú a la izquierda y `<router-outlet>` a la derecha (`mode="over"` en móvil y `mode="side"` en escritorio, según `BreakpointObserver` con `Breakpoints.Handset`).
- `header`: `mat-toolbar` con un `mat-menu` de usuario.
- `side-menu`: las opciones del panel en cuatro secciones con título (`mat-nav-list` con un `<a mat-list-item>` por opción; las sin pantalla, deshabilitadas) y, tras un separador, un `mat-action-list` final con «Mis datos» y «Salir».
- `login`: `mp-card` con dos `mp-edit-field` y un botón.
