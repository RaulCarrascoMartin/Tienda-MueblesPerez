# Ejemplos de código: Angular, diálogos

Vuelve al tema: [Tema 13: Angular, diálogos](../dialogos.md).

El código está adaptado al proyecto: nombres en inglés, prefijo `mp-` y tokens `--mp-sys-*`. Los textos que ve el usuario siguen en español.

## 1.1 HTML del diálogo de mensaje

Contenido de `message-dialog.html`.

```html
<mp-dialog [title]="data.title">
  <p>{{ data.text }}</p>
</mp-dialog>
```

## 1.2 Componente de contenido message-dialog

Contenido de `message-dialog.ts`.

```ts
import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

import { Dialog } from '../../components/dialog/dialog';

export interface MessageDialogData {
  title: string;
  text: string;
}

// Shows a text in a dialog. Opened with MessageDialogService.open().
@Component({
  imports: [Dialog],
  templateUrl: './message-dialog.html',
})
export class MessageDialog {
  readonly data = inject<MessageDialogData>(MAT_DIALOG_DATA);
}
```

## 1.3 Servicio message-dialog-service

Contenido de `message-dialog-service.ts`.

```ts
import { inject, Injectable } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';

import { DialogConfig } from '../../components/dialog/dialog';
import { MessageDialog, MessageDialogData } from './message-dialog';

@Injectable({ providedIn: 'root' })
export class MessageDialogService {
  private readonly dialog = inject(MatDialog);

  open(config: DialogConfig, text: string): MatDialogRef<MessageDialog> {
    const data: MessageDialogData = { title: config.title, text };
    return this.dialog.open(MessageDialog, {
      data,
      width: config.width ?? '480px',
      maxWidth: config.maxWidth ?? '90vw',
      ariaLabel: config.title,
      autoFocus: 'dialog',
    });
  }
}
```

## 1.4 Llamar al diálogo desde TS

Uso del servicio desde una página o componente.

```ts
private readonly messageDialogService = inject(MessageDialogService);

save(): void {
  this.messageDialogService.open({ title: 'Producto guardado' }, 'El producto se ha guardado correctamente.');
}
```

## 2.1 Fichero dialog.ts

Contenido de `dialog.ts`.

```ts
import { Component, input, ViewEncapsulation } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatDialogClose } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';

export interface DialogConfig {
  title: string;
  width?: string;
  maxWidth?: string;
}

@Component({
  selector: 'mp-dialog',
  imports: [MatDialogClose, MatIcon, MatIconButton],
  templateUrl: './dialog.html',
  styleUrl: './dialog.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'c-dialog' },
})
export class Dialog {
  readonly title = input.required<string>();
}
```

## 2.2 Fichero dialog.html

Contenido de `dialog.html`.

```html
<header class="c-dialog__header">
  <h2 class="c-dialog__title">{{ title() }}</h2>
  <button matIconButton type="button" mat-dialog-close aria-label="Cerrar">
    <mat-icon>close</mat-icon>
  </button>
</header>
<div class="c-dialog__content"><ng-content /></div>
```

## 2.3 Fichero dialog.scss

Contenido de `dialog.scss`.

```scss
.c-dialog {
  // Design tokens
  --dialog-padding: var(--mp-sys-padding-5);
  --dialog-gap: var(--mp-sys-margin-4);
  --dialog-header-gap: var(--mp-sys-margin-3);
  --dialog-title-margin: 0;
  --dialog-title-font-family: var(--mp-sys-font-default);
  --dialog-title-font-size: var(--mp-sys-font-size-6);
  --dialog-title-font-weight: var(--mp-sys-font-weight-bold);
  --dialog-title-line-height: var(--mp-sys-line-height-tight);
  --dialog-title-color: var(--mp-sys-color-gray-1);
  --dialog-content-min-height: 0;

  // Properties
  box-sizing: border-box;
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--dialog-gap);
  min-height: var(--dialog-content-min-height);
  padding: var(--dialog-padding);

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--dialog-header-gap);
  }

  &__title {
    margin: var(--dialog-title-margin);
    font-family: var(--dialog-title-font-family);
    font-size: var(--dialog-title-font-size);
    font-weight: var(--dialog-title-font-weight);
    line-height: var(--dialog-title-line-height);
    color: var(--dialog-title-color);
    overflow-wrap: anywhere;
  }

  &__content {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: var(--dialog-content-min-height);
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
      container-shape: var(--mp-sys-border-radius-4),
      container-color: var(--mp-sys-color-white-9),
      container-elevation-shadow: var(--mp-sys-box-shadow-5),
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
 │        └─ components/
 │           └─ dialog/
 │              ├─ dialog.ts
 │              ├─ dialog.html
 │              └─ dialog.scss
 └─ styles/
    └─ s02_vendor/
       └─ material/
          └─ _dialog.scss
```

## 3.1 Componente confirm-dialog

Contenido de `confirm-dialog.ts`.

```ts
import { Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogClose } from '@angular/material/dialog';

import { Dialog } from '../../components/dialog/dialog';

export interface ConfirmDialogData {
  title: string;
  text: string;
}

// Asks before an action that cannot be undone. Opened with ConfirmDialogService.open(), which
// returns true only if the accept button is pressed.
@Component({
  imports: [Dialog, MatButton, MatDialogClose],
  templateUrl: './confirm-dialog.html',
})
export class ConfirmDialog {
  readonly data = inject<ConfirmDialogData>(MAT_DIALOG_DATA);
}
```

## 3.2 HTML confirm-dialog

Contenido de `confirm-dialog.html`.

```html
<mp-dialog [title]="data.title">
  <p>{{ data.text }}</p>
  <div class="l-flex l-flex--justify-content-flex-end l-flex--gap-3">
    <button matButton type="button" [mat-dialog-close]="false">Cancelar</button>
    <button matButton="filled" type="button" [mat-dialog-close]="true">Aceptar</button>
  </div>
</mp-dialog>
```

## 3.3 Servicio confirm-dialog-service

Contenido de `confirm-dialog-service.ts`.

```ts
import { inject, Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';

import { DialogConfig } from '../../components/dialog/dialog';
import { ConfirmDialog, ConfirmDialogData } from './confirm-dialog';

@Injectable({ providedIn: 'root' })
export class ConfirmDialogService {
  private readonly dialog = inject(MatDialog);

  /** `true` only if the accept button is pressed; Cancel, the ×, Escape or the backdrop give `false`. */
  async open(config: DialogConfig, text: string): Promise<boolean> {
    const data: ConfirmDialogData = { title: config.title, text };
    const dialogRef = this.dialog.open<ConfirmDialog, ConfirmDialogData, boolean>(
      ConfirmDialog,
      {
        data,
        width: config.width ?? '480px',
        maxWidth: config.maxWidth ?? '90vw',
        ariaLabel: config.title,
        role: 'alertdialog',
        autoFocus: 'dialog',
      },
    );
    return (await firstValueFrom(dialogRef.afterClosed())) === true;
  }
}
```

## 3.4 Uso de confirmar desde un componente

Uso del diálogo de confirmación desde un componente.

```ts
private readonly confirmDialogService = inject(ConfirmDialogService);

async delete(): Promise<void> {
  const accepted = await this.confirmDialogService.open({ title: 'Borrar producto' }, 'Se borrará el producto y no se podrá recuperar.');

  if (accepted) {
    // Accept pressed: true
  } else {
    // Cancel, the ×, Escape or the backdrop: false
  }
}
```
