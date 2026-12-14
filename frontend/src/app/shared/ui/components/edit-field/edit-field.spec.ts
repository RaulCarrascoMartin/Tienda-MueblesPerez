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
});
