import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { ERROR_MESSAGES } from '../../../../shared/ui/components/resource/error-messages';
import { ConfirmDialogService } from '../../../../shared/ui/dialogs/confirm-dialog/confirm-dialog-service';
import { ProvinceCreate } from './province-create';

describe('ProvinceCreate', () => {
  let fixture: ComponentFixture<ProvinceCreate>;
  let host: HTMLElement;
  let httpTesting: HttpTestingController;
  const confirm = vi.fn().mockResolvedValue(false);

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: ERROR_MESSAGES, useValue: () => ['Sin conexión'] },
        { provide: ConfirmDialogService, useValue: { open: confirm } },
      ],
    });
    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ProvinceCreate);
    host = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
    httpTesting
      .expectOne('/api/autonomous-communities')
      .flush([{ code: '10', name: 'Comunitat Valenciana' }]);
    await fixture.whenStable();
  });

  afterEach(() => httpTesting.verify());

  async function type(index: number, text: string): Promise<void> {
    const input = host.querySelectorAll('input')[index];
    input.value = text;
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  }

  it('can be left without changes and asks when there are some', async () => {
    expect(fixture.componentInstance.canLeave()).toBe(true);

    await type(0, '99');

    expect(await fixture.componentInstance.canLeave()).toBe(false);
    expect(confirm).toHaveBeenCalledWith({
      title: '¿Salir sin guardar?',
      message: 'Perderás los cambios.',
      destructive: true,
      action: 'Salir sin guardar',
    });
  });

  it('shows the server error without leaving', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate');

    fixture.componentInstance['create']({ code: '46', name: 'Otra', communityCode: '10' });
    httpTesting
      .expectOne({ method: 'POST', url: '/api/provinces' })
      .flush({ detail: 'Ya existe' }, { status: 409, statusText: 'Conflict' });
    await fixture.whenStable();

    expect(host.textContent).toContain('Ya existe');
    expect(navigate).not.toHaveBeenCalled();
  });

  it('goes back to the list after creating', () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);

    fixture.componentInstance['create']({ code: '99', name: 'Prueba', communityCode: '10' });
    httpTesting.expectOne({ method: 'POST', url: '/api/provinces' }).flush({});

    expect(navigate).toHaveBeenCalledWith(['/provincias']);
  });
});
