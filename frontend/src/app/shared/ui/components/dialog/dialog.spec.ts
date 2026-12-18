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
  });

  it('hides the close button when it is not closable', async () => {
    const fixture = TestBed.createComponent(Dialog);
    fixture.componentRef.setInput('heading', 'Título');
    fixture.componentRef.setInput('closable', false);
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).querySelector('button')).toBeNull();
  });
});
