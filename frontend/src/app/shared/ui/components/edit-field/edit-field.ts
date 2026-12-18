import { Component, computed, ElementRef, input, model, signal, viewChild } from '@angular/core';
import { ErrorStateMatcher } from '@angular/material/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'mp-edit-field',
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatIconModule, MatButtonModule],
  templateUrl: './edit-field.html',
  styleUrl: './edit-field.scss',
})
export class EditField {
  readonly label = input.required<string>();
  readonly type = input<'text' | 'email' | 'password'>('text');
  readonly value = model('');
  // Mensaje de error del campo; vacío, el campo es válido. Lo decide quien usa el campo.
  readonly error = input('');
  readonly maxlength = input<number>();
  readonly inputmode = input<'text' | 'numeric'>('text');

  private readonly field = viewChild.required<ElementRef<HTMLInputElement>>('field');

  protected readonly errorStateMatcher: ErrorStateMatcher = {
    isErrorState: () => !!this.error(),
  };

  protected readonly passwordVisible = signal(false);

  protected readonly inputType = computed(() =>
    this.type() !== 'password' ? this.type() : this.passwordVisible() ? 'text' : 'password',
  );

  focus(): void {
    this.field().nativeElement.focus();
  }

  protected toggleVisibility(): void {
    this.passwordVisible.update((visible) => !visible);
  }
}
