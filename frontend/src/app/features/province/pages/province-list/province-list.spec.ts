import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { AutonomousCommunity, Province } from '../../../../api/generated/model/models';
import { ERROR_MESSAGES } from '../../../../shared/ui/components/resource/error-messages';
import { ProvinceList } from './province-list';

const COMMUNITIES: AutonomousCommunity[] = [
  { code: '16', name: 'País Vasco' },
  { code: '07', name: 'Castilla y León' },
  { code: '01', name: 'Andalucía' },
  { code: '99', name: 'Sin provincias' },
  { code: '98', name: 'Ámbito de prueba' },
];

const PROVINCES: Province[] = [
  { code: '49', name: 'Zamora', communityCode: '07' },
  { code: '05', name: 'Ávila', communityCode: '07' },
  { code: '48', name: 'Bizkaia', communityCode: '16' },
  { code: '01', name: 'Álava', communityCode: '16' },
  { code: '04', name: 'Almería', communityCode: '01' },
  { code: '90', name: 'Prueba', communityCode: '98' },
];

describe('ProvinceList', () => {
  let fixture: ComponentFixture<ProvinceList>;
  let host: HTMLElement;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: ERROR_MESSAGES, useValue: () => ['Sin conexión'] },
      ],
    });
    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ProvinceList);
    host = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  afterEach(() => httpTesting.verify());

  function find<T extends HTMLElement>(testId: string): T | null {
    return host.querySelector<T>(`[data-testid="${testId}"]`);
  }

  async function respond(provinces: Province[], communities: AutonomousCommunity[]): Promise<void> {
    httpTesting.expectOne('/api/provinces').flush(provinces);
    httpTesting.expectOne('/api/autonomous-communities').flush(communities);
    await fixture.whenStable();
  }

  async function search(text: string): Promise<void> {
    const field = find<HTMLInputElement>('search-field')!;
    field.value = text;
    field.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  }

  // Cada fila, con el texto de sus celdas: [comunidad, recuento] o [código, provincia].
  function rows(): string[][] {
    return [...host.querySelectorAll('tbody tr')].map((row) =>
      [...row.querySelectorAll('span, td:not(.c-table__cell--variant-chevron)')].map((cell) =>
        cell.textContent!.trim(),
      ),
    );
  }

  function count(): string | undefined {
    return find('province-count')?.textContent?.trim();
  }

  it('groups the provinces by community, both in Spanish order', async () => {
    await respond(PROVINCES, COMMUNITIES);

    expect(rows()).toEqual([
      ['Ámbito de prueba', '1 provincia'],
      ['90', 'Prueba'],
      ['Andalucía', '1 provincia'],
      ['04', 'Almería'],
      ['Castilla y León', '2 provincias'],
      ['05', 'Ávila'],
      ['49', 'Zamora'],
      ['País Vasco', '2 provincias'],
      ['01', 'Álava'],
      ['48', 'Bizkaia'],
    ]);
    expect(count()).toBe('6 provincias en 4 comunidades autónomas');
  });

  it('searches by code', async () => {
    await respond(PROVINCES, COMMUNITIES);
    await search('49');

    expect(rows()).toEqual([
      ['Castilla y León', '1 provincia'],
      ['49', 'Zamora'],
    ]);
    expect(count()).toBe('1 provincia en 1 comunidad autónoma');
  });

  it('searches by province without accents, case nor outer spaces', async () => {
    await respond(PROVINCES, COMMUNITIES);
    await search('  AVILA ');

    expect(rows()).toEqual([
      ['Castilla y León', '1 provincia'],
      ['05', 'Ávila'],
    ]);
  });

  it('searches by community and updates the counts', async () => {
    await respond(PROVINCES, COMMUNITIES);
    await search('pais');

    expect(rows()).toEqual([
      ['País Vasco', '2 provincias'],
      ['01', 'Álava'],
      ['48', 'Bizkaia'],
    ]);
    expect(count()).toBe('2 provincias en 1 comunidad autónoma');
  });

  it('shows the search without results and clears it, with the focus back in the field', async () => {
    await respond(PROVINCES, COMMUNITIES);
    await search('xyz');

    expect(find('state-no-results')?.querySelector('strong')?.textContent).toBe('xyz');
    expect(host.querySelector('table')).toBeNull();
    expect(find('province-count')).toBeNull();

    find('clear-search-button')!.click();
    await fixture.whenStable();

    const field = find<HTMLInputElement>('search-field')!;
    expect(field.value).toBe('');
    expect(document.activeElement).toBe(field);
    expect(count()).toBe('6 provincias en 4 comunidades autónomas');
  });

  it('shows the loading state until both requests finish', async () => {
    expect(find('state-loading')?.textContent).toContain('Cargando provincias…');
    expect(find('search-field')).not.toBeNull();
    expect(find('province-count')).toBeNull();

    await respond(PROVINCES, COMMUNITIES);

    expect(find('state-loading')).toBeNull();
  });

  it('shows the empty state when there are no provinces', async () => {
    await respond([], COMMUNITIES);

    expect(find('state-empty')?.textContent).toContain('Todavía no hay provincias registradas.');
    expect(find('state-empty')?.querySelector('button')).toBeNull();
    expect(find('search-field')).not.toBeNull();
    expect(find('province-count')).toBeNull();
  });

  it('shows the error and repeats both requests on retry', async () => {
    httpTesting
      .expectOne('/api/provinces')
      .flush(null, { status: 500, statusText: 'Internal Server Error' });
    httpTesting.expectOne('/api/autonomous-communities').flush(COMMUNITIES);
    await fixture.whenStable();

    expect(find('state-error')?.textContent).toContain('No se han podido cargar las provincias');
    expect(find('state-error')?.textContent).toContain('Sin conexión');
    expect(find('search-field')).not.toBeNull();
    expect(find('province-count')).toBeNull();

    find('retry-button')!.click();
    fixture.detectChanges();
    await respond(PROVINCES, COMMUNITIES);

    expect(count()).toBe('6 provincias en 4 comunidades autónomas');
  });

  it('opens the new province screen and the detail of a row', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    await respond(PROVINCES, COMMUNITIES);

    find('new-province-button')!.click();
    expect(navigate).toHaveBeenLastCalledWith(['/provincias', 'nueva']);

    find('table-row')!.click();
    expect(navigate).toHaveBeenLastCalledWith(['/provincias', '90']);
  });

  it('keeps the communities button disabled and explains why', async () => {
    await respond(PROVINCES, COMMUNITIES);

    const communities = find<HTMLButtonElement>('autonomous-communities-button')!;
    expect(communities.disabled).toBe(true);
    expect(communities.title).toBe(
      'Se activará cuando exista la pantalla de comunidades autónomas.',
    );
  });
});
