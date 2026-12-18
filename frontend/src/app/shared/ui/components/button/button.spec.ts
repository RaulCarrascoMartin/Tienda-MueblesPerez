import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Button } from './button';

@Component({
  imports: [Button],
  template: `
    <button
      button
      type="button"
      class="extra"
      [importance]="importance()"
      [variant]="variant()"
      [disabled]="disabled()"
      (click)="countClick()"
    >
      Guardar
    </button>
  `,
})
class ButtonHost {
  readonly importance = signal<'primary' | 'secondary' | 'tertiary'>('primary');
  readonly variant = signal<'normal' | 'alternative' | 'danger'>('normal');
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

  it('is primary and normal by default', async () => {
    const { button } = await setUp();
    expect(button.classList).toContain('c-button');
    expect(button.classList).toContain('c-button--importance-primary');
    expect(button.classList).toContain('c-button--variant-normal');
  });

  it('has the class of each importance', async () => {
    const { fixture, button } = await setUp();

    fixture.componentInstance.importance.set('secondary');
    await fixture.whenStable();
    expect(button.classList).toContain('c-button--importance-secondary');
    expect(button.classList).not.toContain('c-button--importance-primary');

    fixture.componentInstance.importance.set('tertiary');
    await fixture.whenStable();
    expect(button.classList).toContain('c-button--importance-tertiary');
    expect(button.classList).not.toContain('c-button--importance-secondary');
  });

  it('has the class of each variant', async () => {
    const { fixture, button } = await setUp();

    fixture.componentInstance.variant.set('danger');
    await fixture.whenStable();
    expect(button.classList).toContain('c-button--variant-danger');
    expect(button.classList).not.toContain('c-button--variant-normal');

    fixture.componentInstance.variant.set('alternative');
    await fixture.whenStable();
    expect(button.classList).toContain('c-button--variant-alternative');
    expect(button.classList).not.toContain('c-button--variant-danger');
  });

  it('keeps the classes added by the user', async () => {
    const { fixture, button } = await setUp();
    expect(button.classList).toContain('extra');

    fixture.componentInstance.variant.set('danger');
    await fixture.whenStable();

    expect(button.classList).toContain('extra');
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
