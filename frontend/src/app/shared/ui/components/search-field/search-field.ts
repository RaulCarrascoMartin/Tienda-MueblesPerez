import { Component, ElementRef, input, model, viewChild } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'mp-search-field',
  imports: [MatFormFieldModule, MatInputModule, MatIconModule],
  templateUrl: './search-field.html',
  styleUrl: './search-field.scss',
})
export class SearchField {
  // Obligatorio: el campo no tiene etiqueta visible.
  readonly ariaLabel = input.required<string>();
  readonly placeholder = input('');
  readonly value = model('');

  private readonly field = viewChild.required<ElementRef<HTMLInputElement>>('field');

  focus(): void {
    this.field().nativeElement.focus();
  }
}
