import { Component, input, model, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelect, MatSelectModule } from '@angular/material/select';

export interface SelectFieldOption {
  value: string;
  label: string;
}

@Component({
  selector: 'mp-select-field',
  imports: [FormsModule, MatFormFieldModule, MatSelectModule],
  templateUrl: './select-field.html',
  styleUrl: './select-field.scss',
})
export class SelectField {
  readonly label = input.required<string>();
  readonly options = input.required<SelectFieldOption[]>();
  readonly value = model('');
  readonly placeholder = input('');
  // Mensaje de error del campo; vacío, el campo es válido. Lo decide quien usa el campo.
  readonly error = input('');

  private readonly select = viewChild.required(MatSelect);

  protected readonly errorStateMatcher: ErrorStateMatcher = {
    isErrorState: () => !!this.error(),
  };

  focus(): void {
    this.select().focus();
  }
}
