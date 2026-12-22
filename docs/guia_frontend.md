# Cómo funciona el frontend

Guía para entender la web de Muebles Pérez (Angular 22 + Angular Material) sin saber mucho de Angular: qué hace cada pieza, de qué depende y a quién llama. Describe el código de `frontend/src/` a 21/12/2026; si el código cambia, hay que actualizarla.

No son reglas. Las reglas están en `agents_wiki/frontend/`; esto solo explica lo que hay.

---

## 1. La idea en un minuto

La web es una **SPA**: el navegador carga una sola página (`index.html`) y Angular cambia lo que se ve según la URL, sin recargar.

Hay cinco tipos de pieza, y cada una tiene un trabajo:

| Pieza | Trabajo | Ejemplo |
|---|---|---|
| **Página** (`pages/`) | Una pantalla con URL. Pide los datos y decide qué hacer al pulsar. | `ProvinceList` en `/provincias` |
| **Componente** (`components/`) | Un trozo de pantalla. Recibe datos (`input`) y avisa de lo que pasa (`output`). No llama al backend. | `ProvinceForm`, `Table`, `Button` |
| **Diálogo** (`dialogs/`) | Una ventana encima de la pantalla. Son **dos ficheros**: el componente que se ve y un servicio que lo abre. | `CommunityDialog` + `CommunityDialogService` |
| **Servicio de API** (`api/`) | La única pieza que habla con el backend. | `ProvincesService` |
| **Servicio de estado** (`core/`) | Guarda algo que comparte toda la web. | `SessionService` (el usuario conectado) |

El camino típico es siempre el mismo:

```mermaid
flowchart LR
    U[Usuario] -->|pulsa| P[Página]
    P -->|pide datos o guarda| A[Servicio de api/]
    A -->|HTTP /api/...| B[(Backend)]
    P -->|le pasa datos| C[Componentes de shared/ui]
    C -->|le avisa de clics| P
    P -->|abre| DS[Servicio del diálogo]
    DS -->|crea| D[Componente del diálogo]
    D -->|guarda o borra| A
    D -->|al cerrarse devuelve un resultado| DS
    DS -->|resultado| P
```

---

## 2. Cómo arranca la web

```mermaid
flowchart TD
    I["index.html<br/>tiene &lt;mp-app&gt; y carga las fuentes"] --> M["main.ts<br/>bootstrapApplication(App, appConfig)"]
    M --> C["app.config.ts<br/>configuración global"]
    M --> A["app.ts (App)<br/>solo tiene &lt;router-outlet /&gt;"]
    A --> R["app.routes.ts<br/>decide qué componente va en el router-outlet"]
```

| Fichero | Qué hace |
|---|---|
| `src/index.html` | La única página HTML. Carga las fuentes (Cormorant Infant, Mulish) y los iconos de Material. Dentro del `<body>` solo está `<mp-app>`. |
| `src/main.ts` | Arranca Angular con el componente `App` y la configuración `appConfig`. |
| `app/app.config.ts` | Los "proveedores" globales: el router, `HttpClient`, el idioma español (`es-ES`), el euro como moneda y `ERROR_MESSAGES` (ver §5.3). Todavía no hay interceptor de autenticación. |
| `app/app.ts` + `app.html` | El componente raíz. Su plantilla es solo `<router-outlet />`: el hueco donde el router pone la pantalla que toque. |
| `app/app.routes.ts` | La tabla de URLs (ver §3). |
| `src/styles.scss` | Los estilos globales y el tema de Material (ver §10). |
| `proxy.conf.json` | En desarrollo (`npm start`), manda todo lo que empieza por `/api` al backend en `http://localhost:8080`. |

---

## 3. Las rutas: qué URL enseña qué

Las rutas están en dos niveles: `app.routes.ts` (las generales) y un `*.routes.ts` por funcionalidad. Todas usan **carga perezosa** (`loadComponent` / `loadChildren`): el código de una pantalla no se descarga hasta que alguien entra en ella.

