import { Component, computed, input, linkedSignal, output, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { Municipality, MunicipalityCreate, Province } from '../../../../api/generated/model/models';
import { Button } from '../../../../shared/ui/components/button/button';
import { EditField } from '../../../../shared/ui/components/edit-field/edit-field';
import { StateMessage } from '../../../../shared/ui/components/state-message/state-message';

const NO_ERRORS = { code: '', name: '' };

@Component({
  selector: 'mp-province-municipality-form',
  imports: [FormsModule, MatIconModule, Button, EditField, StateMessage],
  templateUrl: './province-municipality-form.html',
  styleUrl: './province-municipality-form.scss',
})
export class ProvinceMunicipalityForm {
  readonly mode = input.required<'create' | 'edit'>();
  readonly province = input.required<Province>();
  readonly municipality = input<Municipality>();
  readonly saving = input(false);
  readonly errorHeading = input('');
  readonly errorMessages = input<string[]>([]);

  readonly save = output<MunicipalityCreate>();
  readonly cancel = output<void>();
  readonly remove = output<void>();

  protected readonly code = linkedSignal(
    () => this.municipality()?.code ?? (this.mode() === 'create' ? this.province().code : ''),
  );
  protected readonly name = linkedSignal(() => this.municipality()?.name ?? '');
  protected readonly errors = signal(NO_ERRORS);

  protected readonly provinceLabel = computed(
    () => `${this.province().code} · ${this.province().name}`,
  );

  private readonly codeField = viewChild.required<EditField>('codeField');
  private readonly nameField = viewChild.required<EditField>('nameField');

  focusFirstField(): void {
    this.codeField().focus();
  }

  protected submit(): void {
    const municipality: MunicipalityCreate = {
      code: this.code().trim(),
      name: this.name().trim(),
    };
    const errors = {
      code: codeError(municipality.code, this.mode() === 'create' ? this.province().code : ''),
      name: municipality.name ? '' : 'Escribe el nombre.',
    };
    this.errors.set(errors);

    if (errors.code) {
      this.codeField().focus();
    } else if (errors.name) {
      this.nameField().focus();
    } else {
      this.save.emit(municipality);
    }
  }
}

function codeError(code: string, provinceCode: string): string {
  if (!code) {
    return 'Escribe el código.';
  }
  if (!/^\d{5}$/.test(code)) {
    return 'El código son 5 cifras.';
  }
  return code.startsWith(provinceCode) ? '' : `El código empieza por ${provinceCode}.`;
}
