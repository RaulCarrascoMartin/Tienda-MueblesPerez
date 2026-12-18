import { Component, input, ViewEncapsulation } from '@angular/core';

// Componente de atributo: conserva el <button> nativo (type, disabled, title, clic).
// Sin encapsulación porque el propio <button> es el anfitrión (ver diseno.md).
@Component({
  selector: 'button[button]',
  templateUrl: './button.html',
  styleUrl: './button.scss',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'c-button',
    '[class.c-button--variant-primary]': "variant() === 'primary'",
    '[class.c-button--variant-secondary]': "variant() === 'secondary'",
    '[class.c-button--stretch-mobile]': 'stretchOnMobile()',
  },
})
export class Button {
  readonly variant = input<'primary' | 'secondary'>('primary');
  // Por debajo de tablet ocupa todo el ancho.
  readonly stretchOnMobile = input(false);
}
