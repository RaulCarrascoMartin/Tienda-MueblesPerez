# Ejemplos de código: Sistema de diseño: Estructura de carpetas

Volver al documento: [carpetas_estilos.md](../carpetas_estilos.md)

## 1.1 Árbol sin Angular

```text
proyecto/
 └─ 📁 src/
     ├─ 📄 index.html
     ├─ 📄 styles.scss
     ├─ 📄 styles.css         <- lo genera SASS, no se toca
     └─ 📁 styles/
         ├─ 📁 s01_utilities/
         │   ├─ 📄 _variables.scss
         │   ├─ 📄 _functions.scss
         │   ├─ 📄 _mixins.scss
         │   └─ 📄 _index.scss
         ├─ 📁 s02_vendor/
         │   └─ 📄 _index.scss
         ├─ 📁 s03_base/
         │   ├─ 📄 _system-tokens.scss
         │   ├─ 📄 _reset.scss
         │   ├─ 📄 _typography.scss
         │   └─ 📄 _index.scss
         ├─ 📁 s04_components/
         │   ├─ 📄 _cada_uno_de_los_componentes.scss
         │   └─ 📄 _index.scss
         ├─ 📁 s05_layouts/
         │   ├─ 📄 _cada_uno_de_los_layouts.scss
         │   └─ 📄 _index.scss
         └─ 📁 s06_global/
             ├─ 📄 _cada_uno_de_los_modificadores_globales.scss
             └─ 📄 _index.scss
```

## 2.1 Imports de s01_utilities

```sass
@forward "./_variables.scss";
@forward "./_functions.scss";
@forward "./_mixins.scss";
```

## 2.2 Imports de s03_base

```sass
@forward "./_system-tokens.scss";
@forward "./_reset.scss";
@forward "./_typography.scss";
```

## 2.3 Imports de s04_components

```sass
@forward "./_c-boton.scss";
@forward "./_c-panel.scss";
```

## 2.4 Imports de s05_layouts

```sass
@forward "./_l-columns.scss";
@forward "./_l-flex.scss";
```

## 2.5 Imports de s06_global

```sass
@forward "./_g-caja.scss";
@forward "./_g-color.scss";
@forward "./_g-espaciado.scss";
@forward "./_g-tipografia.scss";
```

## 3.1 Fichero styles.scss

```sass
@use "./styles/s02_vendor";
@use "./styles/s03_base";
@use "./styles/s04_components";
@use "./styles/s05_layouts";
@use "./styles/s06_global";
```

## 3.2 Uso de las utilidades

```sass
@use "../s01_utilities/index" as utilidades;
```

## 4.1 Instalar SASS

```bash
npm install --save-dev sass
```

## 4.2 Compilar con watch

```bash
npx sass --watch src/styles.scss:src/styles.css
```

## 4.3 Enlace al CSS generado

```html
<link rel="stylesheet" href="styles.css">
```

## 5.1 Árbol con Angular

```text
src/
 ├─ 📄 index.html
 ├─ 📄 styles.scss
 ├─ 📁 styles/                      el SASS, igual que en el proyecto sin Angular
 │   ├─ 📁 s01_utilities/
 │   ├─ 📁 s02_vendor/
 │   ├─ 📁 s03_base/
 │   ├─ 📁 s04_components/
 │   ├─ 📁 s05_layouts/
 │   └─ 📁 s06_global/
 └─ 📁 app/                         los componentes de Angular
     ├─ 📁 api/                     todo lo que habla con el servidor
     ├─ 📁 core/                    servicios sin interfaz comunes a toda la app (auth)
     ├─ 📁 shared/                  componentes con interfaz que no son una funcionalidad
     │   ├─ 📁 ui/                  genéricos: componentes/, dialogos/ y layout/
     │   └─ 📁 common/              piezas propias de la app: el marco y el login
     └─ 📁 features/                una carpeta por funcionalidad del menú
         └─ 📁 municipio/
             ├─ 📁 paginas/         las que crea el router
             ├─ 📁 dialogos/        los que se abren con MatDialog
             └─ 📁 componentes/     componentes de negocio reutilizables
```

## 6.1 Árbol de s02_vendor con Material

```text
📁 styles
 └─ 📁 s02_vendor
     ├─ 📁 material
     │   ├─ 📄 _sistema.scss    <- los System Tokens --mat-sys-* con nuestros tokens
     │   ├─ 📄 _card.scss       <- mat.card-overrides
     │   ├─ 📄 _table.scss      <- mat.table-overrides
     │   └─ 📄 ...              <- uno por componente de Material que se use
     └─ 📄 _index.scss
```

## 6.2 Imports de s02_vendor con Material

```sass
@forward "./material/sistema";
@forward "./material/card";
@forward "./material/table";
```

## 6.3 Fichero styles.scss con Material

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

## 7.1 Uso de utilidades en el SCSS de un componente

```sass
@use "../../../../../styles/s01_utilities/index" as utilidades;
```
