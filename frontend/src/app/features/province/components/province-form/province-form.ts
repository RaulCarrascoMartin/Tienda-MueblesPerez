import { Component, computed, input, linkedSignal, output, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelect, MatSelectModule } from '@angular/material/select';
import { AutonomousCommunity, Province } from '../../../../api/generated/model/models';
import { Button } from '../../../../shared/ui/components/button/button';
import { EditField } from '../../../../shared/ui/components/edit-field/edit-field';
import { Panel } from '../../../../shared/ui/components/panel/panel';
import { StateMessage } from '../../../../shared/ui/components/state-message/state-message';

const NO_ERRORS = { code: '', name: '', communityCode: '' };

// Formulario de una provincia: alta (`create`) o edición (`edit`, con el código fijo).
@Component({
  selector: 'mp-province-form',
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatSelectModule,
    Button,
    EditField,
    Panel,
    StateMessage,
  ],
  templateUrl: './province-form.html',
  styleUrl: './province-form.scss',
})
export class ProvinceForm {
  readonly mode = input.required<'create' | 'edit'>();
  readonly initial = input.required<Province>();
  readonly communities = input.required<AutonomousCommunity[]>();
  readonly saving = input(false);
  readonly errorHeading = input('');
  readonly errorMessages = input<string[]>([]);

  readonly save = output<Province>();
  readonly cancel = output<void>();

  protected readonly code = linkedSignal(() => this.initial().code);
  protected readonly name = linkedSignal(() => this.initial().name);
  protected readonly communityCode = linkedSignal(() => this.initial().communityCode);
  protected readonly errors = signal(NO_ERRORS);

  readonly dirty = computed(
    () =>
      this.code() !== this.initial().code ||
      this.name() !== this.initial().name ||
      this.communityCode() !== this.initial().communityCode,
  );

  protected readonly sortedCommunities = computed(() =>
    [...this.communities()].sort((a, b) => a.name.localeCompare(b.name, 'es')),
  );

  private readonly codeField = viewChild<EditField>('codeField');
  private readonly nameField = viewChild.required<EditField>('nameField');
  private readonly communityField = viewChild.required(MatSelect);

  protected readonly communityErrorMatcher: ErrorStateMatcher = {
    isErrorState: () => !!this.errors().communityCode,
  };

  protected submit(): void {
    const province: Province = {
      code: this.code().trim(),
      name: this.name().trim(),
      communityCode: this.communityCode(),
    };
    const errors = {
      code: this.mode() === 'create' ? codeError(province.code) : '',
      name: province.name ? '' : 'Escribe el nombre.',
      communityCode: province.communityCode ? '' : 'Elige una comunidad autónoma.',
    };
    this.errors.set(errors);

    if (errors.code) {
      this.codeField()?.focus();
    } else if (errors.name) {
      this.nameField().focus();
    } else if (errors.communityCode) {
      this.communityField().focus();
    } else {
      this.save.emit(province);
    }
  }
}

function codeError(code: string): string {
  if (!code) {
    return 'Escribe el código.';
  }
  return /^\d{2}$/.test(code) ? '' : 'El código son 2 cifras.';
}