```mermaid
flowchart TD
    root["app.routes.ts"] --> login["/login → Login"]
    root --> layout["'' → MainLayout<br/>(cabecera + menú + router-outlet)"]
    root --> any["** (cualquier otra) → redirige a /provincias"]
    layout --> red["'' → redirige a /provincias"]
    layout --> com["/provincias/comunidades → community.routes.ts"]
    layout --> prov["/provincias → province.routes.ts"]
    com --> cl["'' → CommunityList"]
    prov --> pl["'' → ProvinceList"]
    prov --> pc["nueva → ProvinceCreate<br/>(guard de cambios sin guardar)"]
    prov --> pd[":code → ProvinceDetail<br/>(guard de cambios sin guardar)"]
```

| URL | Pantalla | Nota |
|---|---|---|
| `/login` | `Login` | Fuera del layout: sin cabecera ni menú. |
| `/provincias` | `ProvinceList` | Listado agrupado por comunidad. |
| `/provincias/nueva` | `ProvinceCreate` | Va **antes** de `:code`; si no, «nueva» se tomaría como un código. |
| `/provincias/08` | `ProvinceDetail` | Edita la provincia y lista sus municipios. Borrarla se confirma en un diálogo, sin ruta propia. |
| `/provincias/comunidades` | `CommunityList` | Va **antes** de `/provincias` en `app.routes.ts` por lo mismo. |

**Rutas anidadas.** `MainLayout` tiene su propio `<router-outlet />`. Así, la cabecera y el menú se quedan quietos y solo cambia el centro de la pantalla.

---

## 4. Las carpetas y quién puede usar a quién

```
src/app/
├── api/            ← habla con el backend
│   ├── generated/  ← modelos generados desde openapi.yaml (NO se editan)
│   ├── api.ts      ← apiUrl() y errorMessages()
│   ├── provinces/  municipalities/  autonomous-communities/
├── core/auth/      ← SessionService (usuario conectado, simulado)
├── shared/
│   ├── common/     ← piezas del marco: MainLayout, Header, SideMenu, Login
│   └── ui/
│       ├── components/  ← piezas visuales reutilizables (Button, Table, Resource…)
│       └── dialogs/     ← diálogos reutilizables (ConfirmDialog)
└── features/       ← una carpeta por funcionalidad
    ├── community/  ← comunidades autónomas
    └── province/   ← provincias y sus municipios
        ├── pages/       ← pantallas con ruta
        ├── components/  ← trozos de pantalla solo de esta funcionalidad
        └── dialogs/     ← diálogos solo de esta funcionalidad
```

Las dependencias van en una sola dirección:

```mermaid
flowchart TD
    F["features/"] --> S["shared/"]
    F --> API["api/"]
    SC["shared/common"] --> CORE["core/"]
    SC --> SUI["shared/ui"]
    API --> GEN["api/generated"]
    SUI -. "no importa api/: recibe ERROR_MESSAGES<br/>inyectado desde app.config.ts" .-> API
```

- `features/` puede usar `shared/`, `api/` y los `components/` y `dialogs/` de otra funcionalidad, nunca sus `pages/`.
- `shared/ui` **no** sabe nada del backend: por eso `Resource` recibe la función de los mensajes de error por inyección (§5.3) en vez de importarla de `api/`.
- Hoy ninguna funcionalidad importa de otra (`province` no importa de `community`).

---

## 5. La capa `api/`: hablar con el backend

### 5.1 Los modelos generados

`npm run generate:api` lee `backend/src/main/resources/openapi.yaml` y crea en `api/generated/model/` las interfaces TypeScript (`Province`, `Municipality`, `MunicipalityCreate`, `Problem`…). Se lanza solo con `npm start`, `npm run build` y `npm test`. **No se editan a mano**: si falta un campo, se cambia el contrato.

### 5.2 Los servicios de API

Hay un servicio por recurso del backend. Todos tienen la misma forma:

| Servicio | Lecturas (`httpResource`) | Escrituras (`HttpClient`, devuelven `Observable`) |
|---|---|---|
| `ProvincesService` | `getProvinces()`, `getProvince(code)` | `createProvince`, `updateProvince`, `deleteProvince` |
| `MunicipalitiesService` | `getMunicipalities(provinceCode)` | `createMunicipality`, `updateMunicipality`, `deleteMunicipality` |
| `AutonomousCommunitiesService` | `getAutonomousCommunities()`, `getAutonomousCommunity(code)` | `createAutonomousCommunity`, `updateAutonomousCommunity`, `deleteAutonomousCommunity` |

**Lecturas con `httpResource`.** No devuelven los datos, sino un **recurso**: un objeto que hace la petición solo y que se puede consultar en cualquier momento:

