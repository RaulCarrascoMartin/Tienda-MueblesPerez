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

  async open(options: ConfirmDialogOptions): Promise<boolean> {
    const { width, maxWidth, ...data } = options;
    const underneath = this.dialog.openDialogs.at(-1);
    underneath?.addPanelClass('c-dialog-under-confirmation');
    try {
      const reference = this.dialog.open(ConfirmDialog, {
        data,
        width: width ?? 'var(--mp-sys-layout-width-5)',
        maxWidth: maxWidth ?? '92vw',
        ariaLabel: data.title,
        autoFocus: 'dialog',
        closeOnNavigation: false,
      });
      return (await firstValueFrom(reference.afterClosed())) === true;
    } finally {
      underneath?.removePanelClass('c-dialog-under-confirmation');
    }
  }
}
