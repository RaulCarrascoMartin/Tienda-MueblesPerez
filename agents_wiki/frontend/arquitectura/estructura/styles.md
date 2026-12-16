# Estructura del frontend: `styles/`

Todo el SASS global va en `src/styles/` y lo carga `src/styles.scss`. Es una adaptación del patrón 7-1: las carpetas empiezan por `s` más un número, que fija el orden (la `s` hace falta porque un nombre que empieza por número no vale en `@use`). Las seis carpetas se crean siempre, aunque alguna solo tenga su `_index.scss`.

```
styles/
├─ s01_utilities/   no genera CSS: _variables.scss (escalas de espacios, colores, tipografía, sombras), _functions.scss, _mixins.scss
├─ s02_vendor/
│   └─ material/
│       ├─ _sistema.scss    System Tokens --mat-sys-* con nuestros tokens
│       ├─ _card.scss       mat.card-overrides
│       ├─ _table.scss      mat.table-overrides
│       └─ ...              uno por componente de Material que se use
├─ s03_base/        _system-tokens.scss (--mp-sys-*, con bucles desde _variables), _reset.scss, _typography.scss
├─ s04_components/  un _c-<nombre>.scss por componente solo-CSS (casi vacía)
├─ s05_layouts/     _l-centered.scss, _l-flex.scss, _l-grid.scss
└─ s06_global/      _g-box.scss, _g-color.scss, _g-spacing.scss, _g-typography.scss
```

Cada carpeta tiene un `_index.scss` con `@forward` de sus ficheros.

## `styles.scss`
- Hace `@use '@angular/material' as mat;`, luego `s01_utilities` (aquí sí, porque el tema usa sus variables) y `s02_vendor` a `s06_global` en ese orden.
- En `html` pone `color-scheme: light`, `mat.theme` (paleta, tipografía, `density: 0`) y después `mat.theme-overrides(vendor.$sistema-material)`.
- `ng add @angular/material` escribe su código al principio: los `@use` deben quedar arriba de las reglas `html` y `body`, o `ng build` falla.
- Angular compila el SASS solo: no se instala `sass` ni existe `styles.css`.

## Reglas
- Los colores se cambian en `s01_utilities/_variables.scss`; el resto de ficheros usan `var(--mp-sys-…)`. Los valores concretos del tema (paleta, usos, tipografía y escalas) están en `tema.md`.
- Nunca se tocan las clases internas de Material (`.mdc-*`, `.mat-mdc-*`): solo los `*-overrides`.
- `s02_vendor/material/` decide el aspecto de la app. `s05_layouts` y `s06_global` se usan mucho para colocar los componentes de Material.
- Un componente es solo CSS (`s04_components/_c-button.scss`, `class="c-button"`) o un componente Angular (`shared/ui/components/button/`), nunca los dos. Igual con los layouts.
- Las fuentes de texto e iconos las pone `ng add @angular/material` en `index.html`.
- Bootstrap, si se usa, se añade en `angular.json`, no en `s02_vendor`.
