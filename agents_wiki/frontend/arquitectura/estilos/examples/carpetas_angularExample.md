# Ejemplos de código: Angular, estructura de carpetas

Vuelve al resumen: [carpetas_angular.md](../carpetas_angular.md).

## 1 Árbol

```
front/
 └─ 📁 src/
   ├─ 📁 styles/                               todo el SASS global, ver tema 19
   └─ 📁 app/
      ├─ 📁 api/                               todo lo que habla con el servidor
      │  ├─ 📁 <controller>/                   servicio de un controller Java y los modelos que devuelve
      │  └─ 📁 views/                          modelo que devuelven varios controllers
      ├─ 📁 core/
      │  └─ 📁 <tema>/                         servicio sin interfaz común a toda la app (auth/)
      ├─ 📁 shared/                            componentes con interfaz que no son una funcionalidad
      │  ├─ 📁 ui/                             genéricos: no saben nada de esta app
      │  │  ├─ 📁 componentes/<nombre>/        componente de interfaz reutilizable, con selector mlt-*
      │  │  ├─ 📁 dialogos/<nombre>/           diálogo reutilizable, con su -service.ts
      │  │  └─ 📁 layout/<nombre>/             contenedor que coloca a otros componentes
      │  └─ 📁 common/<nombre>/                pieza propia de esta app que no es funcionalidad (marco, login)
      └─ 📁 features/
         └─ 📁 <funcionalidad>/                una funcionalidad del menú, en singular
            ├─ 📁 paginas/                     <funcionalidad>.routes.ts con las rutas de sus páginas
            │  └─ 📁 <nombre>/                 página que crea el router; sin selector
            ├─ 📁 dialogos/<nombre>/           diálogo de la funcionalidad, con su -service.ts; sin selector
            ├─ 📁 componentes/<nombre>/        componente de negocio reutilizable, con selector mlt-*
            └─ 📁 <subfuncionalidad>/          parte con su propia opción de menú; dentro, las mismas carpetas
```

## 2 styles/

```
styles/
 ├─ 📁 s01_utilities/
 ├─ 📁 s02_vendor/
 ├─ 📁 s03_base/
 ├─ 📁 s04_components/
 ├─ 📁 s05_layouts/
 └─ 📁 s06_global/
```

## 3 api/

```
api/
├─ 📄 api.ts                                   Datos comunes a toda la API
├─ 📁 comunidad-autonoma/                      ComunidadAutonomaController
│   ├─ 📄 comunidad-autonoma-api.ts
│   ├─ 📄 comunidad-autonoma-api.spec.ts
│   └─ 📄 comunidad-autonoma.model.ts
├─ 📁 municipio/                               MunicipioController
│   ├─ 📄 municipio-api.ts
│   ├─ 📄 municipio-api.spec.ts
│   └─ 📄 municipio.model.ts
└─ 📁 views/
    └─ 📄 estadisticas.model.ts            Modelos comunes a varios endpoints
```

## 4 core/

```
core/
└─ 📁 auth/
    ├─ 📄 Session.ts                          El contenido de la sesión
    └─ 📄 LogInOut.ts                         La llamada al API de sesión
```

## 5.1 shared/

```
shared/
├─ 📁 ui/
│  ├─ 📁 componentes/
│  │  ├─ 📁 tabla/                             mlt-tabla
│  │  └─ 📁 dialogo/                           mlt-dialogo, el marco de todos los diálogos
│  ├─ 📁 dialogos/
│  │  └─ 📁 dialogo-confirmar/                 DialogoConfirmar y DialogoConfirmarService
│  └─ 📁 layout/
│     ├─ 📁 pagina/                            mlt-pagina
│     └─ 📁 layout-formulario/                 mlt-layout-formulario
└─ 📁 common/
   ├─ 📁 main-layout/                          el marco: cabecera, menú lateral, contenido y pie
   ├─ 📁 cabecera/
   ├─ 📁 menu-lateral/
   ├─ 📁 pie/
   └─ 📁 login/
```

## 5.2 Contenido de una carpeta de componentes/

```
├─ 📁 componentes/
    ├─ 📁 boton/                      
    │   ├─ 📄 boton.ts
    │   ├─ 📄 boton.html
    │   └─ 📄 boton.spec.ts
    ├─ 📁 campo/                      
    │   ├─ 📄 campo.ts
    │   ├─ 📄 campo.html
    │   └─ 📄 campo.spec.ts 
    ├─ 📁 titulo/                      
    │   ├─ 📄 titulo.ts
    │   ├─ 📄 titulo.html
    │   └─ 📄 titulo.spec.ts    
    ├─ 📁 panel/                      
    │   ├─ 📄 panel.ts
    │   ├─ 📄 panel.html
    │   └─ 📄 panel.spec.ts       
    └─ 📁 tabla/                      
        ├─ 📄 tabla.ts
        ├─ 📄 tabla.html
        └─ 📄 tabla.spec.ts
```

