import { inject, Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';
import {
  ProvinceDeleteDialog,
  ProvinceDeleteDialogData,
  provinceDeleteDialogHeading,
} from './province-delete-dialog';

export interface ProvinceDeleteDialogOptions extends ProvinceDeleteDialogData {
  width?: string;
  maxWidth?: string;
}

@Injectable({ providedIn: 'root' })
export class ProvinceDeleteDialogService {
  private readonly dialog = inject(MatDialog);

  // `true` solo si la provincia se ha borrado; cerrar de cualquier otra forma es «no».
  async open(options: ProvinceDeleteDialogOptions): Promise<boolean> {
    const { width, maxWidth, ...data } = options;
    const reference = this.dialog.open<ProvinceDeleteDialog, ProvinceDeleteDialogData, boolean>(
      ProvinceDeleteDialog,
      {
        data,
        width: width ?? 'var(--mp-sys-layout-width-5)',
        maxWidth: maxWidth ?? '92vw',
        role: 'alertdialog',
        ariaLabel: provinceDeleteDialogHeading(data),
        autoFocus: 'dialog',
      },
    );
    return (await firstValueFrom(reference.afterClosed())) === true;
  }
}