- `isLoading()` → ¿está cargando?
- `hasValue()` / `value()` → los datos, cuando han llegado.
- `error()` → el error, si falló.
- `reload()` → repite la petición (se usa tras guardar algo).

Si recibe una señal como parámetro (`getProvince(code)`), **repite la petición sola cuando la señal cambia**. Por eso, si cambias de `/provincias/08` a `/provincias/46`, la provincia se recarga sin hacer nada.

**Escrituras con `HttpClient`.** Devuelven un `Observable`: la petición no sale hasta que alguien hace `.subscribe({ next, error })`. Quien la llama (la página o el diálogo) decide qué hacer al acabar.

### 5.3 `api.ts`: dos funciones de ayuda

- `apiUrl('provinces', '08')` → `/api/provinces/08`. Codifica cada trozo para que un carácter raro no rompa la URL.
- `errorMessages(error)` → convierte un error HTTP en una lista de frases para el usuario:
  - Sin conexión (estado 0, 502 o 504) → «No se puede conectar con el servidor.»
  - Respuesta `Problem` del backend → sus `errors`, o si no su `detail`.
  - Cualquier otra cosa → «No se ha podido completar la operación…».

`app.config.ts` registra `errorMessages` bajo el token `ERROR_MESSAGES` (definido en `shared/ui/components/resource/error-messages.ts`). Así `Resource`, que está en `shared/ui`, puede usarla sin importar `api/`.

---

## 6. `core/auth/SessionService`: la sesión (simulada)

`SessionService` es un servicio único para toda la web (`providedIn: 'root'`) que guarda el nombre del usuario en una señal.

| Método | Qué hace | Quién lo llama |
|---|---|---|
| `logIn(username)` | Guarda el nombre. No llama al backend. | `Login` |
| `logOut()` | Borra el nombre y va a `/login`. | `Header` (menú del avatar) y `SideMenu` («Salir») |
| `username` (señal) | El nombre actual. | `Header` lo usa para las iniciales del avatar |

Todavía no hay seguridad: no hay guards que impidan entrar sin sesión ni token en las peticiones.

---

## 7. `shared/common`: el marco de la aplicación

| Componente | Qué enseña | Depende de |
|---|---|---|
| `MainLayout` | La cabecera arriba, el menú lateral y el `<router-outlet />` en el centro. Usa `BreakpointObserver`: en móvil el menú se superpone (`over`) y está cerrado; en escritorio está fijo (`side`) y abierto. | `Header`, `SideMenu`, `mat-sidenav` |
| `Header` | La barra superior con el avatar (iniciales del usuario) y un menú para salir. | `SessionService` |
| `SideMenu` | Las secciones Ventas, Catálogo, Operaciones y Administración. Solo «Provincias» tiene `path`; las opciones sin `path` salen deshabilitadas (aún no existen). «Salir» llama a `sessionService.logOut()`. | `SessionService`, `RouterLink` |
| `Login` | Un formulario de correo y contraseña dentro de un `Card`. Cualquier dato entra: llama a `sessionService.logIn()` y navega a `/`. | `SessionService`, `Card`, `EditField` |

---

## 8. `shared/ui/components`: las piezas visuales reutilizables

Ninguna llama al backend. Reciben datos por `input`, avisan por `output` y algunas exponen un método `focus()`.

