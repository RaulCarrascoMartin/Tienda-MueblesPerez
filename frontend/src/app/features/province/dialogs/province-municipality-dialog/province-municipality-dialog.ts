import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { errorMessages } from '../../../../api/api';
import { Municipality, MunicipalityCreate, Province } from '../../../../api/generated/model/models';
import { MunicipalitiesApi } from '../../../../api/municipalities/municipalities-api';
import { Dialog } from '../../../../shared/ui/components/dialog/dialog';
import { ConfirmDialogService } from '../../../../shared/ui/dialogs/confirm-dialog/confirm-dialog-service';
import { ProvinceMunicipalityForm } from '../../components/province-municipality-form/province-municipality-form';

export interface ProvinceMunicipalityDialogData {
  province: Province;
  // Sin municipio, el diálogo da de alta uno nuevo.
  municipality?: Municipality;
}

export type ProvinceMunicipalityDialogResult = 'created' | 'saved' | 'deleted';

export function municipalityDialogHeading(data: ProvinceMunicipalityDialogData): string {
  return data.municipality ? 'Editar municipio' : 'Nuevo municipio';
}

@Component({
  imports: [Dialog, ProvinceMunicipalityForm],
  templateUrl: './province-municipality-dialog.html',
})
export class ProvinceMunicipalityDialog {
  private readonly dialogRef =
    inject<MatDialogRef<ProvinceMunicipalityDialog, ProvinceMunicipalityDialogResult>>(
      MatDialogRef,
    );
  private readonly municipalitiesApi = inject(MunicipalitiesApi);
  private readonly confirmDialog = inject(ConfirmDialogService);

  protected readonly data = inject<ProvinceMunicipalityDialogData>(MAT_DIALOG_DATA);
  protected readonly mode = this.data.municipality ? 'edit' : 'create';
  protected readonly heading = municipalityDialogHeading(this.data);

  protected readonly saving = signal(false);
  protected readonly errorHeading = signal('');
  protected readonly errors = signal<string[]>([]);

  protected save(municipality: MunicipalityCreate): void {
    if (this.mode === 'create') {
      this.run(
        this.municipalitiesApi.createMunicipality(municipality),
        'created',
        'No se ha podido dar de alta el municipio',
        (status) => (status === 409 ? ['Ya existe un municipio con ese código.'] : undefined),
      );
    } else {
      this.run(
        this.municipalitiesApi.updateMunicipality(this.data.municipality!.code, municipality),
        'saved',
        'No se han podido guardar los cambios',
        (status) => (status === 409 ? ['Ya existe un municipio con ese código.'] : undefined),
      );
    }
  }

  // La confirmación es el diálogo genérico (`Promise<boolean>`): solo «Borrar» borra.
  // Si el borrado falla, el error sale aquí, en el diálogo del municipio.
  protected async remove(): Promise<void> {
    const municipality = this.data.municipality!;
    const { code, name } = this.data.province;
    const confirmed = await this.confirmDialog.open({
      title: `¿Borrar ${municipality.name}?`,
      message:
        `Código ${municipality.code} · Provincia ${code} · ${name}. ` +
        'Solo se puede borrar si ninguna dirección lo usa.',
      destructive: true,
    });
    if (!confirmed) {
      return;
    }
    this.run(
      this.municipalitiesApi.deleteMunicipality(municipality.code),
      'deleted',
      'No se puede borrar el municipio',
      (status) => (status === 409 ? ['Hay direcciones que lo usan.'] : undefined),
    );
  }

  protected close(): void {
    this.dialogRef.close();
  }

  private run(
    request: Observable<unknown>,
    result: ProvinceMunicipalityDialogResult,
    errorHeading: string,
    messagesFor: (status: number) => string[] | undefined = () => undefined,
  ): void {
    this.saving.set(true);
    this.errors.set([]);
    request.subscribe({
      next: () => this.dialogRef.close(result),
      error: (error: unknown) => {
        this.saving.set(false);
        this.errorHeading.set(errorHeading);
        const known = error instanceof HttpErrorResponse ? messagesFor(error.status) : undefined;
        this.errors.set(known ?? errorMessages(error));
      },
    });
  }
}
