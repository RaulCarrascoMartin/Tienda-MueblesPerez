import { Component, computed, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AutonomousCommunity } from '../../../../api/generated/model/models';
import { AutonomousCommunitiesApi } from '../../../../api/autonomous-communities/autonomous-communities-api';
import { Button } from '../../../../shared/ui/components/button/button';
import { PageHeader } from '../../../../shared/ui/components/page-header/page-header';
import { Panel } from '../../../../shared/ui/components/panel/panel';
import { PanelFooter } from '../../../../shared/ui/components/panel/panel-areas';
import { Resource } from '../../../../shared/ui/components/resource/resource';
import { StateMessage } from '../../../../shared/ui/components/state-message/state-message';
import { Column } from '../../../../shared/ui/components/table/column';
import { Table } from '../../../../shared/ui/components/table/table';
import {
  CommunityDialogOptions,
  CommunityDialogResult,
  CommunityDialogService,
} from '../../dialogs/community-dialog/community-dialog-service';

@Component({
  imports: [
    MatIconModule,
    Button,
    PageHeader,
    Panel,
    PanelFooter,
    Resource,
    StateMessage,
    Table,
    Column,
  ],
  templateUrl: './community-list.html',
})
export class CommunityList {
  private readonly communitiesApi = inject(AutonomousCommunitiesApi);
  private readonly communityDialogs = inject(CommunityDialogService);
  private readonly snackBar = inject(MatSnackBar);

  protected readonly communities = this.communitiesApi.getAutonomousCommunities();

  // El contrato las da por código; se ordena aquí para no depender del orden remoto.
  // Con el recurso en error, `value()` lanza: solo se lee cuando hay valor.
  protected readonly sorted = computed<AutonomousCommunity[]>(() =>
    this.communities.hasValue()
      ? [...this.communities.value()].sort((a, b) => a.code.localeCompare(b.code, 'es'))
      : [],
  );

  protected readonly count = computed(() => {
    const count = this.sorted().length;
    return count === 1 ? '1 comunidad autónoma' : `${count} comunidades autónomas`;
  });

  protected async create(): Promise<void> {
    await this.openDialog({ mode: 'create' });
  }

  protected async edit(community: AutonomousCommunity): Promise<void> {
    await this.openDialog({ mode: 'edit', community });
  }

  // Al guardar o borrar, el diálogo se cierra, la lista se actualiza y sale un mensaje.
  private async openDialog(options: CommunityDialogOptions): Promise<void> {
    const result = await this.communityDialogs.open(options);
    if (result) {
      this.communities.reload();
      this.snackBar.open(savedMessage(result), undefined, { duration: 4000 });
    }
  }
}

function savedMessage(result: CommunityDialogResult): string {
  if (result === 'created') {
    return 'Comunidad dada de alta';
  }
  return result === 'updated' ? 'Cambios guardados' : 'Comunidad borrada';
}
