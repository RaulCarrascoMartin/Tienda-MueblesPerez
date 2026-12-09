# Estructura del frontend: raíz de `src/`

Referencia: https://logongas.es/doku.php?id=clase:daw:diw:angular-estructura-carpetas

```
front/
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
- Los nombres de carpetas, ficheros y clases van en inglés (convención del proyecto); los textos visibles, en español.
- Las carpetas van en singular y en kebab-case; las URL, en plural y en kebab-case (`/products`, `/orders/:id`).

## `app.config.ts`
- `provideBrowserGlobalErrorListeners()`, `provideRouter(routes)` y `provideHttpClient(withInterceptors([authInterceptor]))`.
- `LOCALE_ID` = `es-ES` y `DEFAULT_CURRENCY_CODE` = `EUR`, con `registerLocaleData(localeEs)`.

## Rutas (`app.routes.ts`)
- `login` con `canActivate: [loginGuard]`, fuera del marco.
- Una ruta `''` sin guard y con `loadComponent` de `main-layout`, para que la tienda se pueda ver sin sesión. Tiene dos áreas (Q10) y estos hijos:
  - `''` con `pathMatch: 'full'`, que redirige a `tienda`.
  - `tienda`, pública (visitantes y clientes): catálogo, carrito y registro, cada funcionalidad con `loadChildren` hacia su `<feature>.routes.ts`. Sin guard en el área; solo las rutas que necesitan sesión (confirmar la compra, los pedidos del cliente) llevan `canActivate: [authGuard]`.
  - `panel`, solo para trabajadores, con `canActivate: [authGuard, roleGuard]` y `data: { roles: [...] }` con los roles de trabajador. Sus funcionalidades cuelgan de aquí con `loadChildren`; las que tienen subfuncionalidades usan una ruta sin página (solo `children`).
- Comodín `'**'` que redirige a `tienda`.
- Sin sesión, `authGuard` manda a `login` con la URL de destino; con sesión pero sin el rol, `roleGuard` manda a `tienda`.
- Cada página se carga con `loadComponent` y `import(...)`: `''` para el listado y `':id'` para el formulario.

## Skills recomendadas
- `angular-developer` (oficial de Google) y `angular-material-developer`.
