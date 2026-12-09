# Ejemplos de código: Sistema de diseño: Tokens

Volver al resumen: [tokens.md](../tokens.md)

## 1.1 Números mágicos

Botón con los valores puestos directamente.

```css
.boton {
  font-family: sans-serif;
  font-size: 16px;
  padding: 6px;

  border-radius: 6px;
  border-width: 1px;
  border-style: solid;

  display: inline-block;
  cursor: pointer;
  text-decoration: none;


  border-color: #0056b8;
  background-color: #0056b8;
  color: #ffffff;
}
```

## 2.1 Tokens de sistema

```css
:root {
  /* Colores: con el nombre de cómo son */
  --mlt-sys-color-gris-1: #171717;
  --mlt-sys-color-gris-2: #262626;
  --mlt-sys-color-gris-3: #404040;
  --mlt-sys-color-gris-4: #525252;
  --mlt-sys-color-gris-5: #737373;
  --mlt-sys-color-gris-6: #A1A1A1;
  --mlt-sys-color-gris-7: #D4D4D4;
  --mlt-sys-color-gris-8: #E5E5E5;
  --mlt-sys-color-gris-9: #F5F5F5;

  /* ...blanco, rojo, naranja, verde y amarillo: igual, 9 tonos cada uno (valores en la lista de gamas más abajo) */

  --mlt-sys-color-azul-1: #1C398E;
  --mlt-sys-color-azul-2: #193CB8;
  --mlt-sys-color-azul-3: #1447E6;
  --mlt-sys-color-azul-4: #155DFC;
  --mlt-sys-color-azul-5: #2B7FFF;
  --mlt-sys-color-azul-6: #51A2FF;
  --mlt-sys-color-azul-7: #8EC5FF;
  --mlt-sys-color-azul-8: #BEDBFF;
  --mlt-sys-color-azul-9: #DBEAFE;

  /* Colores semánticos: con el nombre de para qué se usan */
  --mlt-sys-color-principal-1: var(--mlt-sys-color-azul-1);
  --mlt-sys-color-principal-2: var(--mlt-sys-color-azul-2);
  --mlt-sys-color-principal-3: var(--mlt-sys-color-azul-3);
  --mlt-sys-color-principal-4: var(--mlt-sys-color-azul-4);
  --mlt-sys-color-principal-5: var(--mlt-sys-color-azul-5);
  --mlt-sys-color-principal-6: var(--mlt-sys-color-azul-6);
  --mlt-sys-color-principal-7: var(--mlt-sys-color-azul-7);
  --mlt-sys-color-principal-8: var(--mlt-sys-color-azul-8);
  --mlt-sys-color-principal-9: var(--mlt-sys-color-azul-9);

  /* ...alternativo (naranja-1..9) y peligroso (rojo-1..9): igual que principal */

  --mlt-sys-font-sans-serif: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --mlt-sys-font-monospace: SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  --mlt-sys-font-serif: Palatino, "Palatino Linotype", "Book Antiqua", Georgia, "Times New Roman", Times, serif;
  --mlt-sys-font-default: var(--mlt-sys-font-sans-serif);

  --mlt-sys-font-size-1: 10px;
  --mlt-sys-font-size-2: 12px;
  --mlt-sys-font-size-3: 14px;
  --mlt-sys-font-size-4: 16px;
  --mlt-sys-font-size-5: 18px;
  --mlt-sys-font-size-6: 20px;
  --mlt-sys-font-size-7: 22px;
  --mlt-sys-font-size-8: 24px;
  --mlt-sys-font-size-9: 26px;
  --mlt-sys-font-size-10: 28px;
  --mlt-sys-font-size-11: 30px;

  --mlt-sys-margin-0: 0px;
  --mlt-sys-margin-1: 4px;
  --mlt-sys-margin-2: 8px;
  /* ...de 4 en 4 hasta --mlt-sys-margin-10: 40px (y --mlt-sys-padding-0..10 igual) */
  --mlt-sys-margin-10: 40px;

  --mlt-sys-border-radius-1: 1px;
  --mlt-sys-border-radius-2: 2px;
  --mlt-sys-border-radius-3: 4px;
  --mlt-sys-border-radius-4: 6px;

  --mlt-sys-width-0: 0px;
  --mlt-sys-width-1: 1px;
  --mlt-sys-width-2: 4px;
  --mlt-sys-width-3: 8px;
  /* ...de 4 en 4 hasta --mlt-sys-width-11: 40px */
  --mlt-sys-width-11: 40px;
}
```

## 2.2 Botón con tokens de sistema

