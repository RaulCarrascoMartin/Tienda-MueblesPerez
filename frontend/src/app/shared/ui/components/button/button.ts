import { Component, computed, input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'button[button]',
  templateUrl: './button.html',
  styleUrl: './button.scss',
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class]': 'classes()',
  },
})
export class Button {
  readonly importance = input<'primary' | 'secondary' | 'tertiary'>('primary');
  readonly variant = input<'normal' | 'alternative' | 'danger'>('normal');
  readonly stretchOnMobile = input(false);

  protected readonly classes = computed(
    () =>
      `c-button c-button--importance-${this.importance()} c-button--variant-${this.variant()}` +
      (this.stretchOnMobile() ? ' c-button--stretch-mobile' : ''),
  );
}
