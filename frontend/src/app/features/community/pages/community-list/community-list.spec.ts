import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
  TestRequest,
} from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AutonomousCommunity } from '../../../../api/generated/model/models';
import { ERROR_MESSAGES } from '../../../../shared/ui/components/resource/error-messages';
import {
  CommunityDialogService,
  CommunityDialogOptions,
} from '../../dialogs/community-dialog/community-dialog-service';
import { CommunityList } from './community-list';

const COMMUNITIES: AutonomousCommunity[] = [
  { code: '16', name: 'País Vasco' },
  { code: '07', name: 'Castilla y León' },
  { code: '01', name: 'Andalucía' },
];

describe('CommunityList', () => {
  let fixture: ComponentFixture<CommunityList>;
  let host: HTMLElement;
  let httpTesting: HttpTestingController;
  let openDialog: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    openDialog = vi.fn().mockResolvedValue(undefined);
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ERROR_MESSAGES, useValue: () => ['Sin conexión'] },
        { provide: CommunityDialogService, useValue: { open: openDialog } },
      ],
    });
    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(CommunityList);
    host = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  afterEach(() => httpTesting.verify());

  function find<T extends HTMLElement>(testId: string): T | null {
    return host.querySelector<T>(`[data-testid="${testId}"]`);
  }

  async function respond(communities: AutonomousCommunity[]): Promise<void> {
    httpTesting.expectOne('/api/autonomous-communities').flush(communities);
    await fixture.whenStable();
  }

  function rows(): string[][] {
    return [...host.querySelectorAll('tbody tr')].map((row) =>
      [...row.querySelectorAll('span, td:not(.c-table__cell--variant-chevron)')].map((cell) =>
        cell.textContent!.trim(),
      ),
    );
  }

  it('shows the communities ordered by code, with the count', async () => {
    await respond(COMMUNITIES);

    expect(rows()).toEqual([
      ['01', 'Andalucía'],
      ['07', 'Castilla y León'],
      ['16', 'País Vasco'],
    ]);
    expect(find('community-count')?.textContent?.trim()).toBe('3 comunidades autónomas');
  });

  it('shows the loading state until the request finishes', async () => {
    expect(find('state-loading')?.textContent).toContain('Cargando comunidades…');
    expect(find('community-count')).toBeNull();

    await respond(COMMUNITIES);

    expect(find('state-loading')).toBeNull();
  });

  it('shows the empty state when there are no communities', async () => {
    await respond([]);

    expect(find('state-empty')?.textContent).toContain('Todavía no hay comunidades registradas.');
    expect(host.querySelector('table')).toBeNull();
    expect(find('community-count')).toBeNull();
  });

  it('shows the error and repeats the request on retry', async () => {
    httpTesting
      .expectOne('/api/autonomous-communities')
      .flush(null, { status: 500, statusText: 'Internal Server Error' });
    await fixture.whenStable();

    expect(find('state-error')?.textContent).toContain('No se han podido cargar las comunidades');
    expect(find('state-error')?.textContent).toContain('Sin conexión');
    expect(find('community-count')).toBeNull();

    find('retry-button')!.click();
    fixture.detectChanges();
    await respond(COMMUNITIES);

    expect(find('community-count')?.textContent?.trim()).toBe('3 comunidades autónomas');
  });

  it('opens the create dialog from the button and the edit one from a row', async () => {
    await respond(COMMUNITIES);

    find('new-community-button')!.click();
    expect(openDialog).toHaveBeenLastCalledWith({ mode: 'create' } satisfies CommunityDialogOptions);

    find('table-row')!.click();
    expect(openDialog).toHaveBeenLastCalledWith({ mode: 'edit', community: COMMUNITIES[2] });
  });

  it('reloads the list and announces the change after the dialog saves', async () => {
    openDialog.mockResolvedValue('deleted');
    await respond(COMMUNITIES);

    find('table-row')!.click();
    const request = await reloadRequest();

    request.flush([{ code: '01', name: 'Andalucía' }]);
    await fixture.whenStable();

    expect(find('community-count')?.textContent?.trim()).toBe('1 comunidad autónoma');
    expect(document.querySelector('simple-snack-bar')?.textContent).toContain('Comunidad borrada');
  });

  // La recarga sale cuando el diálogo cierra, unos ciclos después del clic.
  // `match` consume la petición: se usa la que devuelve, no otra.
  async function reloadRequest(): Promise<TestRequest> {
    for (let attempt = 0; attempt < 20; attempt++) {
      await new Promise((resolve) => setTimeout(resolve, 10));
      const [request] = httpTesting.match('/api/autonomous-communities');
      if (request) {
        return request;
      }
    }
    throw new Error('The reload request did not start.');
  }
});
