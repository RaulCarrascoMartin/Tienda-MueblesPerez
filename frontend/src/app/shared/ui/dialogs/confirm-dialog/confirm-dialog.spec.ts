import { TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { NEVER } from 'rxjs';
import { ConfirmDialog } from './confirm-dialog';

describe('ConfirmDialog', () => {
  it('shows the title, the message and both buttons', async () => {
    TestBed.configureTestingModule({
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: { title: '¿Salir?', message: 'Perderás todo.' } },
        { provide: MatDialogRef, useValue: { keydownEvents: () => NEVER } },
      ],
    });
    const fixture = TestBed.createComponent(ConfirmDialog);
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('h2')?.textContent).toBe('¿Salir?');
    expect(host.querySelector('p')?.textContent).toBe('Perderás todo.');
    const buttons = [...host.querySelectorAll('button[button]')];
    expect(buttons.map((button) => button.textContent!.trim())).toEqual(['Cancelar', 'Aceptar']);
  });
});
