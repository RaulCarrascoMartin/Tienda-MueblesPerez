# Ejemplos de código: Angular, diálogos

Vuelve al tema: [Tema 13: Angular, diálogos](../dialogos.md).

## 1.1 HTML del diálogo de mensaje

Contenido de `dialogo-mensaje.html`.

```html
<mlt-dialogo [titulo]="data.titulo">
  <p>{{ data.texto }}</p>
</mlt-dialogo>
```

## 1.2 Componente de contenido dialogo-mensaje

Contenido de `dialogo-mensaje.ts`.

```ts
import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

import { Dialogo } from '../../componentes/dialogo/dialogo';

export interface DatosDialogoMensaje {
  titulo: string;
  texto: string;
}

// Muestra un texto en un diálogo. Se abre con DialogoMensajeService.open().
@Component({
  imports: [Dialogo],
  templateUrl: './dialogo-mensaje.html',
})
export class DialogoMensaje {
  readonly data = inject<DatosDialogoMensaje>(MAT_DIALOG_DATA);
}
```

## 1.3 Servicio dialogo-mensaje-service

Contenido de `dialogo-mensaje-service.ts`.

```ts
import { inject, Injectable } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';

import { ConfiguracionDialogo } from '../../componentes/dialogo/dialogo';
import { DatosDialogoMensaje, DialogoMensaje } from './dialogo-mensaje';

@Injectable({ providedIn: 'root' })
export class DialogoMensajeService {
  private readonly dialog = inject(MatDialog);

  open(configuracion: ConfiguracionDialogo, texto: string): MatDialogRef<DialogoMensaje> {
    const data: DatosDialogoMensaje = { titulo: configuracion.titulo, texto };
    return this.dialog.open(DialogoMensaje, {
      data,
      width: configuracion.width ?? '480px',
      maxWidth: configuracion.maxWidth ?? '90vw',
      ariaLabel: configuracion.titulo,
      autoFocus: 'dialog',
    });
  }
}
```

## 1.4 Llamar al diálogo desde TS

Uso del servicio desde una página o componente.

```ts
private readonly dialogoMensajeService = inject(DialogoMensajeService);

guardar(): void {
  this.dialogoMensajeService.open({ titulo: 'Producto guardado' }, 'El producto se ha guardado correctamente.');
}
```

## 2.1 Fichero dialogo.ts

Contenido de `dialogo.ts`.

```ts
import { Component, input, ViewEncapsulation } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatDialogClose } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';

export interface ConfiguracionDialogo {
  titulo: string;
  width?: string;
  maxWidth?: string;
}

@Component({
  selector: 'mlt-dialogo',
  imports: [MatDialogClose, MatIcon, MatIconButton],
  templateUrl: './dialogo.html',
  styleUrl: './dialogo.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'c-dialogo' },
})
export class Dialogo {
  readonly titulo = input.required<string>();
}
```

## 2.2 Fichero dialogo.html

Contenido de `dialogo.html`.

```html
<header class="c-dialogo__cabecera">
  <h2 class="c-dialogo__titulo">{{ titulo() }}</h2>
  <button matIconButton type="button" mat-dialog-close aria-label="Cerrar">
    <mat-icon>close</mat-icon>
  </button>
</header>
<div class="c-dialogo__contenido"><ng-content /></div>
```

## 2.3 Fichero dialogo.scss

Contenido de `dialogo.scss`.

```scss
.c-dialogo {
  // Tokens de diseño
  --dialogo-padding: var(--mlt-sys-padding-5);
  --dialogo-gap: var(--mlt-sys-margin-4);
  --dialogo-cabecera-gap: var(--mlt-sys-margin-3);
  --dialogo-titulo-margin: 0;
  --dialogo-titulo-font-family: var(--mlt-sys-font-default);
  --dialogo-titulo-font-size: var(--mlt-sys-font-size-6);
  --dialogo-titulo-font-weight: var(--mlt-sys-font-weight-bold);
  --dialogo-titulo-line-height: var(--mlt-sys-line-height-tight);
  --dialogo-titulo-color: var(--mlt-sys-color-gris-1);
  --dialogo-contenido-min-height: 0;

  // Propiedades
  box-sizing: border-box;
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--dialogo-gap);
  min-height: var(--dialogo-contenido-min-height);
  padding: var(--dialogo-padding);

  &__cabecera {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--dialogo-cabecera-gap);
  }

  &__titulo {
    margin: var(--dialogo-titulo-margin);
    font-family: var(--dialogo-titulo-font-family);
    font-size: var(--dialogo-titulo-font-size);
    font-weight: var(--dialogo-titulo-font-weight);
    line-height: var(--dialogo-titulo-line-height);
    color: var(--dialogo-titulo-color);
    overflow-wrap: anywhere;
  }

  &__contenido {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: var(--dialogo-contenido-min-height);
  }
}
```

