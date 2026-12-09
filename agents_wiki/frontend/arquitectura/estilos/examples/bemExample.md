# Ejemplos de código: Sistema de diseño: BEM

Volver al tema: [bem.md](../bem.md)

## 1.1 Bloques y elementos: panel sin clases

```html
<div>
    <div>Cabecera</div>
    <div>
        <p>Contenido</p>
        <p>Mas contenido</p>
    </div>
</div>
```

## 1.2 Bloques y elementos: panel con clases BEM

```html
<div class="c-panel">
    <div class="c-panel__titulo">Cabecera</div>
    <div class="c-panel__contenido">
        <p>Contenido</p>
        <p>Mas contenido</p>
    </div>
</div>
```

## 1.3 Bloques y elementos: botón

```html
<button class="c-boton">Mas información</button>
```

## 2.1 Modificadores: panel con modificador

```html
<div class="c-panel c-panel--warning">
    <div class="c-panel__titulo c-panel__titulo--warning">Cabecera</div>
    <div class="c-panel__contenido c-panel__contenido--warning">
        <p>Contenido</p>
        <p>Mas contenido</p>
    </div>
</div>
```

## 2.2 Modificadores: esquema general

```html
<div class="block"></div>

<div class="block">
  <div class="block__element">
  <div class="block__element">
</div>

<div class="block block--modifier">
  <div class="block__element block__element--modifier">
  <div class="block__element block__element--modifier">
</div>
```

## 3.1 Prefijos y modificadores globales: ejemplo complejo

```html
<body class="c-body">    
    <div class="l-page">
        <div class="l-page__area-header">
            <img class="c-logo">
            <div class="c-menu">
                <div class="c-menu__item ">Nuevo</div>
                <div class="c-menu__item c-menu__item--active">Editar</div>
                <div class="c-menu__item c-menu__item--disable">Borrar</div>
            </div>
        </div>
        <div class="l-page__area-body">
            <form class="c-form g--margin-4 g--margin-bottom-6">
                <input class="c-input" >
                <input class="c-input" >
                <input class="c-input" >
                <button class="c-boton c-boton--funcion-normal c-boton--importancia-primaria">Guardar</button>
            </form>
        </div>     
        <div class="l-page__area-footer">
            <div class="l-horizontal">
                <img class="c-social" src="facebook.png">
                <img class="c-social" src="youtube.png">
                <img class="c-social" src="instagram.png">
                <img class="c-social" src="twitter.png">
            </div>    
        </div> 
    </div>
</body>
```

## 4.1 Mejorando BEM con SASS: CSS del panel

```css
.c-panel {
  border: 1px solid #c0c0c0;
  border-radius: 6px;
}

.c-panel__titulo {
  padding: 8px;
  font-weight: bold;
  color: #ffffff;
  background-color: #0056b8;
}

.c-panel__contenido {
  padding: 8px;
}

.c-panel--warning {
  border-color: #ed8936;
}

.c-panel__titulo--warning {
  background-color: #ed8936;
}

.c-panel__contenido--warning {
  background-color: #fef5e6;
}
```

## 4.2 Mejorando BEM con SASS: SASS del panel

```sass
.c-panel {
  border: 1px solid #c0c0c0;
  border-radius: 6px;

  &--warning {
    border-color: #ed8936;
  }

  &__titulo {
    padding: 8px;
    font-weight: bold;
    color: #ffffff;
    background-color: #0056b8;

    &--warning {
      background-color: #ed8936;
    }
  }

  &__contenido {
    padding: 8px;

    &--warning {
      background-color: #fef5e6;
    }
  }
}
```

## 5.1 Los peligros de BEM: nombrar el contenido (c-ventas)

```html
<div class="c-ventas">
  <span class="c-ventas__euros">12.340 €</span>
  <span class="c-ventas__mes">Ventas de octubre</span>
</div>
```

## 5.2 Los peligros de BEM: nombrar el componente (c-dato)

```html
<div class="c-dato">
  <span class="c-dato__valor">12.340 €</span>
  <span class="c-dato__etiqueta">Ventas de octubre</span>
</div>

<div class="c-dato">
  <span class="c-dato__valor">87</span>
  <span class="c-dato__etiqueta">Clientes nuevos</span>
</div>
```

## 5.3 Los peligros de BEM: dos elementos, HTML

```html
<div class="c-ficha">
  <span class="c-ficha__nombre">Ana</span>
  <span class="c-ficha__apellidos">García López</span>
</div>
```