| Componente | Selector | Qué hace | Entradas / salidas importantes | Lo usan |
|---|---|---|---|---|
| `Button` | `<button button>` | Da estilo a un `<button>` normal (se escribe como atributo, así sigue siendo un botón nativo). | `importance` (primary/secondary/tertiary → forma), `variant` (normal/alternative/danger → color), `stretchOnMobile` | Casi todo |
| `PageHeader` | `mp-page-header` | El título de la pantalla y, a la derecha, lo que le metas dentro (botones). | `heading` | Todas las páginas |
| `Panel` | `mp-panel` | La caja blanca de un listado. Tiene tres zonas: `<mp-panel-top>` (buscador), el contenido y `<mp-panel-footer>` (contador). Las zonas solo salen si las pones. | — | Listados, `ProvinceForm` |
| `Resource` | `mp-resource` | **Enseña el estado de uno o varios recursos**: un spinner mientras cargan, un error con botón «Reintentar» si fallan, o el contenido cuando todos tienen valor. | `resource` (uno o una lista), `loadingMessage`, `errorHeading`; el contenido va en un `<ng-template>` | Todas las páginas |
| `StateMessage` | `mp-state-message` | Un aviso de cargando, error o vacío, con icono, título y mensajes. | `variant`, `icon`, `heading`, `messages` | `Resource`, listados vacíos, errores de guardado |
| `Table` | `mp-table` | Una `mat-table` en la que las columnas se declaran con `<mp-column>`. Admite lista normal (`data`) o agrupada (`groups`). Si es `clickable`, cada fila tiene flecha y emite `rowClick`. | `data` / `groups`, `caption`, `clickable`, `(rowClick)` | Listados |
| `Column` | `mp-column` | No pinta nada: solo le dice a `Table` qué columna hay. | `header`, `field`, `variant` (normal/code/name) | Dentro de `mp-table` |
| `SearchField` | `mp-search-field` | Un buscador con lupa. | `[(value)]`, `ariaLabel`, `placeholder`; método `focus()` | `ProvinceList`, `ProvinceDetail` |
| `normalizeText()` | función | Quita tildes y mayúsculas para que «avila» encuentre «Ávila». | — | Los filtros de búsqueda |
| `EditField` | `mp-edit-field` | Un campo de texto de Material con su etiqueta y su error. Si es contraseña, tiene el ojo para verla. | `label`, `[(value)]`, `error` (texto; vacío = sin error), `type`, `maxlength`, `inputmode`; método `focus()` | Formularios, `Login` |
| `SelectField` | `mp-select-field` | Un desplegable de Material. | `label`, `options`, `[(value)]`, `error`; método `focus()` | `ProvinceForm` |
| `Card` | `mp-card` | Una tarjeta con título, icono y opción de plegarse. | `title`, `icon`, `collapsible` | `Login` |
| `Dialog` | `mp-dialog` | **El marco de todos los diálogos**: título, botón ✕ y el contenido. Además hace que un clic fuera **no** cierre el diálogo, pero Escape sí. Con `busy`, ni ✕ ni Escape cierran. | `heading`, `closable`, `busy`, `role`, `ariaLabel` | Todos los diálogos (§9) |

**`[(value)]` (doble sentido).** `EditField`, `SelectField` y `SearchField` usan `model()`: si escribes `[(value)]="name"`, el campo lee la señal `name` y la actualiza cuando el usuario escribe.

**El truco del `<ng-template>` en `Resource`.** El contenido se mete en un `<ng-template>` para que **no se cree hasta que los datos han llegado**. Así, dentro se puede escribir `communities.value()!` sin miedo: si el recurso estuviera en error, `value()` lanzaría una excepción.

---

## 9. Los diálogos (lo que más lía)

### 9.1 Las tres piezas de un diálogo

Cada diálogo tiene **tres piezas** con trabajos distintos:

```mermaid
flowchart LR
    P["Página<br/>(p. ej. CommunityList)"] -->|"1. await service.open(opciones)"| S["Servicio del diálogo<br/>(p. ej. CommunityDialogService)"]
    S -->|"2. MatDialog.open(Componente, { data, width… })"| D["Componente del diálogo<br/>(p. ej. CommunityDialog)"]
    D -->|"3. lo envuelve"| M["Marco mp-dialog<br/>(Dialog): título, ✕, Escape"]
    D -->|"4. llama a la API"| A["Servicio de api/"]
    D -->|"5. dialogRef.close(resultado)"| S
    S -->|"6. devuelve la Promise con el resultado"| P
```

| Pieza | Trabajo | Lo que **no** hace |
|---|---|---|
| **Servicio** (`*-dialog.service.ts`) | Abre el diálogo con `MatDialog`: le pasa los datos (`data`), el ancho, la etiqueta accesible y el foco inicial. Espera a que se cierre (`afterClosed()`) y lo convierte en una `Promise` con el resultado. | No enseña nada ni llama al backend. |
| **Componente** (`*-dialog.ts` + `.html`) | Lo que se ve dentro: el formulario, los botones, las llamadas a la API y los errores. Recibe los datos con `inject(MAT_DIALOG_DATA)` y se cierra con `dialogRef.close(resultado)`. | No sabe quién lo abrió ni qué pasa después. |
| **Marco `mp-dialog`** (`shared/ui/components/dialog`) | El título, el botón ✕ y el comportamiento común: clic fuera no cierra y Escape sí. | No sabe qué hay dentro. |

