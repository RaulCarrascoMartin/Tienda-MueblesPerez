import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MunicipalityCreate } from '../../../../api/generated/model/models';
import { ProvinceMunicipalityForm } from './province-municipality-form';

describe('ProvinceMunicipalityForm', () => {
  let fixture: ComponentFixture<ProvinceMunicipalityForm>;
  let host: HTMLElement;
  let saved: MunicipalityCreate[];

  async function render(mode: 'create' | 'edit'): Promise<void> {
    fixture = TestBed.createComponent(ProvinceMunicipalityForm);
    fixture.componentRef.setInput('mode', mode);
    fixture.componentRef.setInput('province', {
      code: '46',
      name: 'Valencia/València',
      communityCode: '10',
    });
    if (mode === 'edit') {
      fixture.componentRef.setInput('municipality', {
        code: '46001',
        name: 'Ademuz',
        provinceCode: '46',
      });
    }
    saved = [];
    fixture.componentInstance.save.subscribe((municipality) => saved.push(municipality));
    host = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  }

  function find<T extends HTMLElement>(testId: string): T {
    return host.querySelector<T>(`[data-testid="${testId}"]`)!;
  }

  async function type(index: number, value: string): Promise<void> {
    const field = host.querySelectorAll<HTMLInputElement>('input')[index];
    field.value = value;
    field.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  }

  async function submit(): Promise<void> {
    find('save-municipality-button').click();
    await fixture.whenStable();
  }

  it('shows the province and asks for code and name when creating', async () => {
    await render('create');

    expect(find('municipality-province').textContent?.trim()).toBe('46 · Valencia/València');
    expect(host.querySelectorAll('input').length).toBe(2);
    expect(find('save-municipality-button').textContent?.trim()).toBe('Dar de alta el municipio');
  });

  it('starts the code with the province when creating', async () => {
    await render('create');

    expect(host.querySelector<HTMLInputElement>('input')?.value).toBe('46');
  });

  it('requires the code and the name', async () => {
    await render('create');
    await type(0, '');
    await submit();

    expect(host.textContent).toContain('Escribe el código.');
    expect(host.textContent).toContain('Escribe el nombre.');
    expect(saved).toEqual([]);
  });

  it('requires a code of 5 digits that starts with the province', async () => {
    await render('create');
    await type(1, 'Ademuz');

    await type(0, '4600');
    await submit();
    expect(host.textContent).toContain('El código son 5 cifras.');

    await type(0, '12001');
    await submit();
    expect(host.textContent).toContain('El código empieza por 46.');
    expect(saved).toEqual([]);
  });

  it('emits the new municipality', async () => {
    await render('create');
    await type(0, ' 46001 ');
    await type(1, ' Ademuz ');
    await submit();

    expect(saved).toEqual([{ code: '46001', name: 'Ademuz' }]);
  });

  it('lets the code change to another province when editing', async () => {
    await render('edit');

    expect(host.querySelector<HTMLInputElement>('input')?.value).toBe('46001');

    await type(0, '12001');
    await type(1, 'Ademús');
    await submit();
    expect(saved).toEqual([{ code: '12001', name: 'Ademús' }]);
  });

  it('asks to delete when editing', async () => {
    await render('edit');
    const remove = vi.fn();
    fixture.componentInstance.remove.subscribe(remove);

    expect(find('delete-municipality-button').classList).toContain(
      'c-button--importance-secondary',
    );
    expect(find('delete-municipality-button').classList).toContain('c-button--variant-danger');
    find('delete-municipality-button').click();

    expect(remove).toHaveBeenCalled();
  });
});
