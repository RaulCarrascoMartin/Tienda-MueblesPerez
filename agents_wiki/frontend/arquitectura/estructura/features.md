# Estructura del frontend: `features/`

Una carpeta por funcionalidad (una opción del menú), en singular. Dentro van hasta tres carpetas, cada una con una subcarpeta por elemento, y solo si tienen contenido.

| Carpeta | Qué va | Selector |
|---|---|---|
| `pages/` | Páginas que crea el router, más `<feature>.routes.ts`. Sin `.scss` | No |
| `dialogs/` | Diálogos abiertos con su `<nombre>-dialog.service.ts` (que es el único que usa `MatDialog`) | No |
| `components/` | Componentes de negocio reutilizables, los únicos con `.scss` propio | `mp-*` |

```
features/
 ├─ product/
 │   ├─ components/product-card/
 │   └─ pages/                  product-list/, product-form/, product.routes.ts
 ├─ cart/
 │   ├─ components/cart-summary/
 │   ├─ dialogs/cart-quantity-dialog/
 │   └─ pages/                  cart/, cart.routes.ts
 ├─ order/
 │   ├─ components/order-card/
 │   └─ pages/                  order-list/, order-form/, order.routes.ts
 └─ admin/                      una subfuncionalidad por opción del menú
     ├─ category/pages/         admin-category/, category.routes.ts
     └─ user/pages/             admin-user/, user.routes.ts
```

## Reglas
- Una página es un `.ts` que pide datos a `api/` y un `.html` que coloca componentes de `shared/`.
- Los `dialogs/` solo existen donde hacen falta.
- Una funcionalidad con varias partes en el menú tiene una carpeta por parte, cada una con sus propias `pages/`, `dialogs/` y `components/`; en la ruta, cuelgan de una ruta sin página que solo agrupa sus `children`.
- Una funcionalidad puede usar los `components/` y `dialogs/` de otra, pero nunca importar sus `pages/`: a ellas se llega navegando con el router.
- Los nombres llevan la funcionalidad por delante (`product-list`, `order-card`, `cart-quantity-dialog`).
- El panel de trabajadores solo es accesible para los trabajadores (guard por rol).
- Las plantillas de `features/` solo usan `mat-icon` de Material (y `mat-progress-bar` si hace falta); el resto de Material va dentro de componentes `mp-*` de `shared/ui/`. Si hace falta otro, el código está en la carpeta equivocada.
- El marco (cabecera y menú lateral) va en `shared/common/main-layout`, no en `app.ts`.
- Cada `<feature>.routes.ts` exporta una constante `<FEATURE>_ROUTES` (`PROVINCE_ROUTES`), que `app.routes.ts` carga con `loadChildren`.

## Quién puede importar de quién

| Carpeta | Puede importar de |
|---|---|
| `features/` | `shared/`, `api/` y los `components/` y `dialogs/` de otra funcionalidad |
| `shared/common/` | `shared/ui/`, `core/` y `api/` |
| `core/` | `api/` |
| `shared/ui/` | solo `shared/ui/` |
| `api/` | solo `api/` |
| `styles/` | solo `styles/` y `@angular/material`; nunca `app/` |

- Las carpetas de `styles/` van en orden, de `s01` a `s06`. `s01_utilities` no genera CSS y la usan las demás.
- El `.scss` de un componente puede hacer `@use` de `s01_utilities` y usar los tokens `var(--mp-sys-*)`. En su HTML puede usar las clases `l-` y `g--`.