## 6 features/

```
features/
├─ 📁 comunidad-autonoma/
│  ├─ 📁 paginas/
│  │  ├─ 📄 comunidad-autonoma.routes.ts
│  │  ├─ 📁 comunidad-autonoma-listado/
│  │  │  ├─ 📄 comunidad-autonoma-listado.ts
│  │  │  ├─ 📄 comunidad-autonoma-listado.html
│  │  │  └─ 📄 comunidad-autonoma-listado.spec.ts
│  │  └─ 📁 comunidad-autonoma-formulario/
│  └─ 📁 componentes/
│     └─ 📁 comunidad-autonoma-ficha/          mlt-comunidad-autonoma-ficha
│        ├─ 📄 comunidad-autonoma-ficha.ts
│        ├─ 📄 comunidad-autonoma-ficha.html
│        ├─ 📄 comunidad-autonoma-ficha.scss
│        └─ 📄 comunidad-autonoma-ficha.spec.ts
└─ 📁 municipio/
   ├─ 📁 paginas/
   │  ├─ 📄 municipio.routes.ts
   │  ├─ 📁 municipio-listado/
   │  └─ 📁 municipio-formulario/
   ├─ 📁 dialogos/
   │  └─ 📁 dialogo-municipio-ficha/
   │     ├─ 📄 dialogo-municipio-ficha.ts
   │     ├─ 📄 dialogo-municipio-ficha.html
   │     ├─ 📄 dialogo-municipio-ficha-service.ts
   │     └─ 📄 dialogo-municipio-ficha.spec.ts
   └─ 📁 componentes/
      ├─ 📁 municipio-ficha/                   mlt-municipio-ficha
      └─ 📁 municipio-tabla/                   mlt-municipio-tabla, también la usa comunidad-autonoma
```

## 7.1 La raíz: dónde arranca la app

```
📁 src
 ├─ 📁 app
 │   ├─ 📄 app.config.ts    <- los providers de toda la app
 │   ├─ 📄 app.html         <- solo <router-outlet />
 │   ├─ 📄 app.routes.ts    <- una ruta por funcionalidad
 │   └─ 📄 app.ts           <- el componente raíz, mlt-app
 ├─ 📄 index.html           <- solo <mlt-app> y las fuentes del texto y de los iconos
 ├─ 📄 main.ts              <- arranca App con appConfig
 └─ 📄 styles.scss          <- los @use de styles/ y el tema de Material
```

## 7.2 Fichero app.config.ts

```typescript
import { registerLocaleData } from '@angular/common';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import localeEs from '@angular/common/locales/es';
import {
  ApplicationConfig,
  DEFAULT_CURRENCY_CODE,
  LOCALE_ID,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { authInterceptor } from './core/auth/auth-interceptor';

registerLocaleData(localeEs);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    { provide: LOCALE_ID, useValue: 'es-ES' },
    { provide: DEFAULT_CURRENCY_CODE, useValue: 'EUR' },
  ],
};
```

## 7.3 Fichero styles.scss

```scss
@use '@angular/material' as mat;
@use 'styles/s01_utilities' as u;
@use 'styles/s02_vendor' as vendor;
@use 'styles/s03_base';
@use 'styles/s04_components';
@use 'styles/s05_layouts';
@use 'styles/s06_global';

html {
  color-scheme: light;
  @include mat.theme(
    (
      color: (
        primary: mat.$blue-palette,
      ),
      typography: (
        plain-family: u.$familia-sans,
        brand-family: u.$familia-sans,
      ),
      density: 0,
    )
  );
  @include mat.theme-overrides(vendor.$sistema-material);
}
```

## 7.4 Árbol de styles/ con la app terminada

```
📁 styles
 ├─ 📁 s01_utilities
 │   └─ 📄 _variables.scss          <- todas las escalas: espacios, colores, tipografía, sombras...
 ├─ 📁 s02_vendor
 │   └─ 📁 material
 │       ├─ 📄 _sistema.scss        <- los System Tokens --mat-sys-* con nuestros tokens
 │       ├─ 📄 _card.scss           <- mat.card-overrides
 │       ├─ 📄 _table.scss          <- mat.table-overrides
 │       └─ 📄 ...                  <- uno por componente de Material: dialog, form-field, list, menu...
 ├─ 📁 s03_base
 │   ├─ 📄 _system-tokens.scss      <- los --mlt-sys-*, generados con bucles desde _variables.scss
 │   └─ 📄 _reset.scss
 ├─ 📁 s04_components
 │   └─ 📄 _c-baldosa.scss          <- el único
 ├─ 📁 s05_layouts
 │   ├─ 📄 _l-centrado.scss
 │   ├─ 📄 _l-flex.scss
 │   └─ 📄 _l-rejilla.scss
 └─ 📁 s06_global
     ├─ 📄 _g-caja.scss
     ├─ 📄 _g-color.scss
     ├─ 📄 _g-espaciado.scss
     └─ 📄 _g-tipografia.scss
```