```css
.c-boton {
  font-family: var(--mlt-sys-font-default);
  font-size: var(--mlt-sys-font-size-4);
  padding: var(--mlt-sys-padding-3);

  border-radius: var(--mlt-sys-border-radius-4);
  border-width: var(--mlt-sys-width-1);
  border-style: solid;

  display: inline-block;
  cursor: pointer;
  text-decoration: none;


  border-color: var(--mlt-sys-color-principal-5);
  background-color: var(--mlt-sys-color-principal-5);
  color: var(--mlt-sys-color-blanco-9);
}
```

## 3.1 Tokens de diseño del botón

```css
.c-boton {
  /* Tokens de diseño: decisiones del diseñador, un valor cada uno */
  --boton-color: var(--mlt-sys-color-principal-5);
  --boton-color-texto: var(--mlt-sys-color-blanco-9);

  --boton-font-family: var(--mlt-sys-font-default);
  --boton-font-size: var(--mlt-sys-font-size-4);
  --boton-padding: var(--mlt-sys-padding-3);
  --boton-border-width: var(--mlt-sys-width-1);
  --boton-border-radius: var(--mlt-sys-border-radius-4);


  /* Propiedades CSS: solo usan los tokens */
  font-family: var(--boton-font-family);
  font-size: var(--boton-font-size);
  padding: var(--boton-padding);

  border-radius: var(--boton-border-radius);
  border-width: var(--boton-border-width);
  border-style: solid;

  display: inline-block;
  cursor: pointer;
  text-decoration: none;

  border-color: var(--boton-color);
  background-color: var(--boton-color);
  color: var(--boton-color-texto);
}
```

```html
<button class="c-boton">Guardar</button>
```

## 3.2 Redefinir un token de diseño

```css
.c-aviso .c-boton {
  --boton-color: var(--mlt-sys-color-peligroso-5);
}
```

## 4.1 Función e importancia

```css
.c-boton {
  /* Tokens de diseño: decisiones del diseñador, un valor cada uno */
  --boton-color-normal: var(--mlt-sys-color-principal-5);
  --boton-color-alternativa: var(--mlt-sys-color-alternativo-5);
  --boton-color-peligrosa: var(--mlt-sys-color-peligroso-5);
  --boton-color-texto-primaria: var(--mlt-sys-color-blanco-9);

  --boton-font-family: var(--mlt-sys-font-default);
  --boton-font-size: var(--mlt-sys-font-size-4);
  --boton-padding: var(--mlt-sys-padding-3);
  --boton-border-width: var(--mlt-sys-width-1);
  --boton-border-radius: var(--mlt-sys-border-radius-4);


  /* Estado privado: por defecto, normal y primaria */
  --boton-privateState-color: var(--boton-color-normal);
  --boton-privateState-background-color: var(--boton-privateState-color);
  --boton-privateState-border-color: var(--boton-privateState-color);
  --boton-privateState-text-color: var(--boton-color-texto-primaria);

  /* Propiedades CSS: solo usan el estado y los tokens */
  font-family: var(--boton-font-family);
  font-size: var(--boton-font-size);
  padding: var(--boton-padding);

  border-radius: var(--boton-border-radius);
  border-width: var(--boton-border-width);
  border-style: solid;

  display: inline-block;
  cursor: pointer;
  text-decoration: none;

  border-color: var(--boton-privateState-border-color);
  background-color: var(--boton-privateState-background-color);
  color: var(--boton-privateState-text-color);
}

/* La función elige qué token de color se usa */
.c-boton--funcion-normal {
  --boton-privateState-color: var(--boton-color-normal);
}
.c-boton--funcion-alternativa {
  --boton-privateState-color: var(--boton-color-alternativa);
}
.c-boton--funcion-peligrosa {
  --boton-privateState-color: var(--boton-color-peligrosa);
}

/* La importancia decide dónde va el color: fondo, borde o texto */
.c-boton--importancia-primaria {
  --boton-privateState-background-color: var(--boton-privateState-color);
  --boton-privateState-border-color: var(--boton-privateState-color);
  --boton-privateState-text-color: var(--boton-color-texto-primaria);
}
.c-boton--importancia-secundaria {
  --boton-privateState-background-color: transparent;
  --boton-privateState-border-color: var(--boton-privateState-color);
  --boton-privateState-text-color: var(--boton-privateState-color);
}
.c-boton--importancia-terciaria {
  --boton-privateState-background-color: transparent;
  --boton-privateState-border-color: transparent;
  --boton-privateState-text-color: var(--boton-privateState-color);
}
```