**¿Por qué un servicio aparte?** Para que la página escriba solo `const result = await this.dialogs.open({...})` y no tenga que saber nada de `MatDialog`, anchos ni opciones. Además, todos los sitios que abren el mismo diálogo lo abren igual.

**El resultado.** Cerrar con ✕, Escape o «Cancelar» devuelve `undefined` (`false` en los que solo confirman). Solo se devuelve algo (`'created'`, `'updated'`, `'deleted'`…) cuando de verdad se guardó o se borró. La página mira el resultado: si hay, recarga la lista y saca un aviso (`MatSnackBar`).

### 9.2 Los cuatro diálogos que hay

| Diálogo | Servicio que lo abre | Quién llama al servicio | Qué devuelve | Llama a |
|---|---|---|---|---|
| `ConfirmDialog` (genérico, `shared/ui/dialogs/`) | `ConfirmDialogService.open({ title, message })` | `ProvinceCreate` y `ProvinceDetail` (al salir con cambios sin guardar), `ProvinceDetail` (antes de guardar) y `ProvinceMunicipalityDialog` (antes de borrar un municipio) | `Promise<boolean>`: `true` solo si se pulsa el botón que ejecuta la acción («Aceptar» o, si es destructiva, su texto: «Borrar», «Salir sin guardar») | Nada: solo pregunta |
| `CommunityDialog` | `CommunityDialogService.open({ mode, community? })` | `CommunityList` (botón «Nueva comunidad» y clic en una fila) | `'created'` / `'updated'` / `'deleted'` / `undefined` | `AutonomousCommunitiesService` |
| `ProvinceMunicipalityDialog` | `ProvinceMunicipalityDialogService.open({ province, municipality? })` | `ProvinceDetail` (botón «Nuevo municipio» y clic en un municipio) | `'created'` / `'saved'` / `'deleted'` / `undefined` | `MunicipalitiesService` y `ConfirmDialogService` |
| `ProvinceDeleteDialog` | `ProvinceDeleteDialogService.open({ province, communityName })` | `ProvinceDetail` (botón «Borrar la provincia») | `Promise<boolean>`: `true` solo si la provincia se ha borrado | `ProvincesService` |

### 9.3 `ConfirmDialog`: el más sencillo

```html
<mp-dialog [heading]="data.title">
  <p>{{ data.message }}</p>
  <button ... [mat-dialog-close]="false">Cancelar</button>
  <button ... [mat-dialog-close]="true">{{ confirmText() }}</button>
</mp-dialog>
```

Su única lógica es el texto del segundo botón (`confirmText()`): «Aceptar» o, si la acción es destructiva, lo que hace («Borrar» por defecto, u otro texto con `action`). `mat-dialog-close` cierra el diálogo con ese valor. El servicio comprueba `=== true`, así que cerrar de cualquier otra forma cuenta como «no».

### 9.4 `ProvinceMunicipalityDialog`: un diálogo que abre otro diálogo

Es el ejemplo más completo de cómo encajan las piezas. Así es editar y borrar un municipio:

```mermaid
sequenceDiagram
    actor U as Usuario
    participant PD as ProvinceDetail (página)
    participant MDS as ProvinceMunicipalityDialogService
    participant MD as ProvinceMunicipalityDialog
    participant F as ProvinceMunicipalityForm
    participant CDS as ConfirmDialogService
    participant API as MunicipalitiesService

    U->>PD: clic en la fila de un municipio
    PD->>MDS: await open({ province, municipality })
    MDS->>MD: MatDialog.open(…, { data })
    MD->>F: [mode]="edit", [municipality], …
    U->>F: pulsa «Borrar»
    F-->>MD: (remove)
    MD->>CDS: await open({ title: "¿Borrar …?" })
    CDS-->>MD: true (Borrar)
    MD->>API: deleteMunicipality(code).subscribe
    alt el backend dice que sí
        API-->>MD: next
        MD->>MDS: dialogRef.close('deleted')
        MDS-->>PD: 'deleted'
        PD->>PD: municipalities.reload() + aviso «Municipio borrado»
    else 409 (hay direcciones que lo usan)
        API-->>MD: error
        MD->>F: [errorMessages]="['Hay direcciones que lo usan.']"
        Note over MD: el diálogo sigue abierto con el error
    end
```

