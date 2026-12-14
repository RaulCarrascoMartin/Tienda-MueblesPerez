# Tema 14: Angular, estructura de carpetas

Resumen del tema 14 del curso DIW (logongas.es): dónde va cada cosa en `front/`, cómo se nombra y quién puede importar de quién.

Los ejemplos de `src/app/` son de una app de mantenimiento de comunidades autónomas y municipios (API Java con `ComunidadAutonomaController` y `MunicipioController`; menú con **Comunidades autónomas** y **Municipios**). La carpeta `styles` con el SASS se explica en el tema 19 (Sistema de diseño: Estructura de carpetas).

## Árbol

Los nombres entre `<>` son huecos: `<funcionalidad>` es el nombre de la funcionalidad, `<controller>` el del controller Java y `<nombre>` el del componente.

Ejemplo: [1 Árbol](examples/carpetas_angularExample.md#1-árbol)

## `styles/`

Todo el SASS global. Qué hay dentro está en el tema 19. Se referencia desde `styles.scss`.

Ejemplo: [2 styles/](examples/carpetas_angularExample.md#2-styles)

## `api/`

Refleja el API Java: una carpeta por controller, en kebab-case y sin `Controller`.

Ejemplo: [3 api/](examples/carpetas_angularExample.md#3-api)

- `api.ts`: la URL base `API_BASE_URL`, la función `apiUrl()`, que monta todas las URL del API, y `mensajesError()`, que saca los `Mensaje` de una respuesta de error.
- Cada carpeta de controller tiene el servicio `<controller>-api.ts`, su `.spec.ts` y los `.model.ts` de lo que devuelve.
- `views/`: los modelos que devuelven varios controllers, para que ninguna carpeta de controller dependa de otra.

## `core/`

Servicios sin interfaz comunes a toda la app, cada uno en la carpeta de su tema. `core/auth/` tiene `Sesion`, los guards y el interceptor.

Ejemplo: [4 core/](examples/carpetas_angularExample.md#4-core)

## `shared/`

Ejemplo: [5.1 shared/](examples/carpetas_angularExample.md#51-shared)

- `ui/`: lo genérico, que no conoce esta app y podría llevarse a otra.
  - `componentes/`: componentes de interfaz, uno por carpeta.
  - `dialogos/`: diálogos reutilizables, uno por carpeta con su componente y su `-service.ts`.
  - `layout/`: contenedores que colocan a otros componentes.
- `common/`: lo propio de esta app que no es una funcionalidad: el marco y el login.

Contenido de una carpeta de `componentes/`:

Ejemplo: [5.2 Contenido de una carpeta de componentes/](examples/carpetas_angularExample.md#52-contenido-de-una-carpeta-de-componentes)

## `features/`

Una carpeta por funcionalidad del menú, en singular. Dentro van hasta tres carpetas, cada una con una subcarpeta por componente y solo si tiene algo:

| Carpeta | Qué va | Selector |
|---|---|---|
| `paginas/` | Las que crea el router, y el fichero de rutas `<funcionalidad>.routes.ts` | No |
| `dialogos/` | Las que se abren con `MatDialog.open`, cada una con su `-service.ts` | No |
| `componentes/` | Componentes de negocio reutilizables | `mlt-*` |

Ejemplo: [6 features/](examples/carpetas_angularExample.md#6-features)

- **Subfuncionalidades**: una funcionalidad con varias partes que tienen su propia opción en el menú lleva una carpeta por parte, cada una con sus propias `paginas/`, `dialogos/` y `componentes/`.
- Una funcionalidad puede usar los `componentes/` y los `dialogos/` de otra: la ficha de una comunidad autónoma usa `mlt-municipio-tabla` y abre `DialogoMunicipioFicha`. Las `paginas/` de otra no se importan nunca: se llega a ellas navegando con el router.

## Arquitectura: qué hay de verdad en cada carpeta

El árbol dice dónde va cada cosa; esta parte muestra qué acaba habiendo con la app terminada. El ejemplo es una tienda online con carrito: su menú tiene **Productos**, **Carrito**, **Pedidos** y **Administración › Categorías** y **Administración › Usuarios**.

La idea que lo explica todo: **los componentes los pone Angular Material**. No se programan tablas, tarjetas, campos, menús ni diálogos: se usan los de Material y se cambia su aspecto con sus tokens. Por eso hay carpetas que parecería que van a estar llenas y están casi vacías.

### La raíz: dónde arranca la app

Ejemplo: [7.1 La raíz: dónde arranca la app](examples/carpetas_angularExample.md#71-la-raíz-dónde-arranca-la-app)

- `app.ts` y `app.html`: el componente raíz no pinta nada, solo tiene el `<router-outlet />`. El marco (cabecera, menú y pie) no va aquí sino en `shared/common/main-layout`, para que el login salga sin él.
- `app.routes.ts`: se explica en "Las rutas".
- `app.config.ts`: lo que vale para toda la app. Aquí se conectan las piezas de las otras carpetas: las rutas de `app.routes.ts` y el interceptor de `core/auth`. El idioma y la moneda, como en el tema de Angular Material (Establecer el idioma y moneda).

`src/app/app.config.ts`:

Ejemplo: [7.2 Fichero app.config.ts](examples/carpetas_angularExample.md#72-fichero-appconfigts)

- `styles.scss`: carga las carpetas de `styles/` y aplica el tema de Material, como en el tema de Sistema de diseño (Angular Material). Justo después del tema, `mat.theme-overrides` con el mapa de `s02_vendor/material/_sistema.scss` cambia los System Tokens de Material por los nuestros.

`src/styles.scss`:

Ejemplo: [7.3 Fichero styles.scss](examples/carpetas_angularExample.md#73-fichero-stylesscss)

> Importante: `mat.theme` obliga a darle una paleta, pero `mat.theme-overrides` reescribe después todos los colores con nuestros tokens, así que **esa paleta no se ve en ningún sitio**. Si cambias la paleta y la app sigue igual, es por eso: los colores se cambian en `s01_utilities/_variables.scss`.

### `styles/`: se personaliza Material, no se hacen componentes

Ejemplo: [7.4 Árbol de styles/ con la app terminada](examples/carpetas_angularExample.md#74-árbol-de-styles-con-la-app-terminada)

- `s02_vendor/material/`: **la carpeta que decide el aspecto de la app**. `_sistema.scss` cambia con `mat.theme-overrides` los colores, la tipografía, las esquinas y las sombras de Material por nuestros tokens, y hay un fichero por cada componente de Material que se usa con su `mat.<componente>-overrides`. Cómo se hace, en el tema Personalizando Material (Tokens).
- `s04_components`: **casi vacía**. Un componente con HTML es un componente de Angular y su CSS va en su propio `.scss`. Aquí solo quedan los bloques `c-` que son solo CSS y los usan varios componentes: `c-baldosa`, el cuadrado con un icono que sale en los títulos, las tarjetas y la cabecera.
- `s05_layouts` y `s06_global`: llenas y muy usadas en las plantillas (`l-flex`, `l-rejilla`, `g--padding-4`), porque los componentes de Material no se colocan solos: hay que ponerlos unos al lado de otros.
- `s01_utilities` y `s03_base`: las escalas y los tokens de sistema. Todos los valores del resto de ficheros, también los de los `overrides` de Material, son un `var(--mlt-sys-...)`.

Así queda la tarjeta de Material para toda la app, sin borde y con sombra, en `src/styles/s02_vendor/material/_card.scss`:

Ejemplo: [7.5 Tarjeta de Material sin borde y con sombra](examples/carpetas_angularExample.md#75-tarjeta-de-material-sin-borde-y-con-sombra)

> Importante: nunca se cambian las clases internas de Material (`.mdc-*`, `.mat-mdc-*`) con nuestro CSS. Cambian de una versión a otra y el estilo deja de funcionar sin avisar. Todo se cambia con los `*-overrides`; si solo vale para una parte, se llama al mismo `*-overrides` dentro de un selector.

### `shared/ui/componentes`: Material envuelto

No hay un componente propio por cada componente de Material. Se crea uno solo en dos casos:

- **Material no lo tiene**: el título de una página, los mensajes de error, un campo de solo lectura.
- **El mismo código de Material se repite en muchas páginas**: una tabla de Material es un `matColumnDef`, un `matHeaderCellDef` y un `matCellDef` por columna, más las filas; con `mlt-tabla` es una línea por columna.

Un componente que solo envuelve a uno de Material sin aportar nada sobra: un `mlt-icono` que por dentro es un `mat-icon` solo esconde la API de Material. Por eso `mat-icon` se usa directamente en todas las plantillas.

| Componente | Por dentro | Qué aporta |
|---|---|---|
| `mlt-tabla` | `mat-card` y `mat-table` | Las columnas con `<mlt-columna>` |
| `mlt-tarjeta` | `mat-card` | El título con icono y que se pueda plegar |
| `mlt-campo-edicion` | `mat-form-field` y `matInput` | Etiqueta, campo y el botón de ver la contraseña |
| `mlt-cargando` | `mat-progress-bar` | La barra mientras carga, los errores si falla y el contenido al terminar |
| `mlt-recurso` | `mlt-cargando` | Recibe un `httpResource` de `api/` y pasa sus datos a la tabla o la ficha de dentro |
| `mlt-dialogo` | `mat-dialog-close` | El marco de todos los diálogos: título y botón de cerrar |
| `mlt-titulo`, `mlt-texto`, `mlt-mensajes`, `mlt-campo-lectura` | HTML propio | Material no tiene nada parecido |

> **La excepción son los botones.** El botón (`<button boton>`) no usa `matButton`: tiene su propio CSS con BEM y tokens, porque es el componente con el que se construye el sistema de diseño en los temas Tokens y Atributos de componentes. Copia las medidas y los estados de los botones de Material 3, pero no sus clases.

### `shared/common`: el marco, también de Material

- `main-layout`: `mat-sidenav-container` con el menú a la izquierda y el `<router-outlet>` a la derecha. En móvil el menú flota (`mode="over"`) y en escritorio se queda fijo (`mode="side"`).
- `cabecera`: `mat-toolbar`, con el menú del usuario en un `mat-menu`.
- `menu-lateral`: `mat-nav-list` con un `<a mat-list-item routerLink="...">` por cada opción.
- `login`: no tiene nada de Material directamente: es una `mlt-tarjeta` con dos `mlt-campo-edicion` y un botón.

### `features/`: solo se colocan componentes

Ejemplo: [7.6 features/ con la app terminada](examples/carpetas_angularExample.md#76-features-con-la-app-terminada)

- `paginas/`: lo que más hay y lo más sencillo. Un `.ts` que pide los datos a `api/` y un `.html` que coloca componentes de `shared/`. **Ninguna página tiene `.scss`.** Junto a las carpetas de las páginas va el fichero de rutas de la funcionalidad, `<funcionalidad>.routes.ts`.
- `componentes/`: las fichas con los datos de un producto o de un pedido y el resumen del carrito (líneas, unidades y total). Son los únicos componentes de `features` con `.scss` propio: es la parte de la pantalla que es solo de esta app y Material no tiene nada parecido.
- `dialogos/`: solo donde hacen falta; aquí solo el carrito, con el diálogo para cambiar las unidades de un producto.

### Las rutas: un fichero por funcionalidad

Las rutas de las páginas de una funcionalidad van en su `paginas/<funcionalidad>.routes.ts`, relativas a la ruta de la funcionalidad. Cada página se carga con `loadComponent` cuando se entra en ella.

`src/app/features/producto/paginas/producto.routes.ts`:

Ejemplo: [7.7 Fichero producto.routes.ts](examples/carpetas_angularExample.md#77-fichero-productoroutests)

`app.routes.ts`, en la raíz de `app/`, no conoce las páginas: tiene una ruta por funcionalidad que carga su fichero con `loadChildren`. Así `/productos` abre el listado y `/productos/7` el formulario del producto 7. Todas son hijas de `main-layout`, que pinta el marco y pone la página en su `<router-outlet>`; el login va fuera, porque no lleva marco.

`src/app/app.routes.ts`:

Ejemplo: [7.8 Fichero app.routes.ts](examples/carpetas_angularExample.md#78-fichero-approutests)

- Las URL van en plural y en kebab-case (`/productos`, `/pedidos/:id`), aunque las carpetas vayan en singular.
- Las subfuncionalidades cuelgan de una ruta sin página (`administracion`) que solo agrupa sus `children`.

### Material en las plantillas

En las plantillas de `features` solo aparecen dos etiquetas de Material: `mat-icon` y `mat-progress-bar`. Todo lo demás llega ya envuelto en un `mlt-*`. Esta es la página entera del listado de productos, `src/app/features/producto/paginas/producto-listado/producto-listado.html`:

Ejemplo: [7.9 Plantilla producto-listado.html](examples/carpetas_angularExample.md#79-plantilla-producto-listadohtml)

### `api/` y `core/`: sin interfaz

- `api/`: un servicio por controller de Java, y cada método devuelve un `httpResource` que es lo que recibe `mlt-recurso` en la página.

`src/app/api/producto/producto-api.ts`:

Ejemplo: [7.10 Fichero producto-api.ts](examples/carpetas_angularExample.md#710-fichero-producto-apits)

- `core/`: solo `auth/`, con lo que hace falta para la sesión: `Sesion` (quién ha entrado), los guards `authGuard` (sin sesión, al login) y `loginGuard` (con sesión, fuera del login), y `authInterceptor`, que manda al login cuando el servidor dice que la sesión ha caducado.

### Quién usa a quién

Cada carpeta solo importa de las que tiene por debajo. Si una importación va al revés, el código está en la carpeta equivocada.

| Carpeta | Puede importar de |
|---|---|
| `features/` | `shared/`, `api/` y los `componentes/` y `dialogos/` de otra funcionalidad |
| `shared/common/` | `shared/ui/`, `core/` y `api/` |
| `core/` | `api/` |
| `shared/ui/` | Solo de `shared/ui/` |
| `api/` | Solo de `api/` |

> Importante: el error típico es un componente de `shared/ui/` que importa un modelo de `api/`: una tabla que recibe `Producto[]` en vez de una lista de cualquier cosa. En cuanto conoce la tienda ya no es genérico, y su sitio es `features/producto/componentes/`.

## Skills a usar

Para que el agente programe Angular y Angular Material como toca, el proyecto lleva estos dos skills. Se instalan desde la raíz del proyecto y quedan solo en él.

- **angular-developer**: el oficial de Google. Está en `angular/skills` (https://github.com/angular/skills/tree/main/angular-developer) y también dentro del repositorio principal de Angular (https://github.com/angular/angular/tree/main/skills/dev-skills/angular-developer).

Ejemplo: [8.1 Instalar angular-developer](examples/carpetas_angularExample.md#81-instalar-angular-developer)

- **angular-material-developer**: de Mofiro Jean. Está en `mofirojean/angular-ui-skills` (https://github.com/mofirojean/angular-ui-skills), que trae 5 skills: este, uno para PrimeNG, otro para ng-zorro, otro para spartan-ng y `ui-craft`. Su documentación, en https://angular-ui-skills-docs.vercel.app/.

Ejemplo: [8.2 Instalar angular-material-developer](examples/carpetas_angularExample.md#82-instalar-angular-material-developer)

Ese comando trae los 5 skills. Si solo quieres este, descarga el repositorio y copia la carpeta `skills/angular-material-developer` en la carpeta de skills del proyecto.

## Para Muebles Pérez

- El código va en inglés (carpetas, ficheros, clases, selectores, rutas técnicas) y la interfaz en español. Aquí el curso difiere de la wiki: usa nombres en español (`paginas/`, `dialogos/`, `componentes/`, `mlt-*`); la wiki del proyecto usa `pages/`, `dialogs/`, `components/`, el prefijo `mp-` y URL en español (`/tienda/productos`, `/panel/pedidos/:id`).
- Respeta el sentido de las dependencias, igual que `estructura/features.md`: `features` -> `shared`, `api` y `components`/`dialogs` de otra funcionalidad (nunca sus `pages/`); `shared/common` -> `shared/ui`, `core`, `api`; `core` -> `api`; `shared/ui` y `api` solo de sí mismas.
- En SASS los tokens son `--mp-sys-*` (el curso usa `--mlt-sys-*`) y todo se cambia con los `*-overrides` de Material; nunca se tocan las clases `.mdc-*` ni `.mat-mdc-*`. Los colores se cambian en `s01_utilities/_variables.scss`.
- Crea un componente propio solo si Material no lo cubre o el marcado se repite; las páginas no llevan `.scss`. Otras diferencias: la wiki añade el guard por rol para el panel de trabajadores y desglosa en `core/auth/` los ficheros de guards e interceptor, que el árbol del curso no muestra.
