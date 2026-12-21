import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { NEVER, Observable, of } from 'rxjs';
import { ERROR_MESSAGES } from '../../../../shared/ui/components/resource/error-messages';
import { AutonomousCommunity } from '../../../../api/generated/model/models';
import { CommunityDialog, CommunityDialogData } from './community-dialog';

const COMMUNITY: AutonomousCommunity = { code: '10', name: 'Comunitat Valenciana' };

describe('CommunityDialog', () => {
  let fixture: ComponentFixture<CommunityDialog>;
  let host: HTMLElement;
  let httpTesting: HttpTestingController;
  let reference: {
    close: ReturnType<typeof vi.fn>;
    afterOpened: () => Observable<undefined>;
    keydownEvents: () => Observable<KeyboardEvent>;
  };

  beforeEach(() => {
    reference = {
      close: vi.fn(),
      afterOpened: () => of(undefined),
      keydownEvents: () => NEVER,
    };
  });

  async function render(data: CommunityDialogData): Promise<void> {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ERROR_MESSAGES, useValue: () => ['Sin conexión'] },
        { provide: MAT_DIALOG_DATA, useValue: data },
        { provide: MatDialogRef, useValue: reference },
      ],
    });
    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(CommunityDialog);
    host = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
    await fixture.whenStable();
  }

  function find<T extends HTMLElement>(testId: string): T | null {
    return host.querySelector<T>(`[data-testid="${testId}"]`);
  }

  function inputs(): HTMLInputElement[] {
    return [...host.querySelectorAll('input')];
  }

  async function type(index: number, text: string): Promise<void> {
    const input = inputs()[index];
    input.value = text;
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  }

  async function submit(): Promise<void> {
    find<HTMLButtonElement>('save-button')!.click();
    await fixture.whenStable();
  }

  function errors(): string[] {
    return [...host.querySelectorAll('mat-error')].map((error) => error.textContent!.trim());
  }

  it('opens a new community focusing the code field', async () => {
    await render({ mode: 'create' });

    expect(host.querySelector('h2')?.textContent).toBe('Nueva comunidad');
    expect([...host.querySelectorAll('button[button]')].map((button) => button.textContent!.trim()))
      .toEqual(['Dar de alta la comunidad', 'Cancelar']);
    expect(document.activeElement).toBe(inputs()[0]);
  });

  it('asks for every field and focuses the first one that fails', async () => {
    await render({ mode: 'create' });
    await type(1, '   ');
    await submit();

    expect(errors()).toEqual(['Escribe el código.', 'Escribe el nombre.']);
    expect(document.activeElement).toBe(inputs()[0]);
    expect(reference.close).not.toHaveBeenCalled();
    httpTesting.verify();
  });

  it('creates the community and closes with created', async () => {
    await render({ mode: 'create' });
    await type(0, '99');
    await type(1, ' Prueba ');
    await submit();

    const request = httpTesting.expectOne({ method: 'POST', url: '/api/autonomous-communities' });
    expect(request.request.body).toEqual({ code: '99', name: 'Prueba' });
    request.flush({ ...COMMUNITY, code: '99', name: 'Prueba' });
    await fixture.whenStable();

    expect(reference.close).toHaveBeenCalledWith('created');
  });

  it('shows the server error without closing', async () => {
    await render({ mode: 'create' });
    await type(0, '10');
    await type(1, 'Repetida');
    await submit();

    httpTesting
      .expectOne({ method: 'POST', url: '/api/autonomous-communities' })
      .flush({ detail: 'Ya existe' }, { status: 409, statusText: 'Conflict' });
    await fixture.whenStable();

    expect(find('save-error')?.textContent).toContain('Ya existe');
    expect(reference.close).not.toHaveBeenCalled();
  });

  it('edits the code and the name', async () => {
    await render({ mode: 'edit', community: COMMUNITY });

    expect(host.querySelector('h2')?.textContent).toBe('Editar comunidad');
    expect(inputs().map((input) => input.value)).toEqual(['10', 'Comunitat Valenciana']);

    await type(0, '30');
    await type(1, 'Valenciana');
    await submit();

    const request = httpTesting.expectOne({
      method: 'PUT',
      url: '/api/autonomous-communities/10',
    });
    expect(request.request.body).toEqual({ code: '30', name: 'Valenciana' });
    request.flush({ code: '30', name: 'Valenciana' });
    await fixture.whenStable();

    expect(reference.close).toHaveBeenCalledWith('updated');
  });

  it('turns the frame into an alertdialog only while confirming the deletion', async () => {
    await render({ mode: 'edit', community: COMMUNITY });

    const frame = host.querySelector('.c-dialog')!;
    expect(frame.getAttribute('role')).toBeNull();
    expect(frame.getAttribute('aria-label')).toBeNull();

    find('ask-delete-button')!.click();
    await fixture.whenStable();

    expect(frame.getAttribute('role')).toBe('alertdialog');
    expect(frame.getAttribute('aria-label')).toBe('¿Borrar Comunitat Valenciana?');

    find('cancel-delete-button')!.click();
    await fixture.whenStable();

    expect(frame.getAttribute('role')).toBeNull();
    expect(frame.getAttribute('aria-label')).toBeNull();
  });

  it('replaces the content with the confirmation and goes back on cancel', async () => {
    await render({ mode: 'edit', community: COMMUNITY });

    // El gatillo del borrado va en secundaria/peligrosa (botones-todos.html).
    expect(find('ask-delete-button')?.classList).toContain('c-button--importance-secondary');
    expect(find('ask-delete-button')?.classList).toContain('c-button--variant-danger');
    find('ask-delete-button')!.click();
    await fixture.whenStable();

    expect(host.querySelector('h2')?.textContent).toBe('¿Borrar Comunitat Valenciana?');
    expect(inputs()).toHaveLength(0);
    expect(host.textContent).toContain('10');
    expect(host.textContent).toContain('Comunitat Valenciana');
    expect(host.textContent).toContain('Solo se puede borrar si no tiene provincias.');
    // La confirmación: «Cancelar» secundario y «Borrar» primario en rojo (destructiva).
    expect(find('cancel-delete-button')?.classList).toContain('c-button--importance-secondary');
    expect(find('confirm-delete-button')?.textContent!.trim()).toBe('Borrar');
    expect(find('confirm-delete-button')?.classList).toContain('c-button--importance-primary');
    expect(find('confirm-delete-button')?.classList).toContain('c-button--variant-danger');
    expect(document.activeElement).toBe(find('cancel-delete-button'));

    find('cancel-delete-button')!.click();
    await fixture.whenStable();

    expect(host.querySelector('h2')?.textContent).toBe('Editar comunidad');
    expect(inputs()[0].value).toBe('10');
    expect(reference.close).not.toHaveBeenCalled();
  });

  it('deletes after accepting and closes with deleted', async () => {
    await render({ mode: 'edit', community: COMMUNITY });

    find('ask-delete-button')!.click();
    await fixture.whenStable();
    find('confirm-delete-button')!.click();
    await new Promise((resolve) => setTimeout(resolve, 0));

    httpTesting
      .expectOne({ method: 'DELETE', url: '/api/autonomous-communities/10' })
      .flush(null);
    await fixture.whenStable();

    expect(reference.close).toHaveBeenCalledWith('deleted');
  });

  it('stays open explaining why the community cannot be deleted', async () => {
    await render({ mode: 'edit', community: COMMUNITY });

    find('ask-delete-button')!.click();
    await fixture.whenStable();
    find('confirm-delete-button')!.click();
    await new Promise((resolve) => setTimeout(resolve, 0));

    httpTesting
      .expectOne({ method: 'DELETE', url: '/api/autonomous-communities/10' })
      .flush(
        { detail: 'Tiene provincias. Cambia antes sus provincias de comunidad o bórralas.' },
        { status: 409, statusText: 'Conflict' },
      );
    await fixture.whenStable();

    expect(find('delete-error')?.textContent).toContain('No se puede borrar la comunidad');
    expect(find('delete-error')?.textContent).toContain(
      'Tiene provincias. Cambia antes sus provincias de comunidad o bórralas.',
    );
    expect(host.querySelector('h2')?.textContent).toBe('¿Borrar Comunitat Valenciana?');
    expect(reference.close).not.toHaveBeenCalled();
  });
});