Fíjate en el reparto:

- **`ProvinceMunicipalityForm`** (componente) tiene los campos y valida en el navegador (5 cifras, que empiece por el código de la provincia, que haya nombre). No llama a la API: emite `save`, `cancel` o `remove`.
- **`ProvinceMunicipalityDialog`** recibe esos avisos, llama a la API con su método `run()` y decide el mensaje de error (409 → «Ya existe un municipio con ese código.»).
- **`ProvinceDetail`** solo abre el diálogo y reacciona al resultado.

### 9.5 `CommunityDialog`: la confirmación dentro del mismo diálogo

`CommunityDialog` no abre un `ConfirmDialog` para borrar: **cambia su propio contenido**. Tiene una señal `confirming`:

- `false` → enseña el formulario (código y nombre).
- `true` → enseña los datos de solo lectura, «Cancelar» y «Borrar».

`askDelete()` pone `confirming` a `true` y espera una `Promise<boolean>` que resuelven `acceptDelete()` (`true`) o `cancelDelete()` (`false`, y vuelve al formulario). Se hace así para que el error del borrado («tiene provincias») se vea en el mismo sitio y «Cancelar» vuelva a la edición.

Además, el formulario está escrito dentro del diálogo (no hay un `CommunityForm` aparte) y el foco se mueve a mano con `afterRenderEffect`.

### 9.6 `ProvinceDeleteDialog`: confirmar y borrar

Enseña los datos de la provincia con `ProvinceDelete`, «Cancelar» y «Borrar». No usa el `ConfirmDialog` genérico porque ese se cierra al confirmar: aquí el diálogo hace el borrado y, si falla («Tiene municipios. Borra antes sus municipios.»), sigue abierto con el motivo. Mientras borra, no se puede cerrar (`[busy]="deleting()"`).

Como se abre encima de `ProvinceDetail`, al cancelar el formulario sigue como estaba, con los cambios sin guardar. Si se borra, la página vuelve al listado sin preguntar por esos cambios.

### 9.7 Detalles comunes de los diálogos

- `closeOnNavigation: false` (confirmación y comunidad): el botón «Atrás» del navegador puede abrir la confirmación «¿Salir sin guardar?», y el cambio de URL no debe cerrarla.
- El ancho sale del token `--mp-sys-layout-width-5`, con un máximo de `92vw` en móvil.
- En el alta, el diálogo no tiene ✕ (`[closable]="false"`): se sale con «Cancelar» o Escape.

---

## 10. Las funcionalidades, pantalla a pantalla

### 10.1 Provincias (`features/province/`)

```mermaid
flowchart TD
    PL["ProvinceList<br/>/provincias"] -->|"clic en fila"| PD["ProvinceDetail<br/>/provincias/:code"]
    PL -->|"Nueva provincia"| PC["ProvinceCreate<br/>/provincias/nueva"]
    PL -->|"Comunidades autónomas"| CL["CommunityList<br/>/provincias/comunidades"]
    PD -->|"Borrar la provincia"| PDB["ProvinceDeleteDialog"]
    PDB -->|"Cancelar"| PD
    PDB -->|"borrada"| PL
    PC -->|"creada o Cancelar"| PL
    PD -->|"Nuevo municipio / clic en municipio"| MD["ProvinceMunicipalityDialog"]
```

| Página | Pide (lecturas) | Usa estos componentes | Escribe con | Diálogos |
|---|---|---|---|---|
| `ProvinceList` | `ProvincesService.getProvinces()`, `AutonomousCommunitiesService.getAutonomousCommunities()` | `PageHeader`, `Panel`, `SearchField`, `Resource`, `Table` (con `groups`), `StateMessage` | — | — |
| `ProvinceCreate` | `getAutonomousCommunities()` (para el desplegable) | `PageHeader`, `Resource`, `ProvinceForm` | `ProvincesService.createProvince` | `ConfirmDialog` al salir con cambios |
| `ProvinceDetail` | `getProvince(code)`, `getAutonomousCommunities()`, `MunicipalitiesService.getMunicipalities(code)` | `PageHeader`, `Resource`, `ProvinceForm`, `Panel`, `SearchField`, `Table` | `updateProvince` | `ConfirmDialog` al guardar y al salir con cambios; `ProvinceMunicipalityDialog`; `ProvinceDeleteDialog` (llama a `deleteProvince`) |

