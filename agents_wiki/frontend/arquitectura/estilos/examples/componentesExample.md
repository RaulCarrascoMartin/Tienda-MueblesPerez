# Ejemplos de código: Angular: Creación de componentes

Volver al tema: [componentes.md](../componentes.md)

## 11.1 Árbol de carpetas de la aplicación

```text
src/
 └─ app/
     ├─ shared/
     │   └─ ui/
     │       ├─ components/
     │       │   ├─ boton/
     │       │   │   ├─ boton.ts
     │       │   │   ├─ boton.html
     │       │   │   └─ boton.scss
     │       │   └─ panel/
     │       └─ layouts/
     │           ├─ page/
     │           └─ horizontal/
     └─ features/
         └─ productos/
             ├─ components/
             │   └─ tarjeta-producto/
             └─ pages/
                 └─ productos/
                     ├─ productos.ts
                     ├─ productos.html
                     └─ productos.scss
```

## 11.1 Fichero boton.ts

```ts
import { Component } from '@angular/core';

@Component({
  selector: 'boton',
  templateUrl: './boton.html',
  styleUrl: './boton.scss'
})
export class Boton {

}
```

## 11.1 Fichero boton.html

```html
<button class="c-boton">Aceptar</button>
```

## 11.1 Fichero boton.scss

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
```

## 11.2 Importar Boton en app.ts

```ts
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {MatButtonModule} from '@angular/material/button';
import { Boton } from './shared/ui/components/boton/boton';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatButtonModule,Boton],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('prueba');



}
```

## 11.2 Usar la etiqueta boton en app.html

```html
<style>
</style>

<h1 >Hola mundo</h1>

<button matButton="filled">
  Aceptar
</button>

<br>
<br>

<boton></boton>

<router-outlet />
```

## 11.3 boton.html con ng-content

```html
<button class="c-boton">
  <ng-content></ng-content>
</button>
```

## 11.3 app.html con texto en el botón

```html
<style>
</style>

<h1 >Hola mundo</h1>

<button matButton="filled">
  Aceptar
</button>

<br>
<br>

<boton>Hola mundo</boton>

<router-outlet />
```

## 11.4 Objetivo de los atributos del botón

```html
<boton backgroundColor="#FF0000" color="#00FF00">Hola mundo</boton>
```

## 11.4 boton.ts con input

```ts
import { Component, input } from '@angular/core';

@Component({
  selector: 'boton',
  templateUrl: './boton.html',
  styleUrl: './boton.scss'
})
export class Boton {
  readonly backgroundColor = input('#0B5CD5');
  readonly color = input('#F5F7FF');
}
```

## 11.4 boton.html con style

```html
<button class="c-boton" [style.color]="color()" [style.background-color]="backgroundColor()">
  <ng-content></ng-content>
</button>
```

## 11.5 Uso del atributo funcion

```html
<boton funcion="peligrosa">Hola mundo</boton>
```

## 11.5 boton.ts con la propiedad funcion

```ts
import { Component, input } from '@angular/core';

@Component({
  selector: 'boton',
  templateUrl: './boton.html',
  styleUrl: './boton.scss'
})
export class Boton {
  readonly funcion = input<'normal' | 'alternativa' | 'peligrosa'>('normal');
}
```

## 11.5 boton.scss con modificadores BEM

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

## 11.5 boton.html con la clase de la función

```html
<button class="c-boton c-boton--funcion-{{funcion()}}">
  <ng-content></ng-content>
</button>
```

## 11.6 boton.ts con href

```ts
import { Component, input } from '@angular/core';

@Component({
  selector: 'boton',
  templateUrl: './boton.html',
  styleUrl: './boton.scss'
})
export class Boton {
  readonly funcion = input<'normal' | 'alternativa' | 'peligrosa'>('normal');
  readonly href = input('');
}
```

## 11.6 boton.html como enlace

```html
<a class="c-boton c-boton--funcion-{{funcion()}}" [attr.href]="href() || null">
  <ng-content></ng-content>
</a>
```

## 11.7 app.ts con alerta

```ts
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { Boton } from './shared/ui/components/boton/boton';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatButtonModule, Boton],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('prueba');

  alerta() : void {
    alert('Hola mundo');
  }

}
```

## 11.7 app.html con el evento pulsado

```html
<style>
</style>

<h1 >Hola mundo</h1>

<button matButton="filled">
  Aceptar
</button>

<br>
<br>

<boton funcion="peligrosa" (pulsado)="alerta()">Hola mundo</boton>

<router-outlet />
```

## 11.7 boton.ts con output

```ts
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'boton',
  templateUrl: './boton.html',
  styleUrl: './boton.scss'
})
export class Boton {
  readonly funcion = input<'normal' | 'alternativa' | 'peligrosa'>('normal');
  readonly href = input('');
  readonly pulsado = output();
}
```

## 11.7 boton.html con click

```html
<a class="c-boton c-boton--funcion-{{funcion()}}" [attr.href]="href() || null" (click)="pulsado.emit()">
  <ng-content></ng-content>
</a>
```

## 11.8 app.ts con signal

```ts
import { Component, signal } from '@angular/core';
import { Boton } from './shared/ui/components/boton/boton';

@Component({
  selector: 'app-root',
  imports: [Boton],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('prueba');

  contador = signal(0);

  incrementar(): void {
    this.contador.update(valor => valor + 10);
  }
}
```

## 11.8 app.html con el contador

```html
<p>Contador: {{contador()}}</p>

<boton (pulsado)="incrementar()">Incrementar 10</boton>
```

## 11.9 Pipe currency

```html
<p>{{precio() | currency}}</p>
```

## 11.9 Pipe date

```html
<p>{{fechaCompra() | date:'shortDate'}}</p>
```

## 11.9 Componente con pipes importados

```ts
import { Component, input } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'articulo',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './articulo.html',
  styleUrl: './articulo.scss'
})
export class Articulo {
  readonly precio = input(0);
  readonly fechaCompra = input(new Date());
}
```

## 11.10 Ejercicio 1 elemento progress

```html
<label for="file">File progress:</label>

<progress id="file" max="100" value="70">70%</progress>
```

## 11.10 Ejercicio 1 uso de progreso

```html
<progreso titulo="File progress:" [porcentajeRealizado]="porcentaje()" />

<boton (pulsado)="incrementar()">Incrementar 10</boton>

```

## 11.10 Ejercicio 1 identificador con randomUUID

```ts
export class Progreso {
  id = crypto.randomUUID();
}
```
