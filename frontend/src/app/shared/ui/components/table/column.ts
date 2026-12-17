import { Component, input } from '@angular/core';

// Metadato de columna para mp-table; no pinta nada por sí mismo.
@Component({
  selector: 'mp-column',
  template: '',
})
export class Column {
  readonly header = input.required<string>();
  readonly field = input.required<string>();
  readonly variant = input<'normal' | 'code' | 'name'>('normal');
}
