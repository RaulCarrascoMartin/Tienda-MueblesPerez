import { Component, ElementRef, input, output, viewChild } from '@angular/core';
import { Province } from '../../../../api/generated/model/models';
import { Button } from '../../../../shared/ui/components/button/button';
import { StateMessage } from '../../../../shared/ui/components/state-message/state-message';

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

  focus(): void {
    this.cancelButton().nativeElement.focus();
  }
}
