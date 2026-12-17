import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { StateMessage } from './state-message';

@Component({
  imports: [StateMessage],
  template: `
    <mp-state-message variant="empty" icon="search_off" testId="state-no-results">
      Nada coincide con «<strong>silla</strong>».
      <button type="button">Borrar</button>
    </mp-state-message>
  `,
})
class StateMessageHost {}

describe('StateMessage', () => {
  async function render(inputs: Record<string, unknown>): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(StateMessage);
    Object.entries(inputs).forEach(([name, value]) => fixture.componentRef.setInput(name, value));
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('renders a spinner and the message while loading', async () => {
    const host = await render({ variant: 'loading', messages: ['Cargando…'] });

    const state = host.querySelector('[data-testid="state-loading"]')!;
    expect(state.getAttribute('role')).toBe('status');
    expect(state.querySelector('mat-progress-spinner')).not.toBeNull();
    expect(state.querySelector('mat-icon')).toBeNull();
    expect(state.textContent).toContain('Cargando…');
  });

  it('renders an alert with its icon, its heading and every message on error', async () => {
    const host = await render({
      variant: 'error',
      heading: 'No se ha podido cargar',
      messages: ['Primer mensaje', 'Segundo mensaje'],
    });

    const state = host.querySelector('[data-testid="state-error"]')!;
    expect(state.getAttribute('role')).toBe('alert');
    expect(state.classList).toContain('c-state-message--variant-error');
    expect(state.querySelector('mat-icon')?.getAttribute('aria-hidden')).toBe('true');
    expect(state.querySelector('mat-icon')?.textContent).toBe('error');
    expect(state.querySelector('.c-state-message__heading')?.textContent).toBe(
      'No se ha podido cargar',
    );
    const messages = [...state.querySelectorAll('.c-state-message__message:not(:empty)')];
    expect(messages.map((message) => message.textContent)).toEqual([
      'Primer mensaje',
      'Segundo mensaje',
    ]);
  });

  it('renders the icon and no heading when empty', async () => {
    const host = await render({
      variant: 'empty',
      icon: 'location_off',
      messages: ['No hay nada'],
    });

    const state = host.querySelector('[data-testid="state-empty"]')!;
    expect(state.getAttribute('role')).toBe('status');
    expect(state.querySelector('mat-icon')?.textContent).toBe('location_off');
    expect(state.querySelector('.c-state-message__heading')).toBeNull();
  });

  it('projects a formatted message and the button, with another test id', async () => {
    const fixture = TestBed.createComponent(StateMessageHost);
    await fixture.whenStable();

    const state = (fixture.nativeElement as HTMLElement).querySelector(
      '[data-testid="state-no-results"]',
    )!;
    expect(state.querySelector('.c-state-message__message strong')?.textContent).toBe('silla');
    expect(state.querySelector('.c-state-message__message button')).toBeNull();
    expect(state.querySelector('button')?.textContent).toBe('Borrar');
  });
});
