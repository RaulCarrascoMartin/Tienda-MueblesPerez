import { TestBed } from '@angular/core/testing';
import { Dialog } from './dialog';

describe('Dialog', () => {
  it('shows the title and a close button with a name', async () => {
    const fixture = TestBed.createComponent(Dialog);
    fixture.componentRef.setInput('heading', 'Título');
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('h2')?.textContent).toBe('Título');
    expect(host.querySelector('button')?.getAttribute('aria-label')).toBe('Cerrar');
    // Sin rol ni nombre propios: los pone el contenedor de MatDialog.
    expect(host.querySelector('.c-dialog')?.getAttribute('role')).toBeNull();
    expect(host.querySelector('.c-dialog')?.getAttribute('aria-label')).toBeNull();
  });

  it('sets the role and the label of the frame when they are given', async () => {
    const fixture = TestBed.createComponent(Dialog);
    fixture.componentRef.setInput('heading', '¿Borrar Comunitat Valenciana?');
    fixture.componentRef.setInput('role', 'alertdialog');
    fixture.componentRef.setInput('ariaLabel', '¿Borrar Comunitat Valenciana?');
    await fixture.whenStable();

    const frame = (fixture.nativeElement as HTMLElement).querySelector('.c-dialog')!;
    expect(frame.getAttribute('role')).toBe('alertdialog');
    expect(frame.getAttribute('aria-label')).toBe('¿Borrar Comunitat Valenciana?');
  });

  it('hides the close button when it is not closable', async () => {
    const fixture = TestBed.createComponent(Dialog);
    fixture.componentRef.setInput('heading', 'Título');
    fixture.componentRef.setInput('closable', false);
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).querySelector('button')).toBeNull();
  });
});
