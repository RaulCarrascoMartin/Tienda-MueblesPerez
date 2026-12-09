# Ejemplos de código: Angular, atributos de componentes (tema 12 DIW)

Volver al tema: [atributos.md](../atributos.md)

## 1.1 Punto de partida y problemas

```html
<boton funcion="peligrosa" (pulsado)="alerta()">Hola mundo</boton>
```

## 2.1 Componente como atributo (uso simple)

```html
<a boton funcion="peligrosa" (click)="alerta()">Hola mundo</a>
```

## 2.2 Componente como atributo (con más atributos)

```html
<a boton funcion="peligrosa" routerLink="/login" style="padding:8px" class="destacado">Hola mundo</a>
```

## 3.1 El fichero boton.ts

```ts
import { Component, ViewEncapsulation, input } from '@angular/core';

@Component({
  selector: 'button[boton], a[boton]',
  template: '<ng-content></ng-content>',
  styleUrl: './boton.scss',
  encapsulation: ViewEncapsulation.None
})
export class Boton {
  readonly funcion = input<'normal' | 'alternativa' | 'peligrosa'>('normal');
}
```

## 4.1 Etiqueta Host: ejemplo con a

```html
<a boton funcion="peligrosa" routerLink="/login" style="padding:8px" class="destacado">Hola mundo</a>
```

## 4.2 Etiqueta Host: ejemplo con button

```html
<button boton funcion="peligrosa" >Hola mundo</button>
```

## 5.1 La propiedad host

```ts
import { Component, ViewEncapsulation, computed, input } from '@angular/core';

@Component({
  selector: 'button[boton], a[boton]',
  template: '<ng-content></ng-content>',
  styleUrl: './boton.scss',
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class]': 'clases()'
  }
})
export class Boton {
  readonly funcion = input<'normal' | 'alternativa' | 'peligrosa'>('normal');

  clases = computed(() => `c-boton c-boton--funcion-${this.funcion()}`);
}
```

## 5.2 Clases del host: antes

```html
<a boton class="destacado">Hola mundo</a>
```

## 5.3 Clases del host: resultado

```html
<a class="destacado c-boton c-boton--funcion-normal">Hola mundo</a>
```

## 6.1 ViewEncapsulation

```ts
import { Component, ViewEncapsulation, computed, input } from '@angular/core';

@Component({
  selector: 'button[boton], a[boton]',
  template: '<ng-content></ng-content>',
  styleUrl: './boton.scss',
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class]': 'clases()'
  }
})
export class Boton {
  readonly funcion = input<'normal' | 'alternativa' | 'peligrosa'>('normal');

  clases = computed(() => `c-boton c-boton--funcion-${this.funcion()}`);
}
```

## 7.1 Estilos del botón

```css
.c-boton {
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

.c-boton--funcion-normal {
  border-color: #0056b8;
  background-color: #0056b8;
  color: #ffffff;
}

.c-boton--funcion-alternativa {
  border-color: #ed8936;
  background-color: #ed8936;
  color: #ffffff;
}

.c-boton--funcion-peligrosa {
  border-color: #c53030;
  background-color: #c53030;
  color: #ffffff;
}
```