**Cómo agrupa `ProvinceList`.** Con dos `computed`: `communityGroups` junta cada comunidad con sus provincias (ordenadas) y `groups` aplica el texto del buscador. La tabla recibe `[groups]` y pinta una fila de cabecera por comunidad.

**Componentes propios de provincia** (no llaman a la API: reciben datos y emiten eventos):

| Componente | Entradas | Salidas | Lo usa |
|---|---|---|---|
| `ProvinceForm` | `mode`, `initial`, `communities`, `saving`, `errorHeading`, `errorMessages` | `save(Province)`, `cancel` | `ProvinceCreate`, `ProvinceDetail` |
| `ProvinceDelete` | `province`, `communityName`, `deleting`, `errorMessages` | `confirm`, `cancel` | `ProvinceDeleteDialog` |
| `ProvinceMunicipalityForm` | `mode`, `province`, `municipality?`, `saving`, `errorHeading`, `errorMessages` | `save(MunicipalityCreate)`, `cancel`, `remove` | `ProvinceMunicipalityDialog` |

`ProvinceForm` expone `dirty()` (¿ha cambiado algo respecto a `initial`?). Las páginas lo leen con `viewChild(ProvinceForm)` para saber si hay cambios sin guardar.

**Guardar una provincia.** «Guardar» abre la confirmación «¿Guardar los cambios?»; solo «Aceptar» llama a `updateProvince`. Con «Cancelar», ✕ o Escape se sigue editando, sin perder los cambios.

**Cambiar el código de una provincia.** Si al guardar el código cambia, `ProvinceDetail` navega a la URL nueva con `replaceUrl: true`, para que «Atrás» no lleve a una provincia que ya no existe. Navega con `afterNextRender`, cuando el formulario ya ha recibido lo guardado: si no, `dirty()` seguiría a `true` y saltaría «¿Salir sin guardar?».

**404 y 400.** Si `getProvince` falla con 404 o 400, `notFound()` es `true` y se ve «No existe esa provincia» con un botón para volver.

### 10.2 Comunidades autónomas (`features/community/`)

| Página | Pide | Abre | Al cerrar el diálogo con resultado |
|---|---|---|---|
| `CommunityList` (`/provincias/comunidades`) | `getAutonomousCommunities()`, ordenadas por código | `CommunityDialogService.open({ mode: 'create' })` o `({ mode: 'edit', community })` | `communities.reload()` + aviso («Comunidad dada de alta», «Cambios guardados» o «Comunidad borrada») |

Aquí el alta, la edición y el borrado ocurren en el diálogo; no hay páginas de detalle.

---

## 11. El guard de «cambios sin guardar»

En `province.routes.ts`:

```ts
export interface CanLeave { canLeave(): boolean | Promise<boolean>; }
export const unsavedChangesGuard: CanDeactivateFn<CanLeave> = (page) => page.canLeave();
```

Las rutas `nueva` y `:code` lo llevan en `canDeactivate`. Cuando intentas salir de la página (menú, botón «Atrás», un enlace…), el router llama a `page.canLeave()`:

```mermaid
flowchart TD
    A[Intentas salir] --> B{"form.dirty()?"}
    B -- No --> OK[Sales]
    B -- Sí --> C["ConfirmDialogService.open<br/>«¿Salir sin guardar?»"]
    C -- Salir sin guardar --> OK
    C -- Cancelar / Escape --> NO[Te quedas]
```

Para cerrar la pestaña o recargar, las páginas escuchan `window:beforeunload` (`warnOnUnload`) y el navegador enseña su propio aviso.

---

## 12. Los estilos

| Sitio | Qué hay |
|---|---|
| `src/styles.scss` | El tema de Material (`mat.theme`) y la carga de las seis carpetas de `styles/`. `mat.theme-overrides` sustituye los colores de Material por los tokens del proyecto (salvia y crema). |
| `styles/s01_utilities` | Variables, funciones y mixins de SASS (no generan CSS). |
| `styles/s02_vendor/material` | Ajustes de cada componente de Material (botón, diálogo, tabla…). |
| `styles/s03_base` | Reset, tipografía y los **tokens** `--mp-sys-*` (colores, tamaños, espacios). |
| `styles/s04_components` | Estilos globales de algunos componentes (`c-community-dialog`, `c-menu`…). |
| `styles/s05_layouts` | Bloques de colocación `l-flex`, `l-grid`, `l-centered`. |
| `styles/s06_global` | Clases de ayuda `g--margin-bottom-3`, `g--font-size-6`… |
| `*.scss` junto a cada componente | Los estilos de ese componente (con nombres BEM: `c-panel__footer`). |

