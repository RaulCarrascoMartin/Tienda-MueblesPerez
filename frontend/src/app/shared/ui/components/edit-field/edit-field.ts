import { Component, computed, input, model, signal } from '@angular/core';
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

  protected readonly passwordVisible = signal(false);

  protected readonly inputType = computed(() =>
    this.type() !== 'password' ? this.type() : this.passwordVisible() ? 'text' : 'password',
  );

  protected toggleVisibility(): void {
    this.passwordVisible.update((visible) => !visible);
  }
}