```html
<button class="c-boton c-boton--funcion-peligrosa c-boton--importancia-secundaria">Borrar</button>
```

## 5.1 Tamaño

```css
.c-boton {
  /* ...tokens de color como antes */
  --boton-font-family: var(--mlt-sys-font-default);
  --boton-font-size-s: var(--mlt-sys-font-size-3);
  --boton-font-size-m: var(--mlt-sys-font-size-4);
  --boton-font-size-l: var(--mlt-sys-font-size-6);
  --boton-padding-s: var(--mlt-sys-padding-2);
  --boton-padding-m: var(--mlt-sys-padding-3);
  --boton-padding-l: var(--mlt-sys-padding-4);
  --boton-border-width: var(--mlt-sys-width-1);
  --boton-border-radius: var(--mlt-sys-border-radius-4);


  /* Estado privado: por defecto, normal, primaria y tamaño m */
  /* ...estado de color como antes */
  --boton-privateState-font-size: var(--boton-font-size-m);
  --boton-privateState-padding: var(--boton-padding-m);

  /* Propiedades CSS: solo usan el estado y los tokens */
  font-family: var(--boton-font-family);
  font-size: var(--boton-privateState-font-size);
  padding: var(--boton-privateState-padding);
  /* ...resto como antes */
}

/* El tamaño elige qué tokens de font-size y padding se usan */
.c-boton--size-s {
  --boton-privateState-font-size: var(--boton-font-size-s);
  --boton-privateState-padding: var(--boton-padding-s);
}
.c-boton--size-m {
  --boton-privateState-font-size: var(--boton-font-size-m);
  --boton-privateState-padding: var(--boton-padding-m);
}
.c-boton--size-l {
  --boton-privateState-font-size: var(--boton-font-size-l);
  --boton-privateState-padding: var(--boton-padding-l);
}
```

```html
<button class="c-boton c-boton--funcion-peligrosa c-boton--importancia-secundaria c-boton--size-s">Borrar</button>
<button class="c-boton c-boton--size-m">Guardar</button>
<button class="c-boton c-boton--funcion-alternativa c-boton--size-l">Comprar</button>
```

## 6.1 Padding vertical y horizontal

```css
.c-boton {
  --boton-padding-vertical-s: var(--mlt-sys-padding-1);
  --boton-padding-vertical-m: var(--mlt-sys-padding-2);
  --boton-padding-vertical-l: var(--mlt-sys-padding-3);
  --boton-padding-horizontal-s: var(--mlt-sys-padding-3);
  --boton-padding-horizontal-m: var(--mlt-sys-padding-4);
  --boton-padding-horizontal-l: var(--mlt-sys-padding-6);

  --boton-privateState-padding-vertical: var(--boton-padding-vertical-m);
  --boton-privateState-padding-horizontal: var(--boton-padding-horizontal-m);

  padding: var(--boton-privateState-padding-vertical) var(--boton-privateState-padding-horizontal);
}

.c-boton--size-s {
  --boton-privateState-font-size: var(--boton-font-size-s);
  --boton-privateState-padding-vertical: var(--boton-padding-vertical-s);
  --boton-privateState-padding-horizontal: var(--boton-padding-horizontal-s);
}
/* ...--size-m y --size-l igual */
```

## 7.1 Oscurecer al pasar el ratón

```css
.c-boton {
  --boton-color-normal-hover: var(--mlt-sys-color-principal-4);
  --boton-color-alternativa-hover: var(--mlt-sys-color-alternativo-4);
  --boton-color-peligrosa-hover: var(--mlt-sys-color-peligroso-4);

  /* Estado privado: por defecto, normal, primaria, tamaño m y sin hover */
  --boton-privateState-color: var(--boton-color-normal);
  --boton-privateState-color-hover: var(--boton-color-normal-hover);
  /* ...resto como antes */
}

/* La función elige qué tokens de color se usan */
.c-boton--funcion-normal {
  --boton-privateState-color: var(--boton-color-normal);
  --boton-privateState-color-hover: var(--boton-color-normal-hover);
}
.c-boton--funcion-alternativa {
  --boton-privateState-color: var(--boton-color-alternativa);
  --boton-privateState-color-hover: var(--boton-color-alternativa-hover);
}
.c-boton--funcion-peligrosa {
  --boton-privateState-color: var(--boton-color-peligrosa);
  --boton-privateState-color-hover: var(--boton-color-peligrosa-hover);
}

/* Al pasar el ratón, se usa el color de hover de su función */
.c-boton:hover {
  --boton-privateState-color: var(--boton-privateState-color-hover);
}
```

