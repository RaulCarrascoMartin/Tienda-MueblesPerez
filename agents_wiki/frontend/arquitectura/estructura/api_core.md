# Estructura del frontend: `api/` y `core/`

## `api/`
Refleja el API del backend: una carpeta por controller, en kebab-case y sin la palabra `Controller`.

```
api/
├─ api.ts                       datos comunes a toda la API
├─ generated/                   modelos generados desde openapi.yaml (no se edita)
├─ product/                     ProductController
│   ├─ product.service.ts
│   └─ product.service.spec.ts
└─ order/                       OrderController
    ├─ order.service.ts
    └─ order.service.spec.ts
```

- `api.ts` tiene la URL base `API_BASE_URL`, la función `apiUrl()` que monta las URL y `errorMessages()`, que extrae los mensajes de una respuesta de error.
- **Se genera** desde `openapi.yaml` solo `generated/`: los modelos, es decir, los tipos de los DTO, en ficheros en kebab-case acabados en `.model.ts` (`province-update.model.ts`, opción `modelFileSuffix=.model` del generador), con un índice `generated/model/models.ts` que los reexporta todos; se importa desde ahí (`./generated/model/models`). No se edita a mano; si cambia la API, se cambia `openapi.yaml` y se vuelve a generar.
  - Lo genera `npm run generate:api` con `openapi-generator` 7.28.0 (generador `typescript-angular`), con los nombres del contrato (`Province`, `ProvinceUpdate`). Antes vacía la carpeta, para que no queden modelos que ya no están en el contrato, y después borra `.openapi-generator/`.
  - `build`, `start` y `test` lo regeneran solos antes de empezar (`prebuild`, `prestart` y `pretest`).
  - `generated/` está en `.gitignore`: no se sube a git.
- **Se escriben a mano** los servicios `<controller>.service.ts`, con clase `<Controller>Service` (`provinces.service.ts`, `ProvincesService`), uno por carpeta de controller con su `<controller>.service.spec.ts`. Importan los modelos de `generated/`.
- Los servicios son `@Injectable({ providedIn: 'root' })`:
  - Las lecturas devuelven `httpResource`: `getProducts()`, `getProduct(id: Signal<number>)`.
  - Las escrituras (crear, editar, borrar) usan `HttpClient`, porque `httpResource` solo sirve para leer.

## `core/`
Servicios sin interfaz comunes a toda la app, cada uno en la carpeta de su tema. Hoy solo existe `auth/`:

```
core/
└─ auth/
    ├─ session.service.ts    contenido de la sesión (`SessionService`)
    ├─ log-in-out.service.ts llamada al API de sesión
    ├─ auth.guard.ts         sin sesión, al login (solo en las rutas que la exigen, nunca en toda la app)
    ├─ role.guard.ts         sin el rol de `data.roles`, a la tienda; protege `/panel`
    ├─ login.guard.ts        con sesión, fuera del login
    └─ auth.interceptor.ts   manda al login si la sesión caducó
```
