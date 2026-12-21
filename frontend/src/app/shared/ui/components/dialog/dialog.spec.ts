import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';
import { Dialog } from './dialog';

@Component({
  imports: [Dialog],
  template: `<mp-dialog heading="Título" [closable]="false" />`,
})
class Framed {}

@Component({
  imports: [Dialog],
  template: `<mp-dialog heading="Título" [busy]="busy()" />`,
})
class Busy {
  readonly busy = signal(true);
}

function pressEscape(init: KeyboardEventInit = {}): void {
  document.body.dispatchEvent(
    new KeyboardEvent('keydown', { key: 'Escape', keyCode: 27, bubbles: true, ...init }),
  );
}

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

  describe('opened with MatDialog', () => {
    function open(): { reference: MatDialogRef<Framed>; close: ReturnType<typeof vi.spyOn> } {
      const reference = TestBed.inject(MatDialog).open(Framed);
      return { reference, close: vi.spyOn(reference, 'close') };
    }

    afterEach(() => TestBed.inject(MatDialog).closeAll());

    it('stays open on an outside click', () => {
      const { close } = open();

      document.querySelector<HTMLElement>('.cdk-overlay-backdrop')!.click();

      expect(close).not.toHaveBeenCalled();
    });

    it('closes without a result on Escape', async () => {
      const { reference, close } = open();

      pressEscape();

      expect(close).toHaveBeenCalledOnce();
      expect(await firstValueFrom(reference.afterClosed())).toBeUndefined();
    });

    it('ignores Escape with a modifier key', () => {
      const { close } = open();

      pressEscape({ shiftKey: true });

      expect(close).not.toHaveBeenCalled();
    });

    it('cannot be closed while it is busy', async () => {
      const reference = TestBed.inject(MatDialog).open(Busy);
      const close = vi.spyOn(reference, 'close');
      reference.componentRef!.changeDetectorRef.detectChanges();
      const button = document.querySelector<HTMLButtonElement>('[aria-label="Cerrar"]')!;

      pressEscape();
      button.click();
      expect(button.disabled).toBe(true);
      expect(close).not.toHaveBeenCalled();

      reference.componentInstance.busy.set(false);
      reference.componentRef!.changeDetectorRef.detectChanges();
      pressEscape();
      expect(button.disabled).toBe(false);
      expect(close).toHaveBeenCalledOnce();
    });

    it('closes only the dialog on top on Escape', () => {
      const below = open();
      const above = open();

      pressEscape();

      expect(above.close).toHaveBeenCalledOnce();
      expect(below.close).not.toHaveBeenCalled();
    });
  });
});