## 8.1 Tokens de sistema con SASS

```scss
@use "sass:list";
@use "sass:map";
@use "sass:meta";

$colores: (
  'gris': (#171717, #262626, #404040, #525252, #737373, #A1A1A1, #D4D4D4, #E5E5E5, #F5F5F5),
  'blanco': (#EBEBEB, #EDEDED, #F0F0F0, #F2F2F2, #F5F5F5, #F7F7F7, #FAFAFA, #FCFCFC, #FFFFFF),
  'rojo': (#82181A, #9F0712, #C10007, #E7000B, #FB2C36, #FF6467, #FFA2A2, #FFC9C9, #FFE2E2),
  'naranja': (#7E2A0C, #9F2D00, #CA3500, #F54900, #FF6900, #FF8904, #FFB86A, #FFD6A7, #FFEDD4),
  'verde': (#0D542B, #016630, #008236, #00A63E, #00C950, #05DF72, #7BF1A8, #B9F8CF, #DCFCE7),
  'azul': (#1C398E, #193CB8, #1447E6, #155DFC, #2B7FFF, #51A2FF, #8EC5FF, #BEDBFF, #DBEAFE),
  'amarillo': (#733E0A, #894B00, #A65F00, #D08700, #F0B100, #FDC700, #FFDF20, #FFF085, #FEF9C2)
);

$colores-semanticos: (
  'principal': 'azul',
  'alternativo': 'naranja',
  'peligroso': 'rojo'
);

$fuentes: (
  'sans-serif': (-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif),
  'monospace': (SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace),
  'serif': (Palatino, "Palatino Linotype", "Book Antiqua", Georgia, "Times New Roman", Times, serif)
);

$font-sizes: (10px, 12px, 14px, 16px, 18px, 20px, 22px, 24px, 26px, 28px, 30px);
$paddings: (0px, 4px, 8px, 12px, 16px, 20px, 24px, 28px, 32px, 36px, 40px);
$border-radius: (1px, 2px, 4px, 6px);
$widths: (0px, 1px, 4px, 8px, 12px, 16px, 20px, 24px, 28px, 32px, 36px, 40px);

:root {
  @each $nombre, $tonos in $colores {
    @for $i from 1 through list.length($tonos) {
      --mlt-sys-color-#{$nombre}-#{$i}: #{list.nth($tonos, $i)};
    }
  }

  // Cada tono de un color semántico apunta al mismo tono de su gama
  @each $nombre, $gama in $colores-semanticos {
    @for $i from 1 through list.length(map.get($colores, $gama)) {
      --mlt-sys-color-#{$nombre}-#{$i}: var(--mlt-sys-color-#{$gama}-#{$i});
    }
  }

  @each $nombre, $fuente in $fuentes {
    --mlt-sys-font-#{$nombre}: #{meta.inspect($fuente)};
  }
  --mlt-sys-font-default: var(--mlt-sys-font-sans-serif);

  @for $i from 1 through list.length($font-sizes) {
    --mlt-sys-font-size-#{$i}: #{list.nth($font-sizes, $i)};
  }

  // Los paddings y los anchos empiezan en 0
  @for $i from 0 through list.length($paddings) - 1 {
    --mlt-sys-padding-#{$i}: #{list.nth($paddings, $i + 1)};
  }

  @for $i from 1 through list.length($border-radius) {
    --mlt-sys-border-radius-#{$i}: #{list.nth($border-radius, $i)};
  }

  @for $i from 0 through list.length($widths) - 1 {
    --mlt-sys-width-#{$i}: #{list.nth($widths, $i + 1)};
  }
}
```

## 8.2 Tokens de diseño con SASS

