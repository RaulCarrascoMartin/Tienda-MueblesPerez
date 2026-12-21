import { TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { NEVER } from 'rxjs';
import { ConfirmDialog } from './confirm-dialog';

describe('ConfirmDialog', () => {
  async function render(data: Record<string, unknown>): Promise<HTMLElement> {
    TestBed.configureTestingModule({
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: data },
        { provide: MatDialogRef, useValue: { keydownEvents: () => NEVER } },
      ],
    });
    const fixture = TestBed.createComponent(ConfirmDialog);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  function buttons(host: HTMLElement): HTMLButtonElement[] {
    return [...host.querySelectorAll<HTMLButtonElement>('button[button]')];
  }

  it('shows the title, the message and both buttons', async () => {
    const host = await render({ title: '¿Salir?', message: 'Perderás todo.' });

    expect(host.querySelector('h2')?.textContent).toBe('¿Salir?');
    expect(host.querySelector('p')?.textContent).toBe('Perderás todo.');
    expect(buttons(host).map((button) => button.textContent!.trim())).toEqual([
      'Cancelar',
      'Aceptar',
    ]);
  });

  it('is an alertdialog with its title as the name', async () => {
    const host = await render({ title: '¿Salir?', message: 'Perderás todo.' });

    const frame = host.querySelector('.c-dialog')!;
    expect(frame.getAttribute('role')).toBe('alertdialog');
    expect(frame.getAttribute('aria-label')).toBe('¿Salir?');
  });

  it('confirms a destructive action with Borrar in red and without the close button', async () => {
    const host = await render({
      title: '¿Borrar València?',
      message: 'Solo se puede borrar si ninguna dirección lo usa.',
      destructive: true,
    });

    // Sin ✕: una confirmación destructiva se responde con sus botones.
    expect(host.querySelector('[aria-label="Cerrar"]')).toBeNull();
    expect(buttons(host).map((button) => button.textContent!.trim())).toEqual([
      'Cancelar',
      'Borrar',
    ]);
    const [cancel, confirm] = buttons(host);
    expect(cancel.classList).toContain('c-button--importance-secondary');
    expect(cancel.classList).not.toContain('c-button--variant-danger');
    expect(confirm.classList).toContain('c-button--importance-primary');
    expect(confirm.classList).toContain('c-button--variant-danger');
  });

  it('confirms a destructive action with the text of the action when it is given', async () => {
    const host = await render({
      title: '¿Salir sin guardar?',
      message: 'Perderás los cambios.',
      destructive: true,
      action: 'Salir sin guardar',
    });

    expect(buttons(host).map((button) => button.textContent!.trim())).toEqual([
      'Cancelar',
      'Salir sin guardar',
    ]);
  });
});