## 5.4 Los peligros de BEM: dos elementos, SASS

```sass
.c-ficha {
  &__nombre {
    font-family: "Open Sans", Arial, sans-serif;
    font-size: 18px;
    color: #0056b8;
  }

  &__apellidos {
    font-family: "Open Sans", Arial, sans-serif;
    font-size: 18px;
    color: #6e6e6e;
  }
}
```

## 5.5 Los peligros de BEM: un elemento con modificador, HTML

```html
<div class="c-ficha">
  <span class="c-ficha__titulo">Ana</span>
  <span class="c-ficha__titulo c-ficha__titulo--secundario">García López</span>
</div>
```

## 5.6 Los peligros de BEM: un elemento con modificador, SASS

```sass
.c-ficha {
  &__titulo {
    font-family: "Open Sans", Arial, sans-serif;
    font-size: 18px;
    color: #0056b8;

    &--secundario {
      color: #6e6e6e;
    }
  }
}
```

## 6.1 Ejercicio 1.A: uso del componente

```html
<articulo
  nombre="Monitor Acer Nitro KG241YX3BIP 23.8' FHD 200Hz VA FreeSync Premium HDR10"
urlImagen="https://logongas.es/lib/exe/fetch.php?cache=&media=clase:daw:diw:monitor.webp"
[precioActual]="89.99"
[precioAnterior]="99.99"
[valoracion]="4.6"
[numeroOpiniones]="1472"
[fechaEntrega]="fechaEntrega"
[precioEnvio]="0.00"
[otrosEnvios]="true"
/>
```

## 6.2 Ejercicio 1.A: articulo.ts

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
  readonly nombre = input('');
  readonly urlImagen = input('');
  readonly precioActual = input(0);
  readonly precioAnterior = input(0);
  readonly valoracion = input(0);
  readonly numeroOpiniones = input(0);
  readonly fechaEntrega = input(new Date());
  readonly precioEnvio = input(0);
  readonly otrosEnvios = input(false);
}

```

## 6.3 Ejercicio 1.A: articulo.html

```html
<div class="c-articulo">
  <img class="c-articulo__image" [src]="urlImagen()" >
  <h3 class="c-articulo__title">{{nombre()}}</h3>
  <p class="c-articulo__precios">
    <span class="c-articulo__precio c-articulo__precio--actual">{{precioActual() | currency}}</span>
    &nbsp;
    <span class="c-articulo__precio c-articulo__precio--anterior">{{precioAnterior() | currency}}</span>
  </p>
  <p>
    <span class="c-articulo__valoracion">{{valoracion()}}/5</span>&nbsp;
    <span class="c-articulo__valoracion c-articulo__valoracion--estrella">⭐</span>&nbsp;
    <span class="c-articulo__opiniones">{{numeroOpiniones()}} opiniones</span>
  </p>
  <p>
    🚚&nbsp;
    <span class="c-articulo__entrega c-articulo__entrega--positivo">{{precioEnvio() | currency}}</span>&nbsp;
    <span class="c-articulo__entrega c-articulo__entrega--negativo">{{fechaEntrega()| date:'shortDate'}}</span>
  </p>
  <p class="c-articulo__otras-opciones">
    Otras opciones disponibles
  </p>
</div>
```

## 6.4 Ejercicio 1.A: articulo.scss

```sass
.c-articulo {
  font-family: "Open Sans", Arial, sans-serif;
  width: 197px;
  color: #333;

  &__title {
    font-size: 14px;
    font-weight: 500;
    color: #333;
  }

  &__precios {
    margin: 8px 0;
  }

  &__precio {
    &--actual {
      font-size: 17px;
      font-weight: 700;
      color: #bf0019;
    }

    &--anterior {
      font-size: 14px;
      color: #6e6e6e;
      text-decoration: line-through;
    }
  }

  &__valoracion {
    font-size: 13px;
    font-weight: 600;
    color: #333;

    &--estrella {
      font-size: 16px;
    }
  }

  &__opiniones {
    color: #333333;
    font-size: 13px;
  }
  &__entrega {
    font-size: 13px;
    font-weight: 700;

    &--positivo {
      color: #008000;
    }

    &--negativo {
      color: #333333;
    }
  }

  &__otras-opciones {
    margin-top: 8px;
    font-size: 13px;
    color: #777;
    font-weight: 600;
  }

}
```
