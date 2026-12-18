import { Component, input, output } from '@angular/core';
import { Province } from '../../../../api/generated/model/models';
import { Button } from '../../../../shared/ui/components/button/button';
import { Panel } from '../../../../shared/ui/components/panel/panel';
import { StateMessage } from '../../../../shared/ui/components/state-message/state-message';

// Confirmación del borrado, dentro de la pantalla de la provincia.
@Component({
  selector: 'mp-province-delete',
  imports: [Button, Panel, StateMessage],
  templateUrl: './province-delete.html',
  styleUrl: './province-delete.scss',
})
export class ProvinceDelete {
  readonly province = input.required<Province>();
  readonly communityName = input.required<string>();
  readonly deleting = input(false);
  readonly errorMessages = input<string[]>([]);

  readonly confirm = output<void>();
  readonly back = output<void>();
}
