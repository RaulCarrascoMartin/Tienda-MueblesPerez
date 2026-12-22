import { inject, Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';
import { CommunityDialog, CommunityDialogData, CommunityDialogResult } from './community-dialog';

export type { CommunityDialogResult };

export interface CommunityDialogOptions {
  mode: CommunityDialogData['mode'];
  community?: CommunityDialogData['community'];
  width?: string;
  maxWidth?: string;
}

@Injectable({ providedIn: 'root' })
export class CommunityDialogService {
  private readonly dialog = inject(MatDialog);

  async open(options: CommunityDialogOptions): Promise<CommunityDialogResult | undefined> {
    const reference = this.dialog.open(CommunityDialog, {
      data: { mode: options.mode, community: options.community },
      width: options.width ?? 'var(--mp-sys-layout-width-5)',
      maxWidth: options.maxWidth ?? '92vw',
      ariaLabel: options.mode === 'edit' ? 'Editar comunidad' : 'Nueva comunidad',
      autoFocus: 'dialog',
      closeOnNavigation: false,
    });
    return await firstValueFrom(reference.afterClosed());
  }
}
