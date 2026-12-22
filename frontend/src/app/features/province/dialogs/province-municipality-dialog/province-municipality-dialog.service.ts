import { inject, Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';
import {
  municipalityDialogHeading,
  ProvinceMunicipalityDialog,
  ProvinceMunicipalityDialogData,
  ProvinceMunicipalityDialogResult,
} from './province-municipality-dialog';

export interface ProvinceMunicipalityDialogOptions extends ProvinceMunicipalityDialogData {
  width?: string;
  maxWidth?: string;
}

@Injectable({ providedIn: 'root' })
export class ProvinceMunicipalityDialogService {
  private readonly dialog = inject(MatDialog);

  async open(
    options: ProvinceMunicipalityDialogOptions,
  ): Promise<ProvinceMunicipalityDialogResult | undefined> {
    const { width, maxWidth, ...data } = options;
    const reference = this.dialog.open<
      ProvinceMunicipalityDialog,
      ProvinceMunicipalityDialogData,
      ProvinceMunicipalityDialogResult
    >(ProvinceMunicipalityDialog, {
      data,
      width: width ?? 'var(--mp-sys-layout-width-5)',
      maxWidth: maxWidth ?? '92vw',
      ariaLabel: municipalityDialogHeading(data),
      autoFocus: 'dialog',
    });
    return firstValueFrom(reference.afterClosed());
  }
}
