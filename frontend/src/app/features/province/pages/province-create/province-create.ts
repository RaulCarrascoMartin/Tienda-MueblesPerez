import { Component, inject, signal, viewChild } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { errorMessages } from '../../../../api/api';
import { AutonomousCommunitiesService } from '../../../../api/autonomous-communities/autonomous-communities.service';
import { Province } from '../../../../api/generated/model/models';
import { ProvincesService } from '../../../../api/provinces/provinces.service';
import { PageHeader } from '../../../../shared/ui/components/page-header/page-header';
import { Resource } from '../../../../shared/ui/components/resource/resource';
import { ConfirmDialogService } from '../../../../shared/ui/dialogs/confirm-dialog/confirm-dialog.service';
import { ProvinceForm } from '../../components/province-form/province-form';
import type { CanLeave } from '../province.routes';

@Component({
  imports: [PageHeader, Resource, ProvinceForm],
  templateUrl: './province-create.html',
  host: { '(window:beforeunload)': 'warnOnUnload($event)' },
})
export class ProvinceCreate implements CanLeave {
  private readonly provincesService = inject(ProvincesService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);
  private readonly confirmDialog = inject(ConfirmDialogService);

  protected readonly communities = inject(AutonomousCommunitiesService).getAutonomousCommunities();
  protected readonly empty: Province = { code: '', name: '', communityCode: '' };
  protected readonly saving = signal(false);
  protected readonly errors = signal<string[]>([]);

  private readonly form = viewChild(ProvinceForm);
  private created = false;

  canLeave(): boolean | Promise<boolean> {
    if (!this.hasChanges()) {
      return true;
    }
    return this.confirmDialog.open({
      title: '¿Salir sin guardar?',
      message: 'Perderás los cambios.',
      destructive: true,
      action: 'Salir sin guardar',
    });
  }

  protected warnOnUnload(event: Event): void {
    if (this.hasChanges()) {
      event.preventDefault();
    }
  }

  protected create(province: Province): void {
    this.saving.set(true);
    this.errors.set([]);
    this.provincesService.createProvince(province).subscribe({
      next: () => {
        this.created = true;
        this.snackBar.open('Provincia dada de alta', undefined, { duration: 4000 });
        this.back();
      },
      error: (error: unknown) => {
        this.saving.set(false);
        this.errors.set(errorMessages(error));
      },
    });
  }

  protected back(): void {
    this.router.navigate(['/provincias']);
  }

  private hasChanges(): boolean {
    return !this.created && (this.form()?.dirty() ?? false);
  }
}
