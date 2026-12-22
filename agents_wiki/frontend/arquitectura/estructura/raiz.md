# Estructura del frontend: raíz de `src/`

Referencia: https://logongas.es/doku.php?id=clase:daw:diw:angular-estructura-carpetas

```
frontend/
 └─ src/
    ├─ app/
    │  ├─ app.config.ts   providers de toda la app
    │  ├─ app.html        solo <router-outlet />
    │  ├─ app.routes.ts   una ruta por funcionalidad
    │  ├─ app.ts          componente raíz, selector mp-app
    │  ├─ api/            todo lo que habla con el servidor
    │  ├─ core/           servicios sin interfaz comunes (auth/)
    │  ├─ shared/         componentes con interfaz que no son funcionalidad
    │  └─ features/       una carpeta por opción del menú
    ├─ styles/            todo el SASS global
    ├─ index.html         solo <mp-app> y las fuentes de texto e iconos
    ├─ main.ts            arranca App con appConfig
    └─ styles.scss        @use de styles/ y el tema de Material
```

## Reglas generales
- Los componentes los pone Angular Material: no se programan tablas, tarjetas, campos, menús ni diálogos. Se usan los de Material y se cambia su aspecto con tokens (ver `styles.md`).
- Un componente propio solo se crea si Material no lo tiene (título, mensajes de error, campo de solo lectura) o si el mismo código de Material se repite en muchas páginas. Un componente que solo envuelve a uno de Material sobra (`mat-icon` se usa directamente).
- Los selectores llevan el prefijo `mp-`.
- Idioma, con el criterio de `AGENTS.md`:
  - En español va todo lo que ve cualquier usuario de la web, sea cliente o trabajador, incluidas las URL del navegador: `/tienda/productos`, `/panel/pedidos/:id`.
  - En inglés va lo que solo ve quien lee el código: carpetas, ficheros, clases, clases CSS y los endpoints de la API (`/api/...`).
- Las carpetas van en singular y en kebab-case, salvo las que agrupan elementos del mismo tipo (`components/`, `dialogs/`, `layouts/`, `pages/`) y las de `api/`, que se llaman como su controller (`ProvincesController` → `provinces/`); las URL, en kebab-case. La carpeta no tiene por qué llamarse como la URL: `features/product/` puede servir la ruta `productos`.
- Los componentes se nombran por lo que hacen, de forma descriptiva. Si se reutilizan para varias cosas, el nombre es general: `icon-button` y no `close-button` si también sirve para abrir.

## `app.config.ts`
- `provideBrowserGlobalErrorListeners()`, `provideRouter(routes)` y `provideHttpClient()`.
  - De momento sin `withInterceptors([authInterceptor])`: la sesión de `core/auth/session.service.ts` es simulada y no hace llamadas HTTP; el interceptor llega con el issue de login real.
- `LOCALE_ID` = `es-ES` y `DEFAULT_CURRENCY_CODE` = `EUR`, con `registerLocaleData(localeEs)`.
- `ERROR_MESSAGES` = `errorMessages` de `api/api.ts`, para que `mp-resource` enseñe los mensajes de error (ver `shared.md`).

## Rutas (`app.routes.ts`)
- `login` con `canActivate: [loginGuard]`, fuera del marco.
  - De momento sin `loginGuard`: el login es simulado y no hay sesión real; el guard llega con el issue de login real.
- Una ruta `''` sin guard y con `loadComponent` de `main-layout`, para que la tienda se pueda ver sin sesión. Tiene dos áreas (Q10) y estos hijos:
  - `''` con `pathMatch: 'full'`, que redirige a `tienda`.
  - `tienda`, pública (visitantes y clientes): catálogo, carrito y registro, cada funcionalidad con `loadChildren` hacia su `<feature>.routes.ts`. Sin guard en el área; solo las rutas que necesitan sesión (confirmar la compra, los pedidos del cliente) llevan `canActivate: [authGuard]`.
  - `panel`, solo para trabajadores, con `canActivate: [authGuard, roleGuard]` y `data: { roles: [...] }` con los roles de trabajador. Sus funcionalidades cuelgan de aquí con `loadChildren`; las que tienen subfuncionalidades usan una ruta sin página (solo `children`).
- Comodín `'**'` que redirige a `tienda`.
- Sin sesión, `authGuard` manda a `login` con la URL de destino; con sesión pero sin el rol, `roleGuard` manda a `tienda`.
- Cada página se carga con `loadComponent` y `import(...)`: `''` para el listado y `':id'` para el formulario.

## Skills recomendadas
- `angular-developer` (oficial de Google) y `angular-material-developer`.
