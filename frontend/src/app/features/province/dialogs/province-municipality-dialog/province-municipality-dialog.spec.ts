import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { NEVER, Subject } from 'rxjs';
import { ConfirmDialogService } from '../../../../shared/ui/dialogs/confirm-dialog/confirm-dialog.service';
import {
  ProvinceMunicipalityDialog,
  ProvinceMunicipalityDialogData,
} from './province-municipality-dialog';

describe('ProvinceMunicipalityDialog', () => {
  const province = { code: '46', name: 'Valencia/València', communityCode: '10' };
  const municipality = { code: '46001', name: 'Ademuz', provinceCode: '46' };

  let fixture: ComponentFixture<ProvinceMunicipalityDialog>;
  let host: HTMLElement;
  let httpTesting: HttpTestingController;
  let opened: Subject<void>;
  let close: ReturnType<typeof vi.fn>;
  let confirm: ReturnType<typeof vi.fn>;

  async function render(data: ProvinceMunicipalityDialogData, confirmed = true): Promise<void> {
    opened = new Subject<void>();
    close = vi.fn();
    confirm = vi.fn().mockResolvedValue(confirmed);
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: MAT_DIALOG_DATA, useValue: data },
        {
          provide: MatDialogRef,
          useValue: { close, keydownEvents: () => NEVER, afterOpened: () => opened },
        },
        { provide: ConfirmDialogService, useValue: { open: confirm } },
      ],
    });
    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ProvinceMunicipalityDialog);
    host = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  }

  afterEach(() => httpTesting.verify());

  function find<T extends HTMLElement>(testId: string): T {
    return host.querySelector<T>(`[data-testid="${testId}"]`)!;
  }

  async function type(index: number, value: string): Promise<void> {
    const field = host.querySelectorAll<HTMLInputElement>('input')[index];
    field.value = value;
    field.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  }

  it('focuses the first field once opened', async () => {
    await render({ province });
    document.body.appendChild(fixture.nativeElement);

    opened.next();

    expect(document.activeElement).toBe(host.querySelector('input'));
  });

  it('creates a municipality and closes', async () => {
    await render({ province });
    expect(host.querySelector('h2')?.textContent).toBe('Nuevo municipio');
    expect(host.querySelector('[aria-label="Cerrar"]')).toBeNull();

    await type(0, '46001');
    await type(1, 'Ademuz');
    find('save-municipality-button').click();
    const request = httpTesting.expectOne({ method: 'POST', url: '/api/municipalities' });
    expect(request.request.body).toEqual({ code: '46001', name: 'Ademuz' });
    request.flush(municipality);

    expect(close).toHaveBeenCalledWith('created');
  });

  it('says so when the code already exists', async () => {
    await render({ province });
    await type(0, '46001');
    await type(1, 'Ademuz');
    find('save-municipality-button').click();
    httpTesting
      .expectOne({ method: 'POST', url: '/api/municipalities' })
      .flush(null, { status: 409, statusText: 'Conflict' });
    await fixture.whenStable();

    expect(host.textContent).toContain('Ya existe un municipio con ese código.');
    expect(close).not.toHaveBeenCalled();
  });

  it('closes without saving on cancel', async () => {
    await render({ province });

    find('cancel-municipality-button').click();

    expect(close).toHaveBeenCalledWith();
  });

  it('renames a municipality and closes', async () => {
    await render({ province, municipality });
    expect(host.querySelector('h2')?.textContent).toBe('Editar municipio');

    await type(1, 'Ademús');
    find('save-municipality-button').click();
    const request = httpTesting.expectOne({ method: 'PUT', url: '/api/municipalities/46001' });
    expect(request.request.body).toEqual({ code: '46001', name: 'Ademús' });
    request.flush({ ...municipality, name: 'Ademús' });

    expect(close).toHaveBeenCalledWith('saved');
  });

  it('deletes after confirming', async () => {
    await render({ province, municipality });

    find('delete-municipality-button').click();
    await fixture.whenStable();
    expect(confirm).toHaveBeenCalledWith(expect.objectContaining({ title: '¿Borrar Ademuz?' }));
    httpTesting.expectOne({ method: 'DELETE', url: '/api/municipalities/46001' }).flush(null);

    expect(close).toHaveBeenCalledWith('deleted');
  });

  it('does not delete if the confirmation is cancelled', async () => {
    await render({ province, municipality }, false);

    find('delete-municipality-button').click();
    await fixture.whenStable();

    httpTesting.expectNone({ method: 'DELETE' });
    expect(close).not.toHaveBeenCalled();
  });

  it('explains why a municipality used by an address cannot be deleted', async () => {
    await render({ province, municipality });

    find('delete-municipality-button').click();
    await fixture.whenStable();
    httpTesting
      .expectOne({ method: 'DELETE', url: '/api/municipalities/46001' })
      .flush(null, { status: 409, statusText: 'Conflict' });
    await fixture.whenStable();

    expect(host.textContent).toContain('No se puede borrar el municipio');
    expect(host.textContent).toContain('Hay direcciones que lo usan.');
    expect(close).not.toHaveBeenCalled();
  });
});
