import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, convertToParamMap, provideRouter, Router } from '@angular/router';
import { of } from 'rxjs';
import { ERROR_MESSAGES } from '../../../../shared/ui/components/resource/error-messages';
import { ConfirmDialogService } from '../../../../shared/ui/dialogs/confirm-dialog/confirm-dialog-service';
import { ProvinceDeleteDialogService } from '../../dialogs/province-delete-dialog/province-delete-dialog-service';
import { ProvinceMunicipalityDialogService } from '../../dialogs/province-municipality-dialog/province-municipality-dialog-service';
import { ProvinceDetail } from './province-detail';

describe('ProvinceDetail', () => {
  let fixture: ComponentFixture<ProvinceDetail>;
  let host: HTMLElement;
  let httpTesting: HttpTestingController;

  async function render(status = 200): Promise<void> {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: ERROR_MESSAGES, useValue: () => ['Sin conexión'] },
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ code: '46' })) },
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
    await render();

    expect(host.querySelector('h1')?.textContent).toBe('Valencia');
    expect(find('municipality-count')?.textContent).toBe('2 municipios');
    expect(find<HTMLButtonElement>('new-municipality-button')!.disabled).toBe(false);
    // El gatillo del borrado va en secundaria/peligrosa (botones-todos.html).
    expect(find('delete-province-button')?.classList).toContain('c-button--importance-secondary');
    expect(find('delete-province-button')?.classList).toContain('c-button--variant-danger');
  });

  it('opens the new municipality dialog and reloads the list after creating', async () => {
    await render();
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
    await render();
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
    await render();
    const field = find<HTMLInputElement>('search-field')!;
    field.value = 'valencia';
    field.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(find('municipality-count')?.textContent).toBe('1 municipio');
  });

  it('offers clearing the search when nothing matches, in the same style as the list', async () => {
    await render();
    const field = find<HTMLInputElement>('search-field')!;
    field.value = 'xyz';
    field.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(find('state-no-results')?.textContent).toContain('xyz');
    // Igual que el «Borrar búsqueda» del listado: primaria/alternativa.
    expect(find('clear-search-button')?.classList).toContain('c-button--importance-primary');
    expect(find('clear-search-button')?.classList).toContain('c-button--variant-alternative');

    find('clear-search-button')!.click();
    await fixture.whenStable();

    expect(field.value).toBe('');
    expect(document.activeElement).toBe(field);
    expect(find('municipality-count')?.textContent).toBe('2 municipios');
  });

  function answerConfirmation(confirmed: boolean) {
    return vi.spyOn(TestBed.inject(ConfirmDialogService), 'open').mockResolvedValue(confirmed);
  }

  async function changeField(index: number, value: string): Promise<void> {
    const field = host.querySelectorAll<HTMLInputElement>('mp-province-form input')[index];
    field.value = value;
    field.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  }

  it('asks to confirm the changes, saves them and stays on the screen', async () => {
    await render();
    const confirm = answerConfirmation(true);
    await changeField(1, 'València');

    find('save-button')!.click();
    await fixture.whenStable();

    expect(confirm).toHaveBeenCalledExactlyOnceWith({
      title: '¿Guardar los cambios?',
      message: 'Se actualizarán los datos de la provincia.',
    });
    const request = httpTesting.expectOne({ method: 'PUT', url: '/api/provinces/46' });
    expect(request.request.body).toEqual({ code: '46', name: 'València', communityCode: '10' });
    request.flush({ code: '46', name: 'València', communityCode: '10' });
    await fixture.whenStable();

    expect(host.querySelector('h1')?.textContent).toBe('València');
  });

  it('does not save and keeps the changes if the confirmation is cancelled', async () => {
    await render();
    answerConfirmation(false);
    await changeField(1, 'València');

    find('save-button')!.click();
    await fixture.whenStable();

    httpTesting.expectNone({ method: 'PUT', url: '/api/provinces/46' });
    expect(host.querySelectorAll<HTMLInputElement>('mp-province-form input')[1].value).toBe(
      'València',
    );
  });

  it('goes to the new address after changing the code, without asking about unsaved changes', async () => {
    await render();
    const confirm = answerConfirmation(true);
    // Lo que respondería el guard en el momento de navegar.
    let canLeave: boolean | Promise<boolean> | undefined;
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockImplementation(() => {
      canLeave = fixture.componentInstance.canLeave();
      return Promise.resolve(true);
    });
    await changeField(0, '47');

    find('save-button')!.click();
    await fixture.whenStable();
    httpTesting
      .expectOne({ method: 'PUT', url: '/api/provinces/46' })
      .flush({ code: '47', name: 'Valencia', communityCode: '10' });
    await fixture.whenStable();

    expect(navigate).toHaveBeenCalledWith(['/provincias', '47'], { replaceUrl: true });
    expect(canLeave).toBe(true);
    expect(confirm).toHaveBeenCalledTimes(1);
  });

  function openDeleteDialog(deleted: boolean) {
    const open = vi
      .spyOn(TestBed.inject(ProvinceDeleteDialogService), 'open')
      .mockResolvedValue(deleted);
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    return { open, navigate };
  }

  it('asks in a dialog and keeps the unsaved changes on cancel', async () => {
    await render();
    const { open, navigate } = openDeleteDialog(false);
    await changeField(1, 'Otra');

    find('delete-province-button')!.click();
    await fixture.whenStable();

    expect(open).toHaveBeenCalledWith({
      province: { code: '46', name: 'Valencia', communityCode: '10' },
      communityName: 'Comunitat Valenciana',
    });
    expect(navigate).not.toHaveBeenCalled();
    expect(host.querySelectorAll<HTMLInputElement>('mp-province-form input')[1].value).toBe('Otra');
  });

  it('goes back to the list after deleting, without asking about unsaved changes', async () => {
    await render();
    const { navigate } = openDeleteDialog(true);
    const snackBar = vi.spyOn(TestBed.inject(MatSnackBar), 'open');
    await changeField(1, 'Otra');

    find('delete-province-button')!.click();
    await fixture.whenStable();

    expect(snackBar).toHaveBeenCalledWith('Provincia borrada', undefined, { duration: 4000 });
    expect(navigate).toHaveBeenCalledWith(['/provincias']);
    expect(fixture.componentInstance.canLeave()).toBe(true);
  });

  it('says so when the province does not exist', async () => {
    await render(404);

    expect(find('state-not-found')).not.toBeNull();
    expect(host.querySelector('mp-province-form')).toBeNull();
  });
});
