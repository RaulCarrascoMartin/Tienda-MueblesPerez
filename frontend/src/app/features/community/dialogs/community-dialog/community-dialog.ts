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
import { AutonomousCommunitiesService } from '../../../../api/autonomous-communities/autonomous-communities.service';
import { AutonomousCommunity } from '../../../../api/generated/model/models';
import { Button } from '../../../../shared/ui/components/button/button';
import { Dialog } from '../../../../shared/ui/components/dialog/dialog';
import { EditField } from '../../../../shared/ui/components/edit-field/edit-field';
import { StateMessage } from '../../../../shared/ui/components/state-message/state-message';

export interface CommunityDialogData {
  mode: 'create' | 'edit';
  community?: AutonomousCommunity;
}

export type CommunityDialogResult = 'created' | 'updated' | 'deleted';

const NO_ERRORS = { code: '', name: '' };

@Component({
  imports: [FormsModule, MatIconModule, Button, Dialog, EditField, StateMessage],
  templateUrl: './community-dialog.html',
  host: { class: 'c-community-dialog' },
})
export class CommunityDialog {
  private readonly communitiesService = inject(AutonomousCommunitiesService);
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

  private confirmResolve: ((value: boolean) => void) | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.confirmResolve?.(false));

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
    this.codeField()?.focus();
  }

  protected save(): void {
    const community: AutonomousCommunity = {
      code: this.code().trim(),
      name: this.name().trim(),
    };
    const errors = {
      code: codeError(community.code),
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
      ? this.communitiesService.updateAutonomousCommunity(this.community.code, community)
      : this.communitiesService.createAutonomousCommunity(community);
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

  protected close(): void {
    this.reference.close();
  }

  protected delete(): void {
    this.saving.set(true);
    this.deleteErrors.set([]);
    this.communitiesService.deleteAutonomousCommunity(this.community.code).subscribe({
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
