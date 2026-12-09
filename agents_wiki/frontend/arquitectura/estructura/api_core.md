# Estructura del frontend: `api/` y `core/`

## `api/`
Refleja el API del backend: una carpeta por controller, en kebab-case y sin la palabra `Controller`.

```
api/
├─ api.ts                       datos comunes a toda la API
├─ product/                     ProductController
│   ├─ product-api.ts
│   ├─ product-api.spec.ts
│   └─ product.model.ts
├─ order/                       OrderController
│   ├─ order-api.ts
│   ├─ order-api.spec.ts
│   └─ order.model.ts
└─ views/
    └─ statistics.model.ts      modelos que devuelven varios controllers
```

- `api.ts` tiene la URL base `API_BASE_URL`, la función `apiUrl()` que monta las URL y `mensajesError()`, que extrae los mensajes de una respuesta de error.
- Cada carpeta de controller tiene su servicio `<controller>-api.ts`, su `.spec.ts` y sus `.model.ts`.
- `views/` existe para que ninguna carpeta de controller dependa de otra.
- Los servicios son `@Injectable({ providedIn: 'root' })` y sus métodos devuelven `httpResource`: `getProducts()`, `getProduct(id: Signal<number>)`.
- El cliente se genera desde `openapi.yaml` y el código generado no se edita.

## `core/`
Servicios sin interfaz comunes a toda la app, cada uno en la carpeta de su tema. Hoy solo existe `auth/`:

```
core/
└─ auth/
    ├─ session.ts          contenido de la sesión
    ├─ log-in-out.ts       llamada al API de sesión
    ├─ auth.guard.ts       sin sesión, al login (solo en las rutas que la exigen, nunca en toda la app)
    ├─ role.guard.ts       sin el rol de `data.roles`, a la tienda; protege `/panel`
    ├─ login.guard.ts      con sesión, fuera del login
    └─ auth.interceptor.ts manda al login si la sesión caducó
```
