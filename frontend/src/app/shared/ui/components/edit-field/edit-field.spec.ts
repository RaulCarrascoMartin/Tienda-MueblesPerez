import { TestBed } from '@angular/core/testing';
import { EditField } from './edit-field';

describe('EditField', () => {
  it('toggles the password visibility', async () => {
    const fixture = TestBed.createComponent(EditField);
    fixture.componentRef.setInput('label', 'Contraseña');
    fixture.componentRef.setInput('type', 'password');
    await fixture.whenStable();
    fixture.detectChanges();

    const component = fixture.componentInstance;
    expect(component['inputType']()).toBe('password');

    const host = fixture.nativeElement as HTMLElement;
    host.querySelector<HTMLButtonElement>('button')?.click();
    fixture.detectChanges();

    expect(component['inputType']()).toBe('text');
  });

  it('shows its error and takes the focus', async () => {
    const fixture = TestBed.createComponent(EditField);
    fixture.componentRef.setInput('label', 'Nombre');
    fixture.componentRef.setInput('error', 'Escribe el nombre.');
    await fixture.whenStable();

    fixture.componentInstance.focus();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('mat-error')?.textContent).toBe('Escribe el nombre.');
    expect(document.activeElement).toBe(host.querySelector('input'));
  });
});
