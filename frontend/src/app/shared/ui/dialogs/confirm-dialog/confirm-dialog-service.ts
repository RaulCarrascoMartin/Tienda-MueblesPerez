import { inject, Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';
import { ConfirmDialog, ConfirmDialogData } from './confirm-dialog';

export interface ConfirmDialogOptions extends ConfirmDialogData {
  width?: string;
  maxWidth?: string;
}

@Injectable({ providedIn: 'root' })
export class ConfirmDialogService {
  private readonly dialog = inject(MatDialog);

  // Solo `true` permite la acción; cerrar de cualquier otra forma es «no».
  async open(options: ConfirmDialogOptions): Promise<boolean> {
    const { width, maxWidth, ...data } = options;
    const reference = this.dialog.open(ConfirmDialog, {
      data,
      width: width ?? 'var(--mp-sys-layout-width-5)',
      maxWidth: maxWidth ?? '92vw',
      ariaLabel: data.title,
      // El botón atrás abre el diálogo al salir: no debe cerrarlo el cambio de URL.
      closeOnNavigation: false,
    });
    return (await firstValueFrom(reference.afterClosed())) === true;
  }
}