## 2.4 Personalizar el contenedor de Material

Contenido de `styles/s02_vendor/material/_dialog.scss`.

```scss
@use '@angular/material' as mat;

html {
  @include mat.dialog-overrides(
    (
      container-shape: var(--mlt-sys-border-radius-4),
      container-color: var(--mlt-sys-color-blanco-9),
      container-elevation-shadow: var(--mlt-sys-box-shadow-5),
    )
  );
}
```

## 2.5 Estructura de carpetas

Árbol de carpetas de los ficheros del marco.

```text
src/
 ├─ app/
 │  └─ shared/
 │     └─ ui/
 │        └─ componentes/
 │           └─ dialogo/ 
 │              ├─ dialogo.ts
 │              ├─ dialogo.html
 │              └─ dialogo.scss
 └─ styles/
    └─ s02_vendor/
       └─ material/
          └─ _dialog.scss
```

## 3.1 Componente dialogo-confirmar

Contenido de `dialogo-confirmar.ts`.

```ts
import { Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogClose } from '@angular/material/dialog';

import { Dialogo } from '../../componentes/dialogo/dialogo';

export interface DatosDialogoConfirmar {
  titulo: string;
  texto: string;
}

// Pregunta antes de una acción que no tiene vuelta atrás. Se abre con DialogoConfirmarService.open(), que
// devuelve true solo si se pulsa el botón de aceptar.
@Component({
  imports: [Dialogo, MatButton, MatDialogClose],
  templateUrl: './dialogo-confirmar.html',
})
export class DialogoConfirmar {
  readonly data = inject<DatosDialogoConfirmar>(MAT_DIALOG_DATA);
}
```

## 3.2 HTML dialogo-confirmar

Contenido de `dialogo-confirmar.html`.

```html
<mlt-dialogo [titulo]="data.titulo">
  <p>{{ data.texto }}</p>
  <div class="l-flex l-flex--justify-content-flex-end l-flex--gap-3">
    <button matButton type="button" [mat-dialog-close]="false">Cancelar</button>
    <button matButton="filled" type="button" [mat-dialog-close]="true">Aceptar</button>
  </div>
</mlt-dialogo>
```

## 3.3 Servicio dialogo-confirmar-service

Contenido de `dialogo-confirmar-service.ts`.

```ts
import { inject, Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';

import { ConfiguracionDialogo } from '../../componentes/dialogo/dialogo';
import { DatosDialogoConfirmar, DialogoConfirmar } from './dialogo-confirmar';

@Injectable({ providedIn: 'root' })
export class DialogoConfirmarService {
  private readonly dialog = inject(MatDialog);

  /** `true` solo si se pulsa el botón de aceptar; Cancelar, la ×, Escape o el fondo dan `false`. */
  async open(configuracion: ConfiguracionDialogo, texto: string): Promise<boolean> {
    const data: DatosDialogoConfirmar = { titulo: configuracion.titulo, texto };
    const referencia = this.dialog.open<DialogoConfirmar, DatosDialogoConfirmar, boolean>(
      DialogoConfirmar,
      {
        data,
        width: configuracion.width ?? '480px',
        maxWidth: configuracion.maxWidth ?? '90vw',
        ariaLabel: configuracion.titulo,
        role: 'alertdialog',
        autoFocus: 'dialog',
      },
    );
    return (await firstValueFrom(referencia.afterClosed())) === true;
  }
}
```

## 3.4 Uso de confirmar desde un componente

Uso del diálogo de confirmación desde un componente.

```ts
private readonly dialogoConfirmarService = inject(DialogoConfirmarService);

async borrar(): Promise<void> {
  const aceptado = await this.dialogoConfirmarService.open({ titulo: 'Borrar producto' },'Se borrará el producto y no se podrá recuperar.',);

  if (aceptado) {
    // Pulsó Aceptar: true
  } else {
    // Pulsó Cancelar, la ×, Escape o el fondo: false
  }
}
```