```scss
.c-boton {
  // Tokens de diseño: decisiones del diseñador, un valor cada uno
  --boton-color-normal: var(--mlt-sys-color-principal-5);
  --boton-color-alternativa: var(--mlt-sys-color-alternativo-5);
  --boton-color-peligrosa: var(--mlt-sys-color-peligroso-5);
  --boton-color-normal-hover: var(--mlt-sys-color-principal-4);
  --boton-color-alternativa-hover: var(--mlt-sys-color-alternativo-4);
  --boton-color-peligrosa-hover: var(--mlt-sys-color-peligroso-4);
  --boton-color-texto-primaria: var(--mlt-sys-color-blanco-9);

  --boton-font-family: var(--mlt-sys-font-default);
  --boton-font-size-s: var(--mlt-sys-font-size-3);
  --boton-font-size-m: var(--mlt-sys-font-size-4);
  --boton-font-size-l: var(--mlt-sys-font-size-6);
  --boton-padding-vertical-s: var(--mlt-sys-padding-1);
  --boton-padding-vertical-m: var(--mlt-sys-padding-2);
  --boton-padding-vertical-l: var(--mlt-sys-padding-3);
  --boton-padding-horizontal-s: var(--mlt-sys-padding-3);
  --boton-padding-horizontal-m: var(--mlt-sys-padding-4);
  --boton-padding-horizontal-l: var(--mlt-sys-padding-6);
  --boton-border-width: var(--mlt-sys-width-1);
  --boton-border-radius: var(--mlt-sys-border-radius-4);


  // Estado privado: por defecto, normal, primaria, tamaño m y sin hover
  --boton-privateState-color: var(--boton-color-normal);
  --boton-privateState-color-hover: var(--boton-color-normal-hover);
  --boton-privateState-background-color: var(--boton-privateState-color);
  --boton-privateState-border-color: var(--boton-privateState-color);
  --boton-privateState-text-color: var(--boton-color-texto-primaria);
  --boton-privateState-font-size: var(--boton-font-size-m);
  --boton-privateState-padding-vertical: var(--boton-padding-vertical-m);
  --boton-privateState-padding-horizontal: var(--boton-padding-horizontal-m);

  // Propiedades CSS: solo usan el estado y los tokens
  font-family: var(--boton-font-family);
  font-size: var(--boton-privateState-font-size);
  padding: var(--boton-privateState-padding-vertical) var(--boton-privateState-padding-horizontal);

  border-radius: var(--boton-border-radius);
  border-width: var(--boton-border-width);
  border-style: solid;

  display: inline-block;
  cursor: pointer;
  text-decoration: none;

  border-color: var(--boton-privateState-border-color);
  background-color: var(--boton-privateState-background-color);
  color: var(--boton-privateState-text-color);

  // La función elige qué tokens de color se usan
  &--funcion-normal {
    --boton-privateState-color: var(--boton-color-normal);
    --boton-privateState-color-hover: var(--boton-color-normal-hover);
  }
  &--funcion-alternativa {
    --boton-privateState-color: var(--boton-color-alternativa);
    --boton-privateState-color-hover: var(--boton-color-alternativa-hover);
  }
  &--funcion-peligrosa {
    --boton-privateState-color: var(--boton-color-peligrosa);
    --boton-privateState-color-hover: var(--boton-color-peligrosa-hover);
  }

  // La importancia decide dónde va el color: fondo, borde o texto
  &--importancia-primaria {
    --boton-privateState-background-color: var(--boton-privateState-color);
    --boton-privateState-border-color: var(--boton-privateState-color);
    --boton-privateState-text-color: var(--boton-color-texto-primaria);
  }
  &--importancia-secundaria {
    --boton-privateState-background-color: transparent;
    --boton-privateState-border-color: var(--boton-privateState-color);
    --boton-privateState-text-color: var(--boton-privateState-color);
  }
  &--importancia-terciaria {
    --boton-privateState-background-color: transparent;
    --boton-privateState-border-color: transparent;
    --boton-privateState-text-color: var(--boton-privateState-color);
  }

  // El tamaño elige qué tokens de font-size y padding se usan
  &--size-s {
    --boton-privateState-font-size: var(--boton-font-size-s);
    --boton-privateState-padding-vertical: var(--boton-padding-vertical-s);
    --boton-privateState-padding-horizontal: var(--boton-padding-horizontal-s);
  }
  &--size-m {
    --boton-privateState-font-size: var(--boton-font-size-m);
    --boton-privateState-padding-vertical: var(--boton-padding-vertical-m);
    --boton-privateState-padding-horizontal: var(--boton-padding-horizontal-m);
  }
  &--size-l {
    --boton-privateState-font-size: var(--boton-font-size-l);
    --boton-privateState-padding-vertical: var(--boton-padding-vertical-l);
    --boton-privateState-padding-horizontal: var(--boton-padding-horizontal-l);
  }

  // Al pasar el ratón, se usa el color de hover de su función
  &:hover {
    --boton-privateState-color: var(--boton-privateState-color-hover);
  }
}
```

## 9.1 Ejercicio 1: variables de SASS

```scss
$paso: 4px;
$numero-pasos: 10;
```

## 9.2 Ejercicio 1: tokens esperados

```css
:root {
  --mlt-sys-padding-0: 0px;
  --mlt-sys-padding-1: 4px;
  ...
  --mlt-sys-padding-10: 40px;
  --mlt-sys-margin-0: 0px;
  ...
  --mlt-sys-margin-10: 40px;
}
```
