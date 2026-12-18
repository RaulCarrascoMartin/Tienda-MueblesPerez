import { inject, Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';
import { CommunityDialog, CommunityDialogData, CommunityDialogResult } from './community-dialog';

export type { CommunityDialogResult };

export interface CommunityDialogOptions {
  mode: CommunityDialogData['mode'];
  community?: CommunityDialogData['community'];
}

@Injectable({ providedIn: 'root' })
export class CommunityDialogService {
  private readonly dialog = inject(MatDialog);

  // «created», «updated» o «deleted» solo si se guardó o borró; cerrar de cualquier
  // otra forma (✕, «Cancelar», Escape) no trae resultado.
  async open(options: CommunityDialogOptions): Promise<CommunityDialogResult | undefined> {
    const reference = this.dialog.open(CommunityDialog, {
      data: { mode: options.mode, community: options.community },
      width: 'var(--mp-sys-layout-width-5)',
      maxWidth: '92vw',
      ariaLabel: options.mode === 'edit' ? 'Editar comunidad' : 'Nueva comunidad',
      autoFocus: 'dialog',
      // El botón atrás abre el diálogo al salir: no debe cerrarlo el cambio de URL.
      closeOnNavigation: false,
    });
    return await firstValueFrom(reference.afterClosed());
  }
}
