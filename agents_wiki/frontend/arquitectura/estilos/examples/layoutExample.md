# Ejemplos de código: Sistema de diseño: Layout

Volver al tema: [Sistema de diseño: Layout](../layout.md)

## 1.1 Bloque de layout con flex

HTML y CSS del bloque `l-flex`.

```html
<div class="l-flex l-flex--direction-row l-flex--justify-content-center">
  <div class="l-flex__area">Item1</div>
  <div class="l-flex__area">Item2</div>
  <div class="l-flex__area l-flex__area--grow2">Item3</div>
  <div class="l-flex__area">Item4</div>
  <div class="l-flex__area">Item5</div>
</div>
```

```css
.l-flex {
  display: flex;
}

.l-flex--direction-row {
  flex-direction: row;
}

.l-flex--justify-content-center {
  justify-content: center;
}

.l-flex__area--grow2 {
  flex-grow: 2;
}
```

## 1.2 Bloque de layout con flex anidado

Un área que contiene otro bloque de layout.

```html
<div class="l-flex l-flex--direction-row l-flex--justify-content-center">
  <div class="l-flex__area">
    <div class="l-flex l-flex--direction-row l-flex--justify-content-center">
      <div class="l-flex__area"></div>
      <div class="l-flex__area"></div>    
    </div>
  </div>
  <div class="l-flex__area">Item2</div>
  <div class="l-flex__area l-flex__area--grow2">Item3</div>
  <div class="l-flex__area">Item4</div>
  <div class="l-flex__area">Item5</div>
</div>
```

## 2.1 Bloque de layout por columnas

CSS y HTML del layout por columnas.

```css
.l-columns {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
}

.l-columns--2 {
  grid-template-columns: repeat(2, 1fr);
}
.l-columns--3 {
  grid-template-columns: repeat(3, 1fr);
}
.l-columns--4 {
  grid-template-columns: repeat(4, 1fr);
}
```

```html
<div class="l-columns l-columns--3">
  <div>
    <h2>Column A </h2>
  </div>
  <div >
    <h2>Column B</h2>
  </div>
  <div>
    <h2>Column C </h2>
  </div>
  <div>
    <h2>Column D</h2>
  </div>
  <div>
    <h2>Column E</h2>
  </div>
  <div>
    <h2>Column F</h2>
  </div>
</div>
```

## 2.2 span

CSS y HTML del modificador `span`.

```css
.l-columns {
  display: grid;
}

.l-columns--4 {
  grid-template-columns: repeat(4, 1fr);
}

.l-columns__area--span2 {
  grid-column: span 2;
}
```

```html
  <div class="l-columns l-columns--4">
    <div class="l-columns__area"></div>
    <div class="l-columns__area"></div>
    <div class="l-columns__area"></div>
    <div class="l-columns__area"></div>
    <div class="l-columns__area"></div>
    <div class="l-columns__area l-columns__area--span2"></div>
    <div class="l-columns__area"></div>                   
  </div>
```

## 3.1 Reglas de layout con extremo

CSS y HTML del bloque `l-extremo`.

```css
.l-extremo {
  display: flex;
}

.l-extremo__area-izquierda {
  margin-right: auto;
}

.l-extremo__area-derecha {
  margin-left: auto;
}
```

```html
<div class="l-extremo">
    <div class="l-extremo__area-izquierda">
        <button class="c-boton">Pulsar Izquierda</button>
    </div>
    <div class="l-extremo__area-derecha">
        <button class="c-boton">Pulsar Derecha</button>
    </div>    
</div>
```

## 3.2 Reglas de layout con un componente

Un componente puesto directamente como área.

```html
<div class="l-extremo">
    <button class="l-extremo__area-izquierda c-boton">Pulsar Izquierda</button>
    <button class="l-extremo__area-derecha c-boton">Pulsar Derecha</button>    
</div>
```

## 4.1 Mejorando el layout con SASS

Bloques `l-flex` y `l-extremo` con el selector `&`.

```scss
.l-flex {
  display: flex;

  &--direction-row {
    flex-direction: row;
  }

  &--justify-content-center {
    justify-content: center;
  }

  &__area {
    &--grow2 {
      flex-grow: 2;
    }
  }
}

.l-extremo {
  display: flex;

  &__area-izquierda {
    margin-right: auto;
  }

  &__area-derecha {
    margin-left: auto;
  }
}
```

## 4.2 Mejorando el layout con SASS en columnas

Modificadores de `l-columns` generados con `@for`.

```scss
.l-columns {
  display: grid;
  grid-template-columns: repeat(1, 1fr);

  @for $i from 1 through 12 {
    &--#{$i} {
      grid-template-columns: repeat($i, 1fr);
    }
  }

  &__area {
    &--span2 {
      grid-column: span 2;
    }
  }
}
```

## 5.1 Ejercicio 1

HTML del enunciado del ejercicio 1.

```html
<landing-page>
  <landing-page__area-cabecera>CABECERA</landing-page__area-cabecera>
  <landing-page__area-lateral-izquierdo>IZQUIERDA</landing-page__area-lateral-izquierdo>
  <landing-page__area-cuerpo>CUERPO</landing-page__area-cuerpo>
  <landing-page__area-lateral-derecho>DERECHA</landing-page__area-lateral-derecho>
  <landing-page__area-pie>PIE</landing-page__area-pie>
</landing-page>
```
