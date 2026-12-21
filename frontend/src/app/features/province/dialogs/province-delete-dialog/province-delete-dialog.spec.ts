import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { NEVER, Subject } from 'rxjs';
import { ProvinceDeleteDialog } from './province-delete-dialog';

describe('ProvinceDeleteDialog', () => {
  let fixture: ComponentFixture<ProvinceDeleteDialog>;
  let host: HTMLElement;
  let httpTesting: HttpTestingController;
  let close: ReturnType<typeof vi.fn>;
  let opened: Subject<void>;

  beforeEach(async () => {
    close = vi.fn();
    opened = new Subject<void>();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: MAT_DIALOG_DATA,
          useValue: {
            province: { code: '46', name: 'Valencia', communityCode: '10' },
            communityName: 'Comunitat Valenciana',
          },
        },
        {
          provide: MatDialogRef,
          useValue: { close, afterOpened: () => opened, keydownEvents: () => NEVER },
        },
      ],
    });
    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ProvinceDeleteDialog);
    host = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  afterEach(() => httpTesting.verify());

  function find(testId: string): HTMLButtonElement {
    return host.querySelector<HTMLButtonElement>(`[data-testid="${testId}"]`)!;
  }

  it('asks about the province and focuses «Cancelar»', () => {
    document.body.append(host);
    opened.next();

    expect(host.querySelector('h2')?.textContent).toBe('¿Borrar Valencia?');
    expect(document.activeElement).toBe(find('cancel-delete-button'));
  });

  it('closes with true after deleting', () => {
    find('confirm-delete-button').click();
    httpTesting.expectOne({ method: 'DELETE', url: '/api/provinces/46' }).flush(null);

    expect(close).toHaveBeenCalledWith(true);
  });

  it('closes without deleting on cancel', () => {
    find('cancel-delete-button').click();

    expect(close).toHaveBeenCalledWith(false);
  });

  it('cannot be closed while deleting', async () => {
    const closeButton = host.querySelector<HTMLButtonElement>('[aria-label="Cerrar"]')!;
    find('confirm-delete-button').click();
    await fixture.whenStable();

    expect(find('cancel-delete-button').disabled).toBe(true);
    expect(closeButton.disabled).toBe(true);

    httpTesting
      .expectOne({ method: 'DELETE', url: '/api/provinces/46' })
      .flush(null, { status: 500, statusText: 'Error' });
    await fixture.whenStable();
    expect(find('cancel-delete-button').disabled).toBe(false);
    expect(closeButton.disabled).toBe(false);
  });

  it('stays open and explains why a province with municipalities cannot be deleted', async () => {
    find('confirm-delete-button').click();
    httpTesting
      .expectOne({ method: 'DELETE', url: '/api/provinces/46' })
      .flush(null, { status: 409, statusText: 'Conflict' });
    await fixture.whenStable();

    expect(host.textContent).toContain('Tiene municipios. Borra antes sus municipios.');
    expect(find('confirm-delete-button').disabled).toBe(false);
    expect(close).not.toHaveBeenCalled();
  });
});
