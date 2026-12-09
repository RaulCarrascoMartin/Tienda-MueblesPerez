# Ejemplos de código: Sistema de diseño: Globales (tema 17 DIW)

Volver al documento: [globales.md](../globales.md)

## 1.1 Qué son los globales: botón con atributo

```html
<button boton>Aceptar</button>
```

## 1.2 Qué son los globales: botón con style

```html
<button boton style="font-size:var(--mlt-sys-font-size-5);padding:var(--mlt-sys-padding-4)">Aceptar</button>
```

## 1.3 Qué son los globales: botón con utility clases

```html
<button boton class="g--font-size-5 g--padding-4">Aceptar</button>
```

## 1.4 Qué son los globales: CSS de las utility clases

```css
.g--font-size-5 {
  font-size:var(--mlt-sys-font-size-5) !important;
}
.g--padding-4 {
  padding:var(--mlt-sys-padding-4) !important;
}
```

## 1.5 Qué son los globales: utility clases resultantes

```css
.g--font-size-1 {
  font-size: var(--mlt-sys-font-size-1) !important;
}
.g--font-size-2 {
  font-size: var(--mlt-sys-font-size-2) !important;
}
/* ... hasta .g--font-size-11 */

.g--margin-0 {
  margin: var(--mlt-sys-margin-0) !important;
}
/* ... hasta .g--margin-10 */

.g--margin-horizontal-0 {
  margin-left: var(--mlt-sys-margin-0) !important;
  margin-right: var(--mlt-sys-margin-0) !important;
}
.g--margin-vertical-0 {
  margin-top: var(--mlt-sys-margin-0) !important;
  margin-bottom: var(--mlt-sys-margin-0) !important;
}
/* ... hasta .g--margin-horizontal-10 y .g--margin-vertical-10 */

.g--margin-top-0 {
  margin-top: var(--mlt-sys-margin-0) !important;
}
/* ... y lo mismo con bottom, right y left, hasta el 10 */

/* Y las mismas clases con padding: .g--padding-0 ... .g--padding-left-10 */
```

## 2.1 Mejorando los globales con SASS: bucles

```scss
@use "sass:list";

$font-sizes: (10px, 12px, 14px, 16px, 18px, 20px, 22px, 24px, 26px, 28px, 30px);
$margins: (0px, 4px, 8px, 12px, 16px, 20px, 24px, 28px, 32px, 36px, 40px);

@for $i from 1 through list.length($font-sizes) {
  .g--font-size-#{$i} {
    font-size: var(--mlt-sys-font-size-#{$i}) !important;
  }
}

@for $i from 0 through list.length($margins) - 1 {
  .g--margin-#{$i} {
    margin: var(--mlt-sys-margin-#{$i}) !important;
  }
  .g--margin-horizontal-#{$i} {
    margin-left: var(--mlt-sys-margin-#{$i}) !important;
    margin-right: var(--mlt-sys-margin-#{$i}) !important;
  }
  .g--margin-vertical-#{$i} {
    margin-top: var(--mlt-sys-margin-#{$i}) !important;
    margin-bottom: var(--mlt-sys-margin-#{$i}) !important;
  }

  @each $lado in (top, bottom, left, right) {
    .g--margin-#{$lado}-#{$i} {
      margin-#{$lado}: var(--mlt-sys-margin-#{$i}) !important;
    }
  }
}
```

## 3.1 Globales responsivos: CSS por breakpoint

```css
@media (min-width: 576px) {
    .g--font-size-1\@tablet {
        font-size: var(--mlt-sys-font-size-1) !important;
    }
    .g--font-size-2\@tablet {
        font-size: var(--mlt-sys-font-size-2) !important;
    }
    /* ... igual hasta .g--font-size-11\@tablet */
}

@media (min-width: 768px) {
    .g--font-size-1\@desktop {
        font-size: var(--mlt-sys-font-size-1) !important;
    }
    /* ... igual hasta .g--font-size-11\@desktop */
}

@media (min-width: 992px) {
    .g--font-size-1\@fulldesktop {
        font-size: var(--mlt-sys-font-size-1) !important;
    }
    /* ... igual hasta .g--font-size-11\@fulldesktop */
}
```

## 3.2 Globales responsivos: uso en HTML

```html
<p class="g--font-size-4 g--font-size-8@fulldesktop">Hola mundo</p>
```

## 3.3 Mejorando los globales responsivos con SASS: mapa de breakpoints

```scss
@use "sass:list";

$font-sizes: (10px, 12px, 14px, 16px, 18px, 20px, 22px, 24px, 26px, 28px, 30px);

$breakpoints: (
  'tablet': 576px,
  'desktop': 768px,
  'fulldesktop': 992px
);

@each $nombre, $ancho in $breakpoints {
  @media (min-width: $ancho) {
    @for $i from 1 through list.length($font-sizes) {
      .g--font-size-#{$i}\@#{$nombre} {
        font-size: var(--mlt-sys-font-size-#{$i}) !important;
      }
    }
  }
}
```

## 4.1 Resumen técnicas responsivas: Interno y Fluido

```css
.titulo {
  font-size: 10vw
}
```

```html
<h1 class="titulo">Hola mundo</h1>
```

## 4.2 Resumen técnicas responsivas: Interno y Escalonado

```css
.titulo {
    font-size: 40px;
}

@media (min-width: 768px) {
    .titulo {
        font-size: 55px;
    }
}
```

```html
<h1 class="titulo">Hola mundo</h1>
```

## 4.3 Resumen técnicas responsivas: Externo y Fluido

```html
            <thead>
              <tr>
                <th class="g--min-width-150 g--max-width-200">Author</th>
                <th class="g--min-width-150 g--max-width-200">Title</th>
                <th class="g--min-width-100 g--max-width-150">Year</th>
                <th class="g--min-width-100 g--max-width-150">ISBN-13</th>
                <th class="g--min-width-100 g--max-width-150">ISBN-10</th>
              </tr>
            </thead>
```

## 4.4 Resumen técnicas responsivas: Externo y Escalonado

```html
<p class="g--font-size-4 g--font-size-8@tablet">Hola mundo</p>
```

## 5.1 Ejercicios: Ejercicio 1

```css
.g--color-principal-1 {
  color: var(--mlt-sys-color-principal-1) !important;
}
.g--background-color-principal-1 {
  background-color: var(--mlt-sys-color-principal-1) !important;
}
.g--border-color-principal-1 {
  border-color: var(--mlt-sys-color-principal-1) !important;
}

...

.g--border-color-amarillo-9 {
  border-color: var(--mlt-sys-color-amarillo-9) !important;
}
```

## 5.2 Ejercicios: Ejercicio 3

```css
.g--font-sans-serif {
  font-family: var(--mlt-sys-font-sans-serif) !important;
}
.g--font-serif {
  font-family: var(--mlt-sys-font-serif) !important;
}
.g--font-monospace {
  font-family: var(--mlt-sys-font-monospace) !important;
}
```

## 5.3 Ejercicios: Ejercicio 4

```css
.g--background-color-red {
  background-color:#FF0000 !important;
}
.g--background-color-green {
  background-color:#00FF00 !important;
}
.g--background-color-blue {
  background-color:#0000FF !important;
}
.g--background-color-orange {
  background-color:#FFA500 !important;
}
```
