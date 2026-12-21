import { TestBed } from '@angular/core/testing';
import { ProvinceDelete } from './province-delete';

describe('ProvinceDelete', () => {
  async function render(errorMessages: string[] = []) {
    const fixture = TestBed.createComponent(ProvinceDelete);
    fixture.componentRef.setInput('province', {
      code: '46',
      name: 'Valencia',
      communityCode: '10',
    });
    fixture.componentRef.setInput('communityName', 'Comunitat Valenciana');
    fixture.componentRef.setInput('errorMessages', errorMessages);
    await fixture.whenStable();
    return { fixture, host: fixture.nativeElement as HTMLElement };
  }

  it('shows the province and emits both actions', async () => {
    const { fixture, host } = await render();
    const events: string[] = [];
    fixture.componentInstance.confirm.subscribe(() => events.push('confirm'));
    fixture.componentInstance.cancel.subscribe(() => events.push('cancel'));

    const values = [...host.querySelectorAll('dd')].map((value) => value.textContent);
    expect(values).toEqual(['46', 'Valencia', 'Comunitat Valenciana']);
    expect(host.textContent).toContain('Solo se puede borrar si no tiene municipios.');
    // La confirmación: «Cancelar» secundario y «Borrar» primario en rojo (destructiva).
    const cancelButton = host.querySelector<HTMLButtonElement>('[data-testid="cancel-delete-button"]')!;
    expect(cancelButton.classList).toContain('c-button--importance-secondary');
    const confirmButton = host.querySelector<HTMLButtonElement>('[data-testid="confirm-delete-button"]')!;
    expect(confirmButton.textContent!.trim()).toBe('Borrar');
    expect(confirmButton.classList).toContain('c-button--importance-primary');
    expect(confirmButton.classList).toContain('c-button--variant-danger');
    confirmButton.click();
    cancelButton.click();
    expect(events).toEqual(['confirm', 'cancel']);
  });

  it('shows why it cannot be deleted', async () => {
    const { host } = await render(['Tiene municipios.']);

    expect(host.querySelector('[data-testid="delete-error"]')?.textContent).toContain(
      'Tiene municipios.',
    );
  });
});
