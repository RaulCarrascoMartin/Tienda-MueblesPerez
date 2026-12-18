import { Component, computed, input, ViewEncapsulation } from '@angular/core';

// Componente de atributo: conserva el <button> nativo (type, disabled, title, clic).
// Sin encapsulación porque el propio <button> es el anfitrión (ver diseno.md).
// Dos ejes: la importancia decide la forma y la función decide el color.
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
  // Por debajo de tablet ocupa todo el ancho.
  readonly stretchOnMobile = input(false);

  protected readonly classes = computed(
    () =>
      `c-button c-button--importance-${this.importance()} c-button--variant-${this.variant()}` +
      (this.stretchOnMobile() ? ' c-button--stretch-mobile' : ''),
  );
}
