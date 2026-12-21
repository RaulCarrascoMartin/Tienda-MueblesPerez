import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, convertToParamMap, provideRouter, Router } from '@angular/router';
import { of } from 'rxjs';
import { ERROR_MESSAGES } from '../../../../shared/ui/components/resource/error-messages';
import { ProvinceMunicipalityDialogService } from '../../dialogs/province-municipality-dialog/province-municipality-dialog-service';
import { ProvinceDetail } from './province-detail';

describe('ProvinceDetail', () => {
  let fixture: ComponentFixture<ProvinceDetail>;
  let host: HTMLElement;
  let httpTesting: HttpTestingController;

  async function render(confirmDelete: boolean, status = 200): Promise<void> {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: ERROR_MESSAGES, useValue: () => ['Sin conexión'] },
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(convertToParamMap({ code: '46' })),
            snapshot: { data: { confirmDelete } },
          },
        },
      ],
    });
    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ProvinceDetail);
    host = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();

    const province = httpTesting.expectOne('/api/provinces/46');
    if (status === 200) {
      province.flush({ code: '46', name: 'Valencia', communityCode: '10' });
    } else {
      province.flush(null, { status, statusText: 'Error' });
    }
    httpTesting
      .expectOne('/api/autonomous-communities')
      .flush([{ code: '10', name: 'Comunitat Valenciana' }]);
    httpTesting.expectOne('/api/municipalities?provinceCode=46').flush([
      { code: '46250', name: 'València', provinceCode: '46' },
      { code: '46017', name: 'Alzira', provinceCode: '46' },
    ]);
    await fixture.whenStable();
  }

  afterEach(() => httpTesting.verify());

  function find<T extends HTMLElement>(testId: string): T | null {
    return host.querySelector<T>(`[data-testid="${testId}"]`);
  }

  it('shows the province and its municipalities', async () => {
    await render(false);

    expect(host.querySelector('h1')?.textContent).toBe('Valencia');
    expect(find('municipality-count')?.textContent).toBe('2 municipios');
    expect(find<HTMLButtonElement>('new-municipality-button')!.disabled).toBe(false);
  });

  it('opens the new municipality dialog and reloads the list after creating', async () => {
    await render(false);
    const open = vi
      .spyOn(TestBed.inject(ProvinceMunicipalityDialogService), 'open')
      .mockResolvedValue('created');
    const snackBar = vi.spyOn(TestBed.inject(MatSnackBar), 'open');

    find('new-municipality-button')!.click();
    await open.mock.results[0].value;
    TestBed.tick();

    expect(open).toHaveBeenCalledWith({
      province: { code: '46', name: 'Valencia', communityCode: '10' },
    });
    httpTesting.expectOne('/api/municipalities?provinceCode=46').flush([]);
    expect(snackBar).toHaveBeenCalledWith('Municipio dado de alta', undefined, {
      duration: 4000,
    });
  });

  it('opens the edit dialog from a municipality row', async () => {
    await render(false);
    const open = vi
      .spyOn(TestBed.inject(ProvinceMunicipalityDialogService), 'open')
      .mockResolvedValue(undefined);

    find('table-row')!.click();
    await fixture.whenStable();

    expect(open).toHaveBeenCalledWith({
      province: { code: '46', name: 'Valencia', communityCode: '10' },
      municipality: { code: '46250', name: 'València', provinceCode: '46' },
    });
    httpTesting.expectNone('/api/municipalities?provinceCode=46');
  });

  it('searches the municipalities without accents', async () => {
    await render(false);
    const field = find<HTMLInputElement>('search-field')!;
    field.value = 'valencia';
    field.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(find('municipality-count')?.textContent).toBe('1 municipio');
  });

  it('saves the changes and stays on the screen', async () => {
    await render(false);

    fixture.componentInstance['save']({ code: '46', name: 'València', communityCode: '10' });
    const request = httpTesting.expectOne({ method: 'PUT', url: '/api/provinces/46' });
    expect(request.request.body).toEqual({ code: '46', name: 'València', communityCode: '10' });
    request.flush({ code: '46', name: 'València', communityCode: '10' });
    await fixture.whenStable();

    expect(host.querySelector('h1')?.textContent).toBe('València');
  });

  it('explains why a province with municipalities cannot be deleted', async () => {
    await render(true);

    find('confirm-delete-button')!.click();
    httpTesting
      .expectOne({ method: 'DELETE', url: '/api/provinces/46' })
      .flush(null, { status: 409, statusText: 'Conflict' });
    await fixture.whenStable();

    expect(host.textContent).toContain('Tiene municipios. Borra antes sus municipios.');
  });

  it('goes back to the list after deleting', async () => {
    await render(true);
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);

    find('confirm-delete-button')!.click();
    httpTesting.expectOne({ method: 'DELETE', url: '/api/provinces/46' }).flush(null);

    expect(navigate).toHaveBeenCalledWith(['/provincias']);
  });

  it('says so when the province does not exist', async () => {
    await render(false, 404);

    expect(find('state-not-found')).not.toBeNull();
    expect(host.querySelector('mp-province-form')).toBeNull();
  });
});
