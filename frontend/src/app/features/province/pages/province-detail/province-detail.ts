import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, linkedSignal, signal, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';
import { errorMessages } from '../../../../api/api';
import { AutonomousCommunitiesApi } from '../../../../api/autonomous-communities/autonomous-communities-api';
import { Municipality, Province } from '../../../../api/generated/model/models';
import { MunicipalitiesApi } from '../../../../api/municipalities/municipalities-api';
import { ProvincesApi } from '../../../../api/provinces/provinces-api';
import { Button } from '../../../../shared/ui/components/button/button';
import { PageHeader } from '../../../../shared/ui/components/page-header/page-header';
import { Panel } from '../../../../shared/ui/components/panel/panel';
import { PanelFooter, PanelTop } from '../../../../shared/ui/components/panel/panel-areas';
import { Resource } from '../../../../shared/ui/components/resource/resource';
import { normalizeText } from '../../../../shared/ui/components/search-field/normalize-text';
import { SearchField } from '../../../../shared/ui/components/search-field/search-field';
import { StateMessage } from '../../../../shared/ui/components/state-message/state-message';
import { Column } from '../../../../shared/ui/components/table/column';
import { Table } from '../../../../shared/ui/components/table/table';
import { ConfirmDialogService } from '../../../../shared/ui/dialogs/confirm-dialog/confirm-dialog-service';
import { ProvinceDelete } from '../../components/province-delete/province-delete';
import { ProvinceForm } from '../../components/province-form/province-form';
import { ProvinceMunicipalityDialogResult } from '../../dialogs/province-municipality-dialog/province-municipality-dialog';
import { ProvinceMunicipalityDialogService } from '../../dialogs/province-municipality-dialog/province-municipality-dialog-service';
import type { CanLeave } from '../province.routes';

const MUNICIPALITY_MESSAGES: Record<ProvinceMunicipalityDialogResult, string> = {
  created: 'Municipio dado de alta',
  saved: 'Cambios guardados',
  deleted: 'Municipio borrado',
};

@Component({
  imports: [
    MatIconModule,
    Button,
    PageHeader,
    Panel,
    PanelTop,
    PanelFooter,
    Resource,
    SearchField,
    StateMessage,
    Table,
    Column,
    ProvinceDelete,
    ProvinceForm,
  ],
  templateUrl: './province-detail.html',
  host: { '(window:beforeunload)': 'warnOnUnload($event)' },
})
export class ProvinceDetail implements CanLeave {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);
  private readonly confirmDialog = inject(ConfirmDialogService);
  private readonly provincesApi = inject(ProvincesApi);
  private readonly municipalityDialog = inject(ProvinceMunicipalityDialogService);

  private readonly code = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('code') ?? '')),
    { initialValue: '' },
  );
  protected readonly confirmingDelete = this.route.snapshot.data['confirmDelete'] === true;

  protected readonly province = this.provincesApi.getProvince(this.code);
  protected readonly communities = inject(AutonomousCommunitiesApi).getAutonomousCommunities();
  protected readonly municipalities = inject(MunicipalitiesApi).getMunicipalities(this.code);

  // Lo último guardado: el formulario parte de aquí y compara con esto.
  protected readonly current = linkedSignal<Province | undefined>(() =>
    this.province.hasValue() ? this.province.value() : undefined,
  );

  protected readonly notFound = computed(() => {
    const error = this.province.error();
    // Un código que no son 2 cifras da 400: para quien mira, tampoco existe.
    return error instanceof HttpErrorResponse && (error.status === 404 || error.status === 400);
  });

  protected readonly heading = computed(() => this.current()?.name ?? 'Provincia');

  protected readonly communityName = computed(() => {
    const code = this.current()?.communityCode;
    const communities = this.communities.hasValue() ? this.communities.value() : [];
    return communities.find((community) => community.code === code)?.name ?? '';
  });

  protected readonly saving = signal(false);
  protected readonly errors = signal<string[]>([]);
  protected readonly search = signal('');

  protected readonly filtered = computed<Municipality[]>(() => {
    if (!this.municipalities.hasValue()) {
      return [];
    }
    const text = normalizeText(this.search().trim());
    return this.municipalities
      .value()
      .filter(({ code, name }) =>
        [code, name].some((value) => normalizeText(value).includes(text)),
      );
  });

  protected readonly count = computed(() => {
    const count = this.filtered().length;
    return count === 1 ? '1 municipio' : `${count} municipios`;
  });

  private readonly form = viewChild(ProvinceForm);
  private readonly searchField = viewChild.required(SearchField);

  canLeave(): boolean | Promise<boolean> {
    if (!this.hasChanges()) {
      return true;
    }
    return this.confirmDialog.open({
      title: '¿Salir sin guardar?',
      message: 'Perderás los cambios.',
    });
  }

  protected warnOnUnload(event: Event): void {
    if (this.hasChanges()) {
      event.preventDefault();
    }
  }

  protected save({ code, name, communityCode }: Province): void {
    this.saving.set(true);
    this.errors.set([]);
    const previousCode = this.code();
    this.provincesApi.updateProvince(previousCode, { code, name, communityCode }).subscribe({
      next: (province) => {
        this.saving.set(false);
        this.current.set(province);
        this.snackBar.open('Cambios guardados', undefined, { duration: 4000 });
        // Con código nuevo, la dirección antigua ya no existe: se sustituye en el historial.
        if (province.code !== previousCode) {
          this.router.navigate(['/provincias', province.code], { replaceUrl: true });
        }
      },
      error: (error: unknown) => {
        this.saving.set(false);
        this.errors.set(errorMessages(error));
      },
    });
  }

  protected delete(): void {
    this.saving.set(true);
    this.errors.set([]);
    this.provincesApi.deleteProvince(this.code()).subscribe({
      next: () => {
        this.snackBar.open('Provincia borrada', undefined, { duration: 4000 });
        this.goToList();
      },
      error: (error: unknown) => {
        this.saving.set(false);
        this.errors.set(
          error instanceof HttpErrorResponse && error.status === 409
            ? ['Tiene municipios. Borra antes sus municipios.']
            : errorMessages(error),
        );
      },
    });
  }

  protected askDelete(): void {
    this.router.navigate(['/provincias', this.code(), 'borrar']);
  }

  protected goToDetail(): void {
    this.router.navigate(['/provincias', this.code()]);
  }

  protected goToList(): void {
    this.router.navigate(['/provincias']);
  }

  protected async newMunicipality(): Promise<void> {
    const province = this.current();
    if (province) {
      this.afterMunicipalityDialog(await this.municipalityDialog.open({ province }));
    }
  }

  protected async editMunicipality(municipality: Municipality): Promise<void> {
    const province = this.current();
    if (province) {
      this.afterMunicipalityDialog(await this.municipalityDialog.open({ province, municipality }));
    }
  }

  protected clearSearch(): void {
    this.search.set('');
    this.searchField().focus();
  }

  private afterMunicipalityDialog(result: ProvinceMunicipalityDialogResult | undefined): void {
    if (!result) {
      return;
    }
    this.municipalities.reload();
    this.snackBar.open(MUNICIPALITY_MESSAGES[result], undefined, { duration: 4000 });
  }

  private hasChanges(): boolean {
    return this.form()?.dirty() ?? false;
  }
}
