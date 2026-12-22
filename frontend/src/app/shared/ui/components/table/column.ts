import { Component, input } from '@angular/core';

@Component({
  selector: 'mp-column',
  template: '',
})
export class Column {
  readonly header = input.required<string>();
  readonly field = input.required<string>();
  readonly variant = input<'normal' | 'code' | 'name'>('normal');
}