## 7.5 Tarjeta de Material sin borde y con sombra

```scss
@use '@angular/material' as mat;

html {
  @include mat.card-overrides(
    (
      outlined-outline-color: transparent,
      outlined-outline-width: var(--mlt-sys-border-width-ninguno),
      outlined-container-elevation: var(--mlt-sys-box-shadow-2),
    )
  );
}
```

## 7.6 features/ con la app terminada

```
📁 features
 ├─ 📁 administracion                     <- una subfuncionalidad por opción del menú Administración
 │   ├─ 📁 categoria
 │   │   └─ 📁 paginas
 │   │       ├─ 📁 administracion-categoria
 │   │       └─ 📄 categoria.routes.ts
 │   └─ 📁 usuario
 │       └─ 📁 paginas
 │           ├─ 📁 administracion-usuario
 │           └─ 📄 usuario.routes.ts
 ├─ 📁 carrito
 │   ├─ 📁 componentes
 │   │   └─ 📁 carrito-resumen
 │   ├─ 📁 dialogos
 │   │   └─ 📁 dialogo-carrito-cantidad
 │   └─ 📁 paginas
 │       ├─ 📁 carrito
 │       └─ 📄 carrito.routes.ts
 ├─ 📁 pedido
 │   ├─ 📁 componentes
 │   │   └─ 📁 pedido-ficha
 │   └─ 📁 paginas
 │       ├─ 📁 pedido-formulario
 │       ├─ 📁 pedido-listado
 │       └─ 📄 pedido.routes.ts
 └─ 📁 producto
     ├─ 📁 componentes
     │   └─ 📁 producto-ficha
     └─ 📁 paginas
         ├─ 📁 producto-formulario
         ├─ 📁 producto-listado
         └─ 📄 producto.routes.ts         <- las rutas de las páginas de la funcionalidad
```

## 7.7 Fichero producto.routes.ts

```typescript
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./producto-listado/producto-listado').then((m) => m.ProductoListado),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./producto-formulario/producto-formulario').then((m) => m.ProductoFormulario),
  },
];
```

## 7.8 Fichero app.routes.ts

```typescript
import { Routes } from '@angular/router';

import { authGuard, loginGuard } from './core/auth/auth-guard';

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [loginGuard],
    loadComponent: () => import('./shared/common/login/login').then((m) => m.Login),
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./shared/common/main-layout/main-layout').then((m) => m.MainLayout),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'productos' },
      {
        path: 'productos',
        loadChildren: () =>
          import('./features/producto/paginas/producto.routes').then((m) => m.routes),
      },
      {
        path: 'carrito',
        loadChildren: () =>
          import('./features/carrito/paginas/carrito.routes').then((m) => m.routes),
      },
      {
        path: 'pedidos',
        loadChildren: () =>
          import('./features/pedido/paginas/pedido.routes').then((m) => m.routes),
      },
      {
        path: 'administracion',
        children: [
          {
            path: 'categorias',
            loadChildren: () =>
              import('./features/administracion/categoria/paginas/categoria.routes').then(
                (m) => m.routes,
              ),
          },
          {
            path: 'usuarios',
            loadChildren: () =>
              import('./features/administracion/usuario/paginas/usuario.routes').then(
                (m) => m.routes,
              ),
          },
        ],
      },
    ],
  },
  { path: '**', redirectTo: 'productos' },
];
```

## 7.9 Plantilla producto-listado.html

```html
<mlt-pagina>
  <mlt-titulo tamanyo-xl titulo="Productos" icono="inventory_2" descripcion="Todo lo que se vende en la tienda." />

  <mlt-recurso [recurso]="recursoListado">
    <mlt-tabla pulsable (filaPulsada)="abrir($event)">
      <mlt-columna campo="nombre" titulo="Nombre" destacada />
      <mlt-columna campo="categoria" titulo="Categoría" secundaria />
      <mlt-columna campo="precio" titulo="Precio" numerico />
      <mlt-columna campo="stock" titulo="Stock" numerico />
    </mlt-tabla>
  </mlt-recurso>
</mlt-pagina>
```

## 7.10 Fichero producto-api.ts

```typescript
// ProductoController
@Injectable({ providedIn: 'root' })
export class ProductoApi {
  getProductos() {
    return httpResource<Producto[] | null>(() => apiUrl('Producto'));
  }

  getProducto(id: Signal<number>) {
    return httpResource<Producto | null>(() => apiUrl('Producto', id()));
  }
}
```

## 8.1 Instalar angular-developer

```bash
npx skills add https://github.com/angular/skills/tree/main/angular-developer
```

## 8.2 Instalar angular-material-developer

```bash
npx skills@latest add mofirojean/angular-ui-skills
```
