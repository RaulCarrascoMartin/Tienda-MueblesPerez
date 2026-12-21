import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal, viewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { errorMessages } from '../../../../api/api';
import { Province } from '../../../../api/generated/model/models';
import { ProvincesApi } from '../../../../api/provinces/provinces-api';
import { Dialog } from '../../../../shared/ui/components/dialog/dialog';
import { ProvinceDelete } from '../../components/province-delete/province-delete';

export interface ProvinceDeleteDialogData {
  province: Province;
  communityName: string;
}

export function provinceDeleteDialogHeading({ province }: ProvinceDeleteDialogData): string {
  return `¿Borrar ${province.name}?`;
}

// Confirma y borra. No usa el diálogo genérico porque, si el borrado falla, el
// motivo tiene que verse aquí, sin cerrar. Mientras borra no se puede cerrar: la página
// no se enteraría de que la provincia ya no existe.
@Component({
  imports: [Dialog, ProvinceDelete],
  templateUrl: './province-delete-dialog.html',
})
export class ProvinceDeleteDialog {
  private readonly dialogRef = inject<MatDialogRef<ProvinceDeleteDialog, boolean>>(MatDialogRef);
  private readonly provincesApi = inject(ProvincesApi);

  protected readonly data = inject<ProvinceDeleteDialogData>(MAT_DIALOG_DATA);
  protected readonly heading = provinceDeleteDialogHeading(this.data);

  protected readonly deleting = signal(false);
  protected readonly errors = signal<string[]>([]);

  private readonly content = viewChild.required(ProvinceDelete);

  constructor() {
    this.dialogRef.afterOpened().subscribe(() => this.content().focus());
  }

  protected delete(): void {
    this.deleting.set(true);
    this.errors.set([]);
    this.provincesApi.deleteProvince(this.data.province.code).subscribe({
      next: () => this.dialogRef.close(true),
      error: (error: unknown) => {
        this.deleting.set(false);
        this.errors.set(
          error instanceof HttpErrorResponse && error.status === 409
            ? ['Tiene municipios. Borra antes sus municipios.']
            : errorMessages(error),
        );
      },
    });
  }

  protected close(): void {
    this.dialogRef.close(false);
  }
}