Las reglas para nombrar y elegir estilos están en `agents_wiki/frontend/arquitectura/estructura/diseno.md`, `styles.md` y `tema.md`.

---

## 13. Las palabras de Angular que aparecen en el código

| Palabra | Qué significa aquí |
|---|---|
| `signal(x)` | Una variable que avisa cuando cambia. Se lee con `nombre()` y se cambia con `.set()` o `.update()`. La plantilla se repinta sola. |
| `computed(() => …)` | Un valor calculado a partir de otras señales. Se recalcula solo. Ej.: `count` en los listados. |
| `linkedSignal(() => …)` | Como `computed`, pero también se puede cambiar a mano. Se usa en los formularios: empieza con el valor guardado y el usuario lo edita. |
| `input()` / `input.required()` | Un dato que el padre le pasa al componente: `[province]="value"`. |
| `output()` | Un aviso del componente al padre: `(save)="save($event)"`. |
| `model()` | Un `input` que también se puede devolver al padre: `[(value)]="name"`. |
| `inject(X)` | Pide a Angular una instancia de `X` (un servicio, el router, los datos del diálogo…). |
| `@Injectable({ providedIn: 'root' })` | Servicio con una sola instancia para toda la web. |
| `viewChild(X)` | Acceso a un componente hijo de la plantilla (para llamar a `focus()` o leer `dirty()`). |
| `contentChild` / `contentChildren` | Acceso a lo que el padre metió **dentro** de las etiquetas del componente (las `mp-column` de una `mp-table`). |
| `<ng-content />` | El hueco donde se pinta lo que el padre metió dentro de las etiquetas. |
| `<ng-template>` | Un trozo de plantilla que no se pinta hasta que alguien decide hacerlo. |
| `@if`, `@else`, `@switch`, `@for` | Condiciones y bucles en la plantilla. |
| `httpResource` | Petición GET que se expone como recurso con `isLoading`, `value`, `error` y `reload` (§5.2). |
| `Observable` + `subscribe` | Petición que no sale hasta que te suscribes; `next` es la respuesta y `error` el fallo. |
| `firstValueFrom` | Convierte un `Observable` en `Promise` para poder usar `await` (lo hacen los servicios de diálogo). |
| `MatSnackBar` | El aviso pequeño de abajo («Cambios guardados»). |

---

## 14. Receta: qué tocar para una pantalla nueva

Ejemplo: un listado de «Categorías» con un diálogo de alta y edición.

1. **Contrato**: añade los endpoints a `openapi.yaml` (con `/do-contrato-api`) y ejecuta `npm run generate:api` para tener el modelo `Category`.
2. **API**: crea `api/categories/categories.service.ts` copiando la forma de `ProvincesService` (lecturas con `httpResource`, escrituras con `HttpClient`).
3. **Diálogo**: en `features/category/dialogs/category-dialog/` crea:
   - `category-dialog.ts` + `.html`: envuelto en `<mp-dialog>`, con `inject(MAT_DIALOG_DATA)`, llamadas a `CategoriesService` y `dialogRef.close('created' | 'updated' | 'deleted')`.
   - `category-dialog.service.ts`: `MatDialog.open(...)` y `firstValueFrom(afterClosed())`.
4. **Página**: `features/category/pages/category-list/` con `mp-page-header`, `mp-panel`, `mp-resource` y `mp-table`. Al pulsar, `await` del servicio del diálogo; si hay resultado, `reload()` y aviso.
5. **Rutas**: `features/category/pages/category.routes.ts` y una entrada `loadChildren` en `app.routes.ts`, dentro de los `children` de `MainLayout`.
6. **Menú**: añade `path: '/categorias'` a la opción «Categorías» en `side-menu.ts`.
7. **Tests**: un `*.spec.ts` junto a cada fichero (`npm test -- --watch=false`).

Antes de programar, lee las reglas de `agents_wiki/frontend/` que indica `AGENTS.md`.
