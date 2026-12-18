import { TestBed } from '@angular/core/testing';
import { ProvinceDelete } from './province-delete';

describe('ProvinceDelete', () => {
  it('shows the province and emits both actions', async () => {
    const fixture = TestBed.createComponent(ProvinceDelete);
    fixture.componentRef.setInput('province', {
      code: '46',
      name: 'Valencia',
      communityCode: '10',
    });
    fixture.componentRef.setInput('communityName', 'Comunitat Valenciana');
    const events: string[] = [];
    fixture.componentInstance.confirm.subscribe(() => events.push('confirm'));
    fixture.componentInstance.back.subscribe(() => events.push('back'));
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    const values = [...host.querySelectorAll('dd')].map((value) => value.textContent);
    expect(values).toEqual(['46', 'Valencia', 'Comunitat Valenciana']);
    host.querySelector<HTMLButtonElement>('[data-testid="confirm-delete-button"]')!.click();
    host.querySelector<HTMLButtonElement>('[data-testid="back-button"]')!.click();
    expect(events).toEqual(['confirm', 'back']);
  });
});
