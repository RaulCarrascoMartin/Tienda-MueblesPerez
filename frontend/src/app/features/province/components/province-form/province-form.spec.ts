import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Province } from '../../../../api/generated/model/models';
import { ProvinceForm } from './province-form';

describe('ProvinceForm', () => {
  let fixture: ComponentFixture<ProvinceForm>;
  let host: HTMLElement;
  let saved: Province[];

  async function render(mode: 'create' | 'edit', initial: Province): Promise<void> {
    fixture = TestBed.createComponent(ProvinceForm);
    fixture.componentRef.setInput('mode', mode);
    fixture.componentRef.setInput('initial', initial);
    fixture.componentRef.setInput('communities', [{ code: '10', name: 'Comunitat Valenciana' }]);
    saved = [];
    fixture.componentInstance.save.subscribe((province) => saved.push(province));
    host = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  }

  async function submit(): Promise<void> {
    host.querySelector<HTMLButtonElement>('[data-testid="save-button"]')!.click();
    await fixture.whenStable();
  }

  async function type(index: number, text: string): Promise<void> {
    const input = host.querySelectorAll('input')[index];
    input.value = text;
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  }

  function errors(): string[] {
    return [...host.querySelectorAll('mat-error')].map((error) => error.textContent!.trim());
  }

  it('asks for every field and focuses the first one that fails', async () => {
    await render('create', { code: '', name: '', communityCode: '' });
    await submit();

    expect(errors()).toEqual([
      'Escribe el código.',
      'Escribe el nombre.',
      'Elige una comunidad autónoma.',
    ]);
    expect(document.activeElement).toBe(host.querySelector('input'));
    expect(saved).toEqual([]);
  });

  it('rejects a code that is not two digits and a name made of spaces', async () => {
    await render('create', { code: '', name: '', communityCode: '10' });
    await type(0, 'A');
    await type(1, '   ');
    await submit();

    expect(errors()).toEqual(['El código son 2 cifras.', 'Escribe el nombre.']);
    expect(saved).toEqual([]);
  });

  it('limits the width of the whole panel only when creating', async () => {
    await render('create', { code: '', name: '', communityCode: '' });

    const panel = host.querySelector('mp-panel')!;
    expect(panel.parentElement!.classList).toContain('c-province-form--variant-create');
  });

  it('emits the province without outer spaces', async () => {
    await render('edit', { code: '46', name: 'Valencia', communityCode: '10' });
    expect(fixture.componentInstance.dirty()).toBe(false);

    await type(0, '  València ');
    expect(fixture.componentInstance.dirty()).toBe(true);
    await submit();

    expect(saved).toEqual([{ code: '46', name: 'València', communityCode: '10' }]);
    expect(host.querySelector('[data-testid="province-code"]')?.textContent).toBe('46');
  });
});
