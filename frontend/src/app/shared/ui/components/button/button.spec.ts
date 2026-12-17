import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Button } from './button';

@Component({
  imports: [Button],
  template: `
    <button
      button
      type="button"
      [variant]="variant()"
      [disabled]="disabled()"
      (click)="countClick()"
    >
      Guardar
    </button>
  `,
})
class ButtonHost {
  readonly variant = signal<'primary' | 'secondary'>('primary');
  readonly disabled = signal(false);
  clicks = 0;

  countClick(): void {
    this.clicks++;
  }
}

describe('Button', () => {
  async function setUp() {
    const fixture = TestBed.createComponent(ButtonHost);
    await fixture.whenStable();
    const button = (fixture.nativeElement as HTMLElement).querySelector('button')!;
    return { fixture, button };
  }

  it('has the class of each variant', async () => {
    const { fixture, button } = await setUp();
    expect(button.classList).toContain('c-button');
    expect(button.classList).toContain('c-button--variant-primary');

    fixture.componentInstance.variant.set('secondary');
    await fixture.whenStable();

    expect(button.classList).toContain('c-button--variant-secondary');
    expect(button.classList).not.toContain('c-button--variant-primary');
  });

  it('emits the click only when it is enabled', async () => {
    const { fixture, button } = await setUp();
    button.click();
    expect(fixture.componentInstance.clicks).toBe(1);

    fixture.componentInstance.disabled.set(true);
    await fixture.whenStable();
    button.click();

    expect(fixture.componentInstance.clicks).toBe(1);
  });
});
