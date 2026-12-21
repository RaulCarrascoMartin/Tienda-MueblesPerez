import { Component, ElementRef, input, output, viewChild } from '@angular/core';
import { Province } from '../../../../api/generated/model/models';
import { Button } from '../../../../shared/ui/components/button/button';
import { StateMessage } from '../../../../shared/ui/components/state-message/state-message';

// Datos de la provincia, aviso y botones para confirmar su borrado, dentro del diálogo.
@Component({
  selector: 'mp-province-delete',
  imports: [Button, StateMessage],
  templateUrl: './province-delete.html',
  styleUrl: './province-delete.scss',
})
export class ProvinceDelete {
  readonly province = input.required<Province>();
  readonly communityName = input.required<string>();
  readonly deleting = input(false);
  readonly errorMessages = input<string[]>([]);

  readonly confirm = output<void>();
  readonly cancel = output<void>();

  private readonly cancelButton = viewChild.required('cancelButton', {
    read: ElementRef<HTMLButtonElement>,
  });

  // El foco va a «Cancelar», la opción que no borra nada.
  focus(): void {
    this.cancelButton().nativeElement.focus();
  }
}
