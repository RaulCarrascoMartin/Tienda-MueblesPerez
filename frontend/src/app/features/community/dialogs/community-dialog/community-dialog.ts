import {
  Component,
  DestroyRef,
  ElementRef,
  afterRenderEffect,
  computed,
  inject,
  linkedSignal,
  signal,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { errorMessages } from '../../../../api/api';
import { AutonomousCommunitiesApi } from '../../../../api/autonomous-communities/autonomous-communities-api';
import { AutonomousCommunity } from '../../../../api/generated/model/models';
import { Button } from '../../../../shared/ui/components/button/button';
import { Dialog } from '../../../../shared/ui/components/dialog/dialog';
import { EditField } from '../../../../shared/ui/components/edit-field/edit-field';
import { StateMessage } from '../../../../shared/ui/components/state-message/state-message';

export interface CommunityDialogData {
  mode: 'create' | 'edit';
  community?: AutonomousCommunity;
}

// Qué ha pasado dentro del diálogo: solo se cierra con resultado cuando se ha
// guardado o borrado; ✕, «Cancelar» y Escape cierran sin resultado.
export type CommunityDialogResult = 'created' | 'updated' | 'deleted';

const NO_ERRORS = { code: '', name: '' };

// Alta, edición y borrado de una comunidad sobre su listado. El borrado no abre
// otro diálogo: sustituye el contenido de este (dialogos-ine.md), porque el error
// se enseña dentro y «Cancelar» vuelve a la edición. La confirmación vive en el
// propio diálogo y devuelve Promise<boolean>, como pide diseno.md.
@Component({
  imports: [FormsModule, MatIconModule, Button, Dialog, EditField, StateMessage],
  templateUrl: './community-dialog.html',
  host: { class: 'c-community-dialog' },
})
export class CommunityDialog {
  private readonly communitiesApi = inject(AutonomousCommunitiesApi);
  private readonly reference = inject<MatDialogRef<CommunityDialog, CommunityDialogResult>>(
    MatDialogRef,
  );
  protected readonly data = inject<CommunityDialogData>(MAT_DIALOG_DATA);

  protected readonly editing = this.data.mode === 'edit';
  protected readonly community: AutonomousCommunity = this.data.community ?? { code: '', name: '' };

  protected readonly heading = computed(() => {
    if (this.confirming()) {
      return `¿Borrar ${this.community.name}?`;
    }
    return this.editing ? 'Editar comunidad' : 'Nueva comunidad';
  });

  protected readonly confirming = signal(false);
  protected readonly code = linkedSignal(() => this.community.code);
  protected readonly name = linkedSignal(() => this.community.name);
  protected readonly errors = signal(NO_ERRORS);
  protected readonly saveErrors = signal<string[]>([]);
  protected readonly deleteErrors = signal<string[]>([]);
  protected readonly saving = signal(false);

  private readonly codeField = viewChild<EditField>('codeField');
  private readonly nameField = viewChild<EditField>('nameField');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  // Resolución de la confirmación de borrado: «Aceptar» da true; «Cancelar», ✕,
  // Escape o cerrar el diálogo dan false.
  private confirmResolve: ((value: boolean) => void) | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.confirmResolve?.(false));

    // El foco va al primer campo al abrir; en el borrado, a «Cancelar» (dialogos-ine.md).
    // El botón de «Cancelar» se busca en el DOM: su rama se crea al cambiar de estado y
    // el viewChild se queda con un ElementRef sin nodo. Tras abrir, el autoFocus «dialog»
    // del servicio deja el foco en el marco: se vuelve a poner en el primer campo.
    afterRenderEffect({
      write: () => {
        if (this.confirming()) {
          this.host.nativeElement
            .querySelector<HTMLButtonElement>('.c-community-dialog__actions--variant-confirm button')
            ?.focus();
        } else {
          this.focusFirstField();
        }
      },
    });
    this.reference.afterOpened().subscribe(() => {
      if (!this.confirming()) {
        this.focusFirstField();
      }
    });
  }

  private focusFirstField(): void {
    (this.codeField() ?? this.nameField())?.focus();
  }

  protected save(): void {
    const community: AutonomousCommunity = {
      code: this.code().trim(),
      name: this.name().trim(),
    };
    const errors = {
      code: this.editing ? '' : codeError(community.code),
      name: community.name ? '' : 'Escribe el nombre.',
    };
    this.errors.set(errors);

    if (errors.code) {
      this.codeField()?.focus();
      return;
    }
    if (errors.name) {
      this.nameField()?.focus();
      return;
    }

    this.saving.set(true);
    this.saveErrors.set([]);
    const request = this.editing
      ? this.communitiesApi.updateAutonomousCommunity(this.community.code, {
          name: community.name,
        })
      : this.communitiesApi.createAutonomousCommunity(community);
    request.subscribe({
      next: () => this.reference.close(this.editing ? 'updated' : 'created'),
      error: (error: unknown) => {
        this.saving.set(false);
        this.saveErrors.set(errorMessages(error));
      },
    });
  }

  protected async askDelete(): Promise<void> {
    if (await this.confirmDelete()) {
      this.delete();
    }
  }

  // La confirmación vive en este mismo diálogo (dialogos-ine.md: el borrado
  // sustituye el contenido y «Cancelar» vuelve a la edición) y devuelve
  // Promise<boolean>, como pide diseno.md: solo «Aceptar» borra.
  private confirmDelete(): Promise<boolean> {
    this.confirming.set(true);
    return new Promise<boolean>((resolve) => {
      this.confirmResolve = resolve;
    });
  }

  protected cancelDelete(): void {
    this.confirming.set(false);
    this.deleteErrors.set([]);
    this.confirmResolve?.(false);
  }

  protected acceptDelete(): void {
    this.confirmResolve?.(true);
  }

  // «Cancelar» del alta: cierra sin guardar, sin resultado.
  protected close(): void {
    this.reference.close();
  }

  protected delete(): void {
    this.saving.set(true);
    this.deleteErrors.set([]);
    this.communitiesApi.deleteAutonomousCommunity(this.community.code).subscribe({
      next: () => this.reference.close('deleted'),
      error: (error: unknown) => {
        this.saving.set(false);
        this.deleteErrors.set(errorMessages(error));
      },
    });
  }
}

function codeError(code: string): string {
  if (!code) {
    return 'Escribe el código.';
  }
  return /^\d{2}$/.test(code) ? '' : 'El código son 2 cifras.';
}
